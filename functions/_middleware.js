import { getArenaPayload } from './_arena_cache.js';

const HTML_ROUTES = new Map([
  ['/', 'index'],
  ['/folio', 'folio'],
]);

const SSR_MARKER = '<!--__ARENA_BOOTSTRAP__-->';
const HTML_CACHE_CONTROL = 'public, max-age=30, s-maxage=120, stale-while-revalidate=600';
const EDGE_HTML_PREFIX = 'https://math.verifytask.cn/__internal_ssr_html_v2/';

function getHtmlCache() {
  if (!globalThis.__MATH_HTML_CACHE__) {
    globalThis.__MATH_HTML_CACHE__ = {
      tplByRoute: new Map(), // routeKey -> { html, assetTag }
      ssrByKey: new Map(),   // `${routeKey}:${rev}` -> { html, etag }
    };
  }
  return globalThis.__MATH_HTML_CACHE__;
}

function slimBootstrapJson(rawJson, routeKey) {
  try {
    const data = JSON.parse(rawJson);
    if (Array.isArray(data.tracks)) {
      for (const tr of data.tracks) {
        if (tr && tr.graph && Array.isArray(tr.graph.nodes) && tr.graph.nodes.length) {
          delete tr.milestones;
        }
        if (tr) delete tr.playground_attempts;
        if (routeKey === 'folio' && tr && tr.graph && Array.isArray(tr.graph.events)) {
          tr.graph.events_count = tr.graph.events.length;
          delete tr.graph.events;
        }
      }
    }
    delete data.playground_submissions;
    if (routeKey === 'folio') {
      delete data.leaderboard;
      delete data.submissions;
      delete data.ci_runs;
    }
    return JSON.stringify(data);
  } catch (_) {
    return rawJson;
  }
}

function makeSafeJsonScript(rawJson, rev, routeKey) {
  const slim = slimBootstrapJson(rawJson, routeKey);
  const safeJson = slim
    .replace(/</g, '\\u003c')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
  return `<script>window.__ARENA_BOOTSTRAP__=${safeJson};window.__ARENA_REV__=${JSON.stringify(rev || '')};</script>`;
}

async function loadTemplate(routeKey, request, env, next) {
  const cache = getHtmlCache();
  if (cache.tplByRoute.has(routeKey)) {
    return cache.tplByRoute.get(routeKey);
  }
  const assetPath = routeKey === 'folio' ? '/folio' : '/';
  const res =
    env && env.ASSETS && typeof env.ASSETS.fetch === 'function'
      ? await env.ASSETS.fetch(new Request(new URL(assetPath, request.url).toString(), { method: 'GET' }))
      : await next();
  if (!res.ok) return { rawRes: res };
  const html = await res.text();
  const assetTag = (res.headers.get('ETag') || String(html.length)).replace(/[^a-zA-Z0-9]/g, '').slice(0, 12);
  const entry = { html, assetTag };
  if (html.includes(SSR_MARKER)) {
    cache.tplByRoute.set(routeKey, entry);
  }
  return entry;
}

async function readEdgeHtml(edgeKey) {
  try {
    if (typeof caches === 'undefined' || !caches.default) return null;
    const hit = await caches.default.match(edgeKey);
    if (!hit) return null;
    const html = await hit.text();
    const etag = hit.headers.get('ETag') || '';
    if (!html || !etag) return null;
    return { html, etag };
  } catch (_) {
    return null;
  }
}

async function writeEdgeHtml(edgeKey, entry) {
  try {
    if (typeof caches === 'undefined' || !caches.default) return;
    await caches.default.put(
      edgeKey,
      new Response(entry.html, {
        status: 200,
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'public, max-age=120, s-maxage=120',
          ETag: entry.etag,
        },
      })
    );
  } catch (_) {}
}

export async function onRequest(context) {
  const { request, env, next, waitUntil } = context;
  const method = request.method;
  if (method !== 'GET' && method !== 'HEAD') {
    return next();
  }

  const url = new URL(request.url);
  const routeKey = HTML_ROUTES.get(url.pathname);
  if (!routeKey) {
    return next();
  }

  const t0 = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const cache = getHtmlCache();

  const [tplEntry, arena] = await Promise.all([
    loadTemplate(routeKey, request, env, next),
    getArenaPayload(env, waitUntil),
  ]);
  if (tplEntry.rawRes) return tplEntry.rawRes;

  const rev = (arena && arena.rev) || 'cold';
  const ssrKey = `${routeKey}:${tplEntry.assetTag}:${rev}`;
  let ssrEntry = cache.ssrByKey.get(ssrKey);
  let htmlCacheLayer = ssrEntry ? 'HIT-RAM' : 'BUILD';

  if (!ssrEntry) {
    const edgeKey = `${EDGE_HTML_PREFIX}${encodeURIComponent(ssrKey)}`;
    const edgeHit = await readEdgeHtml(edgeKey);
    if (edgeHit) {
      ssrEntry = edgeHit;
      htmlCacheLayer = 'HIT-EDGE';
    } else {
      const html =
        arena && arena.value && tplEntry.html.includes(SSR_MARKER)
          ? tplEntry.html.replace(SSR_MARKER, makeSafeJsonScript(arena.value, rev, routeKey))
          : tplEntry.html;
      const etag = `W/"${tplEntry.assetTag}-${rev}"`;
      ssrEntry = { html, etag };
      if (arena && arena.value) {
        if (typeof waitUntil === 'function') waitUntil(writeEdgeHtml(edgeKey, ssrEntry));
        else await writeEdgeHtml(edgeKey, ssrEntry);
      }
    }
    if (cache.ssrByKey.size > 8) cache.ssrByKey.clear();
    cache.ssrByKey.set(ssrKey, ssrEntry);
  }

  const dur = ((typeof performance !== 'undefined' ? performance.now() : Date.now()) - t0).toFixed(2);
  const headers = {
    'Content-Type': 'text/html; charset=utf-8',
    'Cache-Control': HTML_CACHE_CONTROL,
    ETag: ssrEntry.etag,
    Vary: 'Accept-Encoding',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
    'X-Arena-SSR': arena ? '1' : '0',
    'X-Arena-Cache': `${htmlCacheLayer}/${arena ? arena.cacheStatus : 'NONE'}`,
    'Server-Timing': `ssr;dur=${dur};desc="${htmlCacheLayer}"`,
  };

  if (request.headers.get('If-None-Match') === ssrEntry.etag) {
    return new Response(null, { status: 304, headers });
  }
  if (method === 'HEAD') {
    return new Response(null, { status: 200, headers });
  }
  return new Response(ssrEntry.html, { status: 200, headers });
}

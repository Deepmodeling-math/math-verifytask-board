import { getArenaPayload } from './_arena_cache.js';

const HTML_ROUTES = new Map([
  ['/', 'index'],
  ['/folio', 'folio'],
]);

const SSR_MARKER = '<!--__ARENA_BOOTSTRAP__-->';
const HTML_CACHE_CONTROL = 'public, max-age=15, s-maxage=30, stale-while-revalidate=120';

function getHtmlCache() {
  if (!globalThis.__MATH_HTML_CACHE__) {
    globalThis.__MATH_HTML_CACHE__ = {
      tplByRoute: new Map(), // routeKey -> { html, assetTag }
      ssrByKey: new Map(),   // `${routeKey}:${rev}` -> { html, etag }
    };
  }
  return globalThis.__MATH_HTML_CACHE__;
}

function makeSafeJsonScript(rawJson, rev) {
  const safeJson = rawJson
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

  const t0 = Date.now();
  const cache = getHtmlCache();

  const [tplEntry, arena] = await Promise.all([
    loadTemplate(routeKey, request, env, next),
    getArenaPayload(env, waitUntil),
  ]);
  if (tplEntry.rawRes) return tplEntry.rawRes;

  const rev = (arena && arena.rev) || 'cold';
  const ssrKey = `${routeKey}:${rev}`;
  let ssrEntry = cache.ssrByKey.get(ssrKey);

  if (!ssrEntry) {
    const html =
      arena && arena.value && tplEntry.html.includes(SSR_MARKER)
        ? tplEntry.html.replace(SSR_MARKER, makeSafeJsonScript(arena.value, rev))
        : tplEntry.html;
    const etag = `W/"${tplEntry.assetTag}-${rev}"`;
    ssrEntry = { html, etag };
    if (cache.ssrByKey.size > 6) cache.ssrByKey.clear();
    cache.ssrByKey.set(ssrKey, ssrEntry);
  }

  const dur = Date.now() - t0;
  const headers = {
    'Content-Type': 'text/html; charset=utf-8',
    'Cache-Control': HTML_CACHE_CONTROL,
    'ETag': ssrEntry.etag,
    'Vary': 'Accept-Encoding',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
    'X-Arena-SSR': arena ? '1' : '0',
    'X-Arena-Cache': arena ? arena.cacheStatus : 'NONE',
    'Server-Timing': `ssr;dur=${dur};desc="${arena ? arena.cacheStatus : 'NONE'}"`,
  };

  if (request.headers.get('If-None-Match') === ssrEntry.etag) {
    return new Response(null, { status: 304, headers });
  }
  if (method === 'HEAD') {
    return new Response(null, { status: 200, headers });
  }
  return new Response(ssrEntry.html, { status: 200, headers });
}

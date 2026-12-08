// Formal Math Arena — Zero-Latency RAM + CacheStorage SWR Service Worker
// Serves / and /folio from local SW memory (<1ms) on repeat visits & route switches,
// while silently revalidating against Cloudflare Edge via ETag in the background.

const CACHE_NAME = 'math-arena-sw-v20261208-5';
const HTML_PATHS = new Set(['/', '/folio']);
const PRECACHE_URLS = ['/', '/folio'];

// Hot in-memory Map: cacheKey -> { body: ArrayBuffer, headers: [k,v][], etag: string, ts: number }
const MEM = new Map();
const REVALIDATE_MIN_MS = 10_000;
const inflight = new Map();

function buildHeaders(entries, swStatus, swDurMs) {
  const h = new Headers();
  for (const [k, v] of entries) {
    const lk = k.toLowerCase();
    if (lk === 'content-encoding' || lk === 'content-length' || lk === 'transfer-encoding' || lk === 'server-timing') continue;
    h.set(k, v);
  }
  if (!h.has('Content-Type')) h.set('Content-Type', 'text/html; charset=utf-8');
  h.set('X-SW-Cache', swStatus);
  if (swDurMs !== undefined) {
    h.set('X-SW-Dur-Ms', String(swDurMs));
    h.set('Server-Timing', `sw;dur=${swDurMs};desc="${swStatus}"`);
  }
  return h;
}

async function storeInCaches(key, response) {
  if (!response || !response.ok) return null;
  const cloneForDisk = response.clone();
  const blob = await response.blob();
  const hdrEntries = [];
  response.headers.forEach((v, k) => hdrEntries.push([k, v]));
  const etag = response.headers.get('ETag') || '';
  const entry = { body: blob, headers: hdrEntries, etag, ts: Date.now() };
  MEM.set(key, entry);
  try {
    const cache = await caches.open(CACHE_NAME);
    await cache.put(key, cloneForDisk);
  } catch (_) {
    // Ignore quota errors
  }
  return entry;
}

async function hydrateFromDisk(key) {
  try {
    const cache = await caches.open(CACHE_NAME);
    const hit = await cache.match(key);
    if (!hit) return null;
    const blob = await hit.blob();
    const hdrEntries = [];
    hit.headers.forEach((v, k) => hdrEntries.push([k, v]));
    const etag = hit.headers.get('ETag') || '';
    const entry = { body: blob, headers: hdrEntries, etag, ts: Date.now() };
    MEM.set(key, entry);
    return entry;
  } catch (_) {
    return null;
  }
}

async function revalidateKey(key, prevEtag) {
  if (inflight.has(key)) return inflight.get(key);
  const p = (async () => {
    try {
      const reqHeaders = new Headers({ Accept: 'text/html' });
      if (prevEtag) reqHeaders.set('If-None-Match', prevEtag);
      const res = await fetch(key, { cache: 'no-cache', headers: reqHeaders });
      if (res.status === 304) {
        const cur = MEM.get(key);
        if (cur) cur.ts = Date.now();
        return;
      }
      if (res.ok) {
        const nextEtag = res.headers.get('ETag') || '';
        await storeInCaches(key, res);
        if (prevEtag && nextEtag && prevEtag !== nextEtag) {
          const clients = await self.clients.matchAll({ type: 'window' });
          for (const c of clients) c.postMessage({ type: 'ARENA_UPDATED', key, etag: nextEtag });
        }
      }
    } catch (_) {
      // Offline or transient network error — keep cached entry
    } finally {
      inflight.delete(key);
    }
  })();
  inflight.set(key, p);
  return p;
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      await Promise.all(
        PRECACHE_URLS.map(async (u) => {
          try {
            const res = await fetch(u, { cache: 'no-cache' });
            if (res.ok) await storeInCaches(u, res);
          } catch (_) {}
        })
      );
      await self.skipWaiting();
    })()
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys();
      await Promise.all(names.filter((n) => n !== CACHE_NAME).map((n) => caches.delete(n)));
      await Promise.all(PRECACHE_URLS.map((u) => (MEM.has(u) ? Promise.resolve() : hydrateFromDisk(u))));
      await self.clients.claim();
    })()
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // 1. HTML Routes (/ and /folio): Sub-millisecond RAM Cache-First + background SWR
  // Normalize by pathname so ?track=...&node=...&view=... all share the exact cached HTML bundle!
  if (HTML_PATHS.has(url.pathname)) {
    const t0 = performance.now();
    const key = url.pathname;
    const memHit = MEM.get(key);
    if (memHit) {
      if (Date.now() - memHit.ts > REVALIDATE_MIN_MS) {
        event.waitUntil(revalidateKey(key, memHit.etag));
      }
      const dur = (performance.now() - t0).toFixed(3);
      event.respondWith(new Response(memHit.body, { status: 200, headers: buildHeaders(memHit.headers, 'HIT-RAM', dur) }));
      return;
    }

    event.respondWith(
      (async () => {
        const diskHit = await hydrateFromDisk(key);
        if (diskHit) {
          event.waitUntil(revalidateKey(key, diskHit.etag));
          const dur = (performance.now() - t0).toFixed(3);
          return new Response(diskHit.body, { status: 200, headers: buildHeaders(diskHit.headers, 'HIT-DISK', dur) });
        }
        const netRes = await fetch(req);
        if (netRes.ok) {
          event.waitUntil(storeInCaches(key, netRes.clone()));
        }
        return netRes;
      })()
    );
    return;
  }

  // 2. Immutable static vendor assets (e.g. ELKjs worker): Cache-First
  if (url.pathname.startsWith('/static/vendor/')) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE_NAME);
        const hit = await cache.match(req);
        if (hit) return hit;
        const netRes = await fetch(req);
        if (netRes.ok) cache.put(req, netRes.clone());
        return netRes;
      })()
    );
  }
});

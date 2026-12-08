// Two-tier hot edge cache (Worker Isolate RAM + Cloudflare Edge Cache API + KV fallback)
// Eliminates per-request KV roundtrips while refreshing asynchronously in background (SWR).

const FRESH_MS = 20_000;
const STALE_MS = 180_000;
const EDGE_CACHE_URL = 'https://math.verifytask.cn/__internal_edge_cache/arena.json';

function getStore() {
  if (!globalThis.__MATH_ARENA_CACHE__) {
    globalThis.__MATH_ARENA_CACHE__ = {
      arena: null, // { value, rev, etag, fetchedAt }
      arenaInflight: null,
      health: null, // { value, fetchedAt }
      healthInflight: null,
    };
  }
  return globalThis.__MATH_ARENA_CACHE__;
}

async function fetchArenaFromKV(env) {
  const { value, metadata } = await env.MATH_ARENA_KV.getWithMetadata('arena.json', 'text');
  if (!value) return null;
  const rev = (metadata && metadata.revision) || '';
  const etag = rev ? `"${rev}"` : null;
  return { value, rev, etag, fetchedAt: Date.now() };
}

async function writeEdgeCache(entry) {
  try {
    if (typeof caches === 'undefined' || !caches.default) return;
    const headers = {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=30, s-maxage=30',
      'X-Arena-Rev': entry.rev || '',
    };
    await caches.default.put(EDGE_CACHE_URL, new Response(entry.value, { status: 200, headers }));
  } catch (_) {
    // Ignore edge cache errors in local dev
  }
}

async function readEdgeCache() {
  try {
    if (typeof caches === 'undefined' || !caches.default) return null;
    const hit = await caches.default.match(EDGE_CACHE_URL);
    if (!hit) return null;
    const value = await hit.text();
    if (!value) return null;
    const rev = hit.headers.get('X-Arena-Rev') || '';
    const etag = rev ? `"${rev}"` : null;
    return { value, rev, etag, fetchedAt: Date.now() };
  } catch (_) {
    return null;
  }
}

function triggerBackgroundRefresh(env, waitUntil) {
  const store = getStore();
  if (store.arenaInflight) return;
  const p = fetchArenaFromKV(env)
    .then(async (fresh) => {
      if (fresh) {
        store.arena = fresh;
        await writeEdgeCache(fresh);
      }
    })
    .catch(() => {})
    .finally(() => {
      store.arenaInflight = null;
    });
  store.arenaInflight = p;
  if (typeof waitUntil === 'function') waitUntil(p);
}

export async function getArenaPayload(env, waitUntil) {
  const store = getStore();
  const now = Date.now();
  const cached = store.arena;

  // Tier 1a: Hot isolate RAM (fresh) — 0ms
  if (cached && now - cached.fetchedAt < FRESH_MS) {
    return { ...cached, cacheStatus: 'HIT-MEM' };
  }

  // Tier 1b: Hot isolate RAM (stale-while-revalidate) — 0ms response + async refresh
  if (cached && now - cached.fetchedAt < STALE_MS) {
    triggerBackgroundRefresh(env, waitUntil);
    return { ...cached, cacheStatus: 'STALE-MEM' };
  }

  // Tier 2: Cloudflare Edge Cache API
  const edgeHit = await readEdgeCache();
  if (edgeHit) {
    store.arena = edgeHit;
    return { ...edgeHit, cacheStatus: 'HIT-EDGE' };
  }

  // Tier 3: Origin KV (deduplicated inflight)
  if (!store.arenaInflight) {
    store.arenaInflight = fetchArenaFromKV(env)
      .then(async (fresh) => {
        if (fresh) {
          store.arena = fresh;
          if (typeof waitUntil === 'function') waitUntil(writeEdgeCache(fresh));
          else await writeEdgeCache(fresh);
        }
        return fresh;
      })
      .finally(() => {
        store.arenaInflight = null;
      });
  }
  const fresh = await store.arenaInflight;
  if (!fresh) return null;
  return { ...fresh, cacheStatus: 'MISS-KV' };
}

export async function getHealthPayload(env, waitUntil) {
  const store = getStore();
  const now = Date.now();
  if (store.health && now - store.health.fetchedAt < 15_000) {
    return { value: store.health.value, cacheStatus: 'HIT-MEM' };
  }
  if (!store.healthInflight) {
    store.healthInflight = env.MATH_ARENA_KV.get('health.json', 'text')
      .then((val) => {
        if (val) store.health = { value: val, fetchedAt: Date.now() };
        return val;
      })
      .finally(() => {
        store.healthInflight = null;
      });
  }
  const val = await store.healthInflight;
  if (!val) return null;
  return { value: val, cacheStatus: 'MISS-KV' };
}

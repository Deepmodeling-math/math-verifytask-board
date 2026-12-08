import { getArenaPayload } from '../_arena_cache.js';

const SEC_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Vary': 'Accept-Encoding',
};

const CACHE_CONTROL = 'public, max-age=15, s-maxage=30, stale-while-revalidate=120';

async function handleArena({ request, env, waitUntil }, isHead) {
  const t0 = Date.now();
  const arena = await getArenaPayload(env, waitUntil);
  if (!arena || !arena.value) {
    return new Response(isHead ? null : JSON.stringify({ error: 'syncing' }), {
      status: 503,
      headers: { ...SEC_HEADERS, 'Cache-Control': 'no-store' },
    });
  }
  const dur = Date.now() - t0;
  const headers = {
    ...SEC_HEADERS,
    'Cache-Control': CACHE_CONTROL,
    'X-Arena-Cache': arena.cacheStatus,
    'Server-Timing': `arena;dur=${dur};desc="${arena.cacheStatus}"`,
  };
  if (arena.etag) headers.ETag = arena.etag;
  if (arena.etag && request.headers.get('If-None-Match') === arena.etag) {
    return new Response(null, { status: 304, headers });
  }
  return new Response(isHead ? null : arena.value, { status: 200, headers });
}

export async function onRequestGet(ctx) {
  return handleArena(ctx, false);
}

export async function onRequestHead(ctx) {
  return handleArena(ctx, true);
}

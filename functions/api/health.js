import { getHealthPayload } from '../_arena_cache.js';

async function handleHealth({ env, waitUntil }, isHead) {
  const hit = await getHealthPayload(env, waitUntil);
  if (!hit || !hit.value) {
    return new Response(isHead ? null : JSON.stringify({ status: 'syncing' }), {
      status: 503,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
      },
    });
  }
  return new Response(isHead ? null : hit.value, {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=10, s-maxage=15',
      'X-Content-Type-Options': 'nosniff',
      'X-Arena-Cache': hit.cacheStatus,
    },
  });
}

export async function onRequestGet(ctx) {
  return handleHealth(ctx, false);
}

export async function onRequestHead(ctx) {
  return handleHealth(ctx, true);
}

const SEC_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
};

const CACHE_CONTROL = 'public, max-age=15, s-maxage=30, stale-while-revalidate=120';

export async function onRequestGet({ request, env }) {
  const { value, metadata } = await env.MATH_ARENA_KV.getWithMetadata('arena.json', 'text');
  if (!value) {
    return new Response(JSON.stringify({ error: 'syncing' }), {
      status: 503,
      headers: { ...SEC_HEADERS, 'Cache-Control': 'no-store' },
    });
  }
  const rev = (metadata && metadata.revision) || '';
  const etag = rev ? `"${rev}"` : null;
  if (etag && request.headers.get('If-None-Match') === etag) {
    return new Response(null, {
      status: 304,
      headers: { ...SEC_HEADERS, ETag: etag, 'Cache-Control': CACHE_CONTROL },
    });
  }
  const headers = { ...SEC_HEADERS, 'Cache-Control': CACHE_CONTROL };
  if (etag) headers.ETag = etag;
  return new Response(value, { status: 200, headers });
}

export async function onRequestGet({ env }) {
  const val = await env.MATH_ARENA_KV.get('health.json', 'text');
  if (!val) {
    return new Response(JSON.stringify({ status: 'syncing' }), {
      status: 503,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
      },
    });
  }
  return new Response(val, {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

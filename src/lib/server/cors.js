// Popdle and Quotedle use the API on daily-le.com too.
export const ALLOWED = ['https://popdle.com', 'https://www.popdle.com', 'https://playquotedle.com', 'https://www.playquotedle.com']

export function cors(request) {
  const origin = request.headers.get('origin')
  return { vary: 'origin', 'cache-control': 'no-store', ...(ALLOWED.includes(origin) ? { 'access-control-allow-origin': origin } : {}) }
}

export const preflight = ({ request }) => new Response(null, {
  status: 204,
  headers: { ...cors(request), 'access-control-allow-methods': 'GET, POST', 'access-control-allow-headers': 'content-type', 'access-control-max-age': '86400' }
})

// Only our own pages may send things.
export function foreign(request) {
  const origin = request.headers.get('origin')
  return Boolean(origin) && origin !== new URL(request.url).origin && !ALLOWED.includes(origin)
}

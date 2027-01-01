const securityHeaders = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()'
}

export async function handle({ event, resolve }) {
  const response = await resolve(event)
  for (const [name, value] of Object.entries(securityHeaders)) {
    response.headers.set(name, value)
  }
  // Cloudflare also serves the site at its own address. Only daily-le.com belongs in search.
  if (event.url.hostname.endsWith('.pages.dev')) response.headers.set('X-Robots-Tag', 'noindex')
  return response
}

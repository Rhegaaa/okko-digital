import { NextResponse, type NextRequest } from 'next/server';
import { isolated, live } from './lib/environment';
import { SITE } from './lib/constants';

export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  if (isolated && (path.startsWith('/api/auth/') || path.startsWith('/control'))) {
    return new NextResponse('Espace privé indisponible en prévisualisation.', { status: 403 });
  }
  if (path.startsWith('/api/')) {
    if (!['GET', 'HEAD'].includes(request.method) && !path.startsWith('/api/webhooks/')) {
      const origin = request.headers.get('origin');
      // A TLS terminator can leave Next with an internal HTTP origin. Bind
      // any HTTPS exception to the external Host and the deployment mode.
      const httpsHost = 'https://' + request.headers.get('host');
      const proxiedOrigin =
        origin === httpsHost &&
        ((live && origin === SITE.url) || (isolated && path === '/api/contact'));
      if (
        (origin && origin !== request.nextUrl.origin && !proxiedOrigin) ||
        request.headers.get('sec-fetch-site') === 'cross-site' ||
        (!origin && path.startsWith('/api/admin/'))
      ) {
        return NextResponse.json({ error: 'Origine refusée.' }, { status: 403 });
      }
      if (Number(request.headers.get('content-length')) > (path === '/api/growthpilot/worker' ? 100000 : 65536))
        return new NextResponse(null, { status: 413 });
    }
    return NextResponse.next();
  }
  const nonce = Buffer.from(crypto.randomUUID()).toString('base64');
  const dev = process.env.NODE_ENV === 'development';
  const analytics = live || !!process.env.OKKO_TEST_DATABASE_URL;
  const script = analytics ? 'https://www.googletagmanager.com' : '';
  const tracking = analytics
    ? 'https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com'
    : '';
  const policy = [
    "default-src 'self'",
    "base-uri 'self'",
    "object-src 'none'",
    "frame-ancestors 'none'",
    "form-action 'self' https://accounts.google.com",
    "style-src 'self' 'unsafe-inline'",
    "font-src 'self'",
    "img-src 'self' data: blob: https:",
    "connect-src 'self' https://*.amazonaws.com " + tracking + (dev ? ' ws: wss:' : ''),
    "script-src 'self' 'nonce-" + nonce + "' " + script + (dev ? " 'unsafe-eval'" : ''),
  ].join('; ');
  const headers = new Headers(request.headers);
  headers.set('x-nonce', nonce);
  headers.set('Content-Security-Policy', policy);
  const response = NextResponse.next({ request: { headers } });
  response.headers.set('Content-Security-Policy', policy);
  return response;
}
export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.svg|images/|sitemap.xml|robots.txt|llms.txt|og-image.png).*)',
  ],
};

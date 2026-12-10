import { defineMiddleware } from 'astro:middleware';

const CANONICAL = 'verdictethics.com';

export const onRequest = defineMiddleware((context, next) => {
  const { pathname, search } = context.url;
  // Probes must get the JSON body, including when the public host is www.
  if (pathname === '/healthz' || pathname === '/healthz/') return next();

  const raw = context.request.headers.get('x-forwarded-host') || context.request.headers.get('host') || '';
  const host = raw.split(',')[0].trim().toLowerCase().replace(/:\d+$/, '');
  if (host === `www.${CANONICAL}`) {
    return new Response(null, { status: 301, headers: { Location: `https://${CANONICAL}${pathname}${search}` } });
  }
  return next();
});

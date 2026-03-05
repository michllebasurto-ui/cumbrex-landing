import { defineMiddleware } from 'astro:middleware';
import { fetchTenantConfig } from '../lib/api';

function extractSubdomain(request: Request): string | null {
  const host = request.headers.get('host') ?? '';
  // Strip port
  const hostname = host.split(':')[0];
  const parts = hostname.split('.');

  // localhost or IP → no subdomain
  if (parts.length < 2) return null;

  // Standard domain: subdomain.domain.tld (3+ parts)
  // Skip "www" and "api" — not tenant subdomains
  if (parts.length >= 3) {
    const sub = parts[0];
    if (sub === 'www' || sub === 'api') return null;
    return sub;
  }

  return null;
}

export const onRequest = defineMiddleware(async (context, next) => {
  const { request, locals, url } = context;

  // Dev fallback: ?tenant= query param
  const tenantParam = url.searchParams.get('tenant');

  const subdomain = tenantParam ?? extractSubdomain(request);

  if (!subdomain) {
    locals.tenant = null;
    locals.subdomain = null;
    return next();
  }

  const tenant = await fetchTenantConfig(subdomain);

  if (!tenant) {
    locals.tenant = null;
    locals.subdomain = subdomain;
    return next();
  }

  locals.tenant = tenant;
  locals.subdomain = subdomain;

  const response = await next();

  response.headers.set('Cache-Control', 's-maxage=60, stale-while-revalidate=300');
  response.headers.set('Vary', 'Host');

  return response;
});

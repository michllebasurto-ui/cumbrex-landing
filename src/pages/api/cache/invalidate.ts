import type { APIRoute } from 'astro';
import { tenantCache } from '../../../lib/api';

export const POST: APIRoute = async ({ request }) => {
  const adminApiKey = import.meta.env.ADMIN_API_KEY ?? 'dev-secret';
  const authHeader = request.headers.get('Authorization') ?? '';

  if (authHeader !== `Bearer ${adminApiKey}`) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  let body: Record<string, unknown> = {};
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    // empty body is OK — means clear all
  }

  const subdomain = typeof body.subdomain === 'string' ? body.subdomain : null;

  if (subdomain) {
    tenantCache.delete(subdomain);
    return new Response(
      JSON.stringify({ message: `Cache invalidated for subdomain: ${subdomain}` }),
      { status: 200, headers: { 'Content-Type': 'application/json' } },
    );
  }

  tenantCache.clear();
  return new Response(
    JSON.stringify({ message: 'All tenant cache cleared' }),
    { status: 200, headers: { 'Content-Type': 'application/json' } },
  );
};

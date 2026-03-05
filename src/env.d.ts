/// <reference types="astro/client" />

import type { TenantConfig } from './lib/types';

declare namespace App {
  interface Locals {
    tenant: TenantConfig | null;
    subdomain: string | null;
  }
}

import type { TenantConfig } from './types';
import { MemoryCache } from './cache';

const cache = new MemoryCache<TenantConfig>(60);

const MOCK_TENANTS: Record<string, TenantConfig> = {
  acme: {
    id: 'tenant-acme',
    subdomain: 'acme',
    templateId: 'default',
    branding: {
      name: 'Acme Corporation',
      primaryColor: '#3B82F6',
      secondaryColor: '#1D4ED8',
    },
    navigation: {
      links: [
        { label: 'Inicio', href: '#' },
        { label: 'Características', href: '#features' },
        { label: 'Precios', href: '#pricing' },
        { label: 'Contacto', href: '#contact' },
      ],
    },
    sections: [
      {
        type: 'hero',
        visible: true,
        sortOrder: 1,
        data: {
          title: 'Bienvenido a Acme',
          subtitle: 'Soluciones empresariales de clase mundial',
          ctaText: 'Comenzar ahora',
          ctaHref: '#pricing',
        },
      },
      {
        type: 'features',
        visible: true,
        sortOrder: 2,
        data: {
          title: 'Nuestras ventajas',
          items: [
            {
              icon: '🚀',
              title: 'Innovación',
              description: 'Tecnología de vanguardia para impulsar tu negocio.',
            },
            {
              icon: '🔒',
              title: 'Seguridad',
              description: 'Protección de datos con estándares enterprise.',
            },
            {
              icon: '🕐',
              title: 'Soporte 24/7',
              description: 'Equipo dedicado disponible todo el tiempo.',
            },
          ],
        },
      },
      {
        type: 'testimonials',
        visible: true,
        sortOrder: 3,
        data: {
          title: 'Lo que dicen nuestros clientes',
          items: [
            {
              name: 'María García',
              role: 'CEO, TechStart',
              quote: 'Acme transformó por completo nuestra operación. Resultados excepcionales.',
            },
            {
              name: 'Carlos Rodríguez',
              role: 'Director de TI, MegaCorp',
              quote: 'La mejor inversión que hemos hecho. Soporte inmejorable.',
            },
          ],
        },
      },
      {
        type: 'pricing',
        visible: true,
        sortOrder: 4,
        data: {
          title: 'Planes y Precios',
          plans: [
            {
              name: 'Básico',
              price: 9,
              currency: 'USD',
              period: 'mes',
              description: 'Ideal para comenzar',
              features: ['5 usuarios', '10 GB almacenamiento', 'Soporte por email'],
              ctaText: 'Empezar gratis',
              ctaHref: '/registro',
              featured: false,
            },
            {
              name: 'Pro',
              price: 29,
              currency: 'USD',
              period: 'mes',
              description: 'Para equipos en crecimiento',
              features: ['25 usuarios', '100 GB almacenamiento', 'Soporte prioritario', 'API access'],
              ctaText: 'Elegir Pro',
              ctaHref: '/registro',
              featured: true,
            },
            {
              name: 'Enterprise',
              price: 99,
              currency: 'USD',
              period: 'mes',
              description: 'Para grandes organizaciones',
              features: ['Usuarios ilimitados', '1 TB almacenamiento', 'Soporte dedicado', 'SLA garantizado'],
              ctaText: 'Contactar ventas',
              ctaHref: '/contacto',
              featured: false,
            },
          ],
        },
      },
      {
        type: 'cta',
        visible: true,
        sortOrder: 5,
        data: {
          title: '¿Listo para comenzar?',
          subtitle: 'Únete a miles de empresas que ya confían en Acme.',
          ctaText: 'Comenzar ahora',
          ctaHref: '/registro',
        },
      },
      {
        type: 'footer',
        visible: true,
        sortOrder: 6,
        data: {
          copyright: '© 2026 Acme Corporation',
          links: [
            { label: 'Privacidad', href: '/privacidad' },
            { label: 'Términos', href: '/terminos' },
          ],
        },
      },
    ],
  },
  globex: {
    id: 'tenant-globex',
    subdomain: 'globex',
    templateId: 'premium',
    branding: {
      name: 'Globex Industries',
      primaryColor: '#10B981',
      secondaryColor: '#059669',
    },
    navigation: {
      links: [
        { label: 'Home', href: '#' },
        { label: 'Soluciones', href: '#features' },
        { label: 'Pricing', href: '#pricing' },
        { label: 'Contáctanos', href: '#contact' },
      ],
    },
    sections: [
      {
        type: 'hero',
        visible: true,
        sortOrder: 1,
        data: {
          title: 'Globex Industries',
          subtitle: 'Innovación sin límites',
          ctaText: 'Descubrir más',
          ctaHref: '#features',
        },
      },
      {
        type: 'features',
        visible: true,
        sortOrder: 2,
        data: {
          title: 'Por qué elegirnos',
          items: [
            {
              icon: '💡',
              title: 'Tecnología',
              description: 'Soluciones tecnológicas de última generación.',
            },
            {
              icon: '🌍',
              title: 'Escala Global',
              description: 'Presencia en más de 50 países del mundo.',
            },
            {
              icon: '⚙️',
              title: 'Personalización',
              description: 'Adaptamos cada solución a tu negocio único.',
            },
          ],
        },
      },
      {
        type: 'testimonials',
        visible: true,
        sortOrder: 3,
        data: {
          title: 'Testimonios',
          items: [
            {
              name: 'Ana Martínez',
              role: 'CTO, InnovateTech',
              quote: 'Globex superó todas nuestras expectativas. Una empresa de primer nivel.',
            },
            {
              name: 'Roberto Silva',
              role: 'VP Operaciones, GlobalCo',
              quote: 'La innovación de Globex nos permitió escalar rápidamente.',
            },
          ],
        },
      },
      {
        type: 'pricing',
        visible: true,
        sortOrder: 4,
        data: {
          title: 'Nuestros Planes',
          plans: [
            {
              name: 'Starter',
              price: 19,
              currency: 'USD',
              period: 'mes',
              description: 'Perfecto para emprendedores',
              features: ['3 proyectos', '5 GB almacenamiento', 'Chat support'],
              ctaText: 'Iniciar gratis',
              ctaHref: '/registro',
              featured: false,
            },
            {
              name: 'Growth',
              price: 49,
              currency: 'USD',
              period: 'mes',
              description: 'Para negocios en expansión',
              features: ['20 proyectos', '50 GB almacenamiento', 'Soporte prioritario', 'Integraciones'],
              ctaText: 'Elegir Growth',
              ctaHref: '/registro',
              featured: true,
            },
            {
              name: 'Scale',
              price: 149,
              currency: 'USD',
              period: 'mes',
              description: 'Para empresas de alto crecimiento',
              features: ['Proyectos ilimitados', '500 GB almacenamiento', 'Manager dedicado', 'Custom workflows'],
              ctaText: 'Hablar con ventas',
              ctaHref: '/contacto',
              featured: false,
            },
          ],
        },
      },
      {
        type: 'cta',
        visible: true,
        sortOrder: 5,
        data: {
          title: 'Empieza tu transformación hoy',
          subtitle: 'Más de 10,000 empresas ya confían en Globex Industries.',
          ctaText: 'Descubrir más',
          ctaHref: '/registro',
        },
      },
      {
        type: 'footer',
        visible: true,
        sortOrder: 6,
        data: {
          copyright: '© 2026 Globex Industries',
          links: [
            { label: 'Privacidad', href: '/privacidad' },
            { label: 'Términos', href: '/terminos' },
          ],
        },
      },
    ],
  },
};

export async function fetchTenantConfig(subdomain: string): Promise<TenantConfig | null> {
  const cached = cache.get(subdomain);
  if (cached) return cached;

  const apiUrl = import.meta.env.API_URL ?? 'http://localhost:5000';

  try {
    const response = await fetch(`${apiUrl}/api/tenant/config`, {
      headers: {
        'X-Tenant-Subdomain': subdomain,
      },
      signal: AbortSignal.timeout(3000),
    });

    if (!response.ok) {
      if (response.status === 404) return null;
      throw new Error(`API error: ${response.status}`);
    }

    const tenant = (await response.json()) as TenantConfig;
    cache.set(subdomain, tenant);
    return tenant;
  } catch {
    // API not available — use mock data in development
    const mock = MOCK_TENANTS[subdomain];
    if (mock) {
      cache.set(subdomain, mock);
      return mock;
    }
    return null;
  }
}

export { cache as tenantCache };

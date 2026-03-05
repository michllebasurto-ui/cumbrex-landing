# cumbrex-landing

Landing multi-tenant SSR para la plataforma SaaS **Cumbrex**, construida con **Astro 5.x**, **Tailwind CSS 4.x** y **@astrojs/node** para despliegue en Azure App Service.

## Descripción

Este repositorio contiene el frontend de landings personalizadas para cada cliente (tenant) de Cumbrex. Cuando un usuario visita `clienteA.cumbrex.lat`, el servidor detecta el subdominio, obtiene la configuración del tenant desde la API (o datos mock en desarrollo), selecciona el template correspondiente y renderiza el sitio personalizado con los colores, textos y secciones del cliente.

## Arquitectura

```
cumbrex-api (ASP.NET 8)  ←→  cumbrex-landing (Astro 5 SSR)  ←→  cumbrex-app (React SPA)
    api.cumbrex.lat              *.cumbrex.lat                    www.cumbrex.lat/app
```

## Cómo correr localmente

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo
npm run dev
```

El servidor se inicia en `http://localhost:4321`.

### URLs de prueba para tenants (sin necesidad de API)

Los tenants **acme** y **globex** funcionan con datos mock sin la API corriendo:

| URL | Tenant | Template |
|-----|--------|----------|
| `http://localhost:4321/?tenant=acme` | Acme Corporation | default (azul) |
| `http://localhost:4321/?tenant=globex` | Globex Industries | premium (verde) |

### Preview para el editor (iframe)

```
http://localhost:4321/preview?tenant=acme
```

## Templates disponibles

| ID | Descripción | Colores |
|----|-------------|---------|
| `default` | Diseño limpio y profesional | Azul |
| `premium` | Gradientes y animaciones CSS | Personalizado |
| `minimal` | Tipografía serif, mucho espacio | Neutros |
| `legal` | Formal, tonos oscuros (navy/dorado) | Navy + Dorado |

## Cómo funciona el Preview para el editor

El editor SPA (`cumbrex-app`) carga la página `/preview?tenant=xxx` en un `<iframe>`. El componente `PreviewListener.astro` agrega un script que escucha mensajes `postMessage`:

### Mensajes soportados

```javascript
// Cambiar colores del tenant
iframe.contentWindow.postMessage({
  type: 'UPDATE_COLORS',
  payload: { primary: '#ff0000', secondary: '#cc0000' }
}, '*');

// Actualizar texto de un campo
iframe.contentWindow.postMessage({
  type: 'UPDATE_COMPONENT',
  payload: { section: 'hero', key: 'title', value: 'Nuevo título' }
}, '*');

// Mostrar/ocultar una sección
iframe.contentWindow.postMessage({
  type: 'TOGGLE_COMPONENT',
  payload: { section: 'pricing', visible: false }
}, '*');
```

Cuando el preview carga, envía a la ventana padre:
```javascript
{ type: 'PREVIEW_READY' }
```

## Cómo agregar una nueva plantilla

1. Crear directorio `src/templates/mi-template/`
2. Crear `src/templates/mi-template/Index.astro` con prop `tenant: TenantConfig`
3. Agregar `'mi-template'` al tipo `TemplateId` en `src/lib/types.ts`
4. Registrar el import en `src/pages/[...slug].astro` y `src/pages/preview.astro`

## Invalidar cache de tenant

```bash
# Invalidar un tenant específico
curl -X POST http://localhost:4321/api/cache/invalidate \
  -H "Authorization: Bearer dev-secret" \
  -H "Content-Type: application/json" \
  -d '{"subdomain": "acme"}'

# Limpiar toda la cache
curl -X POST http://localhost:4321/api/cache/invalidate \
  -H "Authorization: Bearer dev-secret" \
  -H "Content-Type: application/json" \
  -d '{}'
```

## Variables de entorno

| Variable | Descripción | Ejemplo |
|----------|-------------|---------|
| `API_URL` | URL base de la API de Cumbrex | `http://localhost:5000` |
| `ADMIN_API_KEY` | Clave secreta para invalidar cache | `dev-secret` |
| `PUBLIC_APP_URL` | URL del dashboard SPA | `http://localhost:5173` |

Copiar `.env` como base y ajustar según el entorno.

## Build y producción

```bash
npm run build
```

Los archivos generados quedan en `dist/`. Para correr el servidor standalone:

```bash
node ./dist/server/entry.mjs
```

## Deploy a Azure App Service

El workflow `.github/workflows/deploy-landing.yml` se activa automáticamente en cada push a `main`:

1. Instala dependencias (`npm ci`)
2. Construye el proyecto (`npm run build`)
3. Crea `deploy.zip` del directorio `dist/`
4. Despliega en Azure App Service usando el secret `AZURE_LANDING_PUBLISH_PROFILE`

### Secrets requeridos en GitHub

- `AZURE_LANDING_PUBLISH_PROFILE`: Perfil de publicación de Azure App Service
- `API_URL`: URL de la API en producción
- `ADMIN_API_KEY`: Clave de invalidación de cache
- `PUBLIC_APP_URL`: URL del dashboard en producción

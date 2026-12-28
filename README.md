# Hondo

Landing de portfolio para un producto ficticio del agro: una lanza con sensores que vigila el grano dentro del silobolsa. Miles de granos en WebGL pasan de cultivo en pie a bolsa, corte, mapa de calor y logotipo mientras se baja.

**Stack:** Next.js 16, React 19, TypeScript, Three.js con React Three Fiber, GSAP ScrollTrigger, Lenis, CSS Modules y Playwright.

## Uso

Requiere Node 20.9 o superior.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # versión de producción
npm run lint
npm run tipos
npx playwright install chromium   # una sola vez
npm run e2e
```

## Despliegue

Funciona en Vercel sin configuración. Para otro dominio, definir `NEXT_PUBLIC_SITE_URL` (lo usan los metadatos y la imagen para compartir).

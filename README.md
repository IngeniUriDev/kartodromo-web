# Kartódromo Sabaneta

Landing page en español para presentar las experiencias del kartódromo con una identidad visual inspirada en las carreras y la adrenalina.

## Experiencias

- Go Karts
- Motódromo
- Gotcha
- Restaurante
- Zona para niños

Los precios aparecen como **$0 MXN** únicamente para la demostración. Esta primera versión no incluye compras ni reservaciones en línea; el contacto con el público se realiza por WhatsApp.

## Tecnología

- Next.js 16 App Router
- React 19 y TypeScript
- Tailwind CSS 4

El catálogo tipado de experiencias se mantiene en `lib/experiences.ts`, separado de la presentación para facilitar su futura sustitución por una API. La landing se renderiza como Server Components; la navegación móvil es interactiva.

El logo original está en `KSLogo.png`; `public/ks-logo.png` es su versión preparada con fondo transparente y se muestra desde `components/BrandLogo.tsx`. Los efectos visuales del logo se ajustan en `app/globals.css`.

La ruta `/admin` conserva el panel previo y está separada de esta landing. Para usarla, configura las variables de entorno de Supabase que consume `lib/supabaseClient.ts`.

## Desarrollo

```bash
npm ci
npm run dev
```

Validaciones disponibles:

```bash
npm run lint
npm run build
```

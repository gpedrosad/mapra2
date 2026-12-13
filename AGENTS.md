# AGENTS.md

Instrucciones y convenciones clave del proyecto **Marcela Pedrosa** (Next.js App Router).

## Dominio de producción

- El dominio canónico de producción es **`https://mpedrosa.studio`** (sin `www`).
- **"marcelapedrosa" es la marca, no el dominio**: **nunca** usar `https://marcelapedrosa.com` como `SITE_URL`, `canonical`, `metadataBase`, `sitemap`, `robots`, Open Graph, JSON-LD ni en `public/llms.txt` (el HTTPS de `marcelapedrosa.com` falla).
- El correo **`contacto@marcelapedrosa.com`** (`CONTACT_EMAIL` en `src/lib/site.ts`) **sí** es el correo oficial de contacto y no debe cambiarse.

## Fuente de verdad en código

- **Constante central:** `SITE_URL` (y el helper `absoluteUrl`) en `src/lib/site.ts`:
  - Default: `"https://mpedrosa.studio"` (sin barra final).
  - Override opcional mediante la variable de entorno `NEXT_PUBLIC_SITE_URL`.
- **Usos principales de `SITE_URL` / `absoluteUrl`:**
  - `metadataBase`, Open Graph, Twitter y `JsonLd` raíz: `src/app/layout.tsx`.
  - Helper `pageMetadata` (canonical, Open Graph y Twitter): `src/lib/metadata.ts` (y helpers equivalentes en `src/app/cuadros/seo.ts`, `src/app/guias/lib/guides.ts` y `src/app/artistas-chilenas/ui.tsx`).
  - Sitemap: `src/app/sitemap.ts`.
  - Robots (`sitemap`): `src/app/robots.ts`.
  - JSON-LD (Artwork, ItemList, Breadcrumb, Article/CollectionPage, Offer): `src/app/components/seo/ItemListJsonLd.tsx`, `src/app/components/seo/VisualArtworkJsonLd.tsx`, `src/app/components/seo/Breadcrumbs.tsx`, `src/app/cuadros/BreadcrumbJsonLd.tsx`, `src/app/cuadros/CuadrosLanding.tsx`, `src/app/guias/components/GuideShell.tsx`, `src/app/guias/page.tsx`, `src/app/artistas-chilenas/ui.tsx`, `src/app/artistas-chilenas/page.tsx`, `src/app/artistas-chilenas/pintoras-chilenas-contemporaneas/page.tsx`, `src/app/page.tsx`, `src/lib/seo-artworks.ts` y landings SEO.
- **Páginas que todavía tienen su propio default local (`process.env.NEXT_PUBLIC_SITE_URL || "https://mpedrosa.studio"`):**
  - `src/app/contacto/page.tsx`
  - `src/app/devoluciones/page.tsx`
  - `src/app/esculturas/page.tsx`
  - `src/app/marcela-pedrosa/page.tsx`
  - `src/app/pintora-concepcion/page.tsx`
  - `src/app/pinturas/page.tsx`
  - `src/app/prensa/page.tsx`
  - `src/app/privacidad/page.tsx`
  - `src/app/tiempos-de-entrega/page.tsx`
- **Otros archivos del repo con el dominio canónico:**
  - `public/llms.txt`: todas las URLs apuntan a `https://mpedrosa.studio`.
  - `scripts/gsc-report.mjs` y `scripts/gsc-report-md.mjs`: propiedad de Search Console por defecto `sc-domain:mpedrosa.studio` (override con `GSC_SITE_URL`).
  - `.cursor/rules/gsc.mdc`: propiedad `sc-domain:mpedrosa.studio` y sitemap `https://mpedrosa.studio/sitemap.xml`.

import { MetadataRoute } from "next";
import { LEGACY_ARTWORK_PATHS } from "@/lib/artwork-slugs";
import { listCatalogArtworks } from "@/lib/artworks";
import { getAbsoluteSiteImageUrl } from "@/lib/cloudinary";
import { listGresArtworks } from "@/lib/managed-image-store";
import { SEO_GUIDES } from "@/lib/seo-guides";
import { SITEMAP_ROUTES } from "@/lib/seo-routes";
import { lastModifiedFor } from "@/lib/sitemap-lastmod";
import { absoluteUrl, SITE_URL } from "@/lib/site";
import { PERFILES } from "./artistas-chilenas/ui";
import { CUADRO_PAGES } from "./cuadros/pages";
import { GUIDES } from "./guias/lib/guides";

/** URLs que responden 301/308 o no deben indexarse. No entran al sitemap. */
const EXCLUDED = new Set([
  "/cuadros-para-living",
  "/encargar-una-pintura",
  "/pinturas-originales",
  "/pinturas-originales-a-la-venta",
  "/admin/imagenes",
  "/imagenes",
  ...LEGACY_ARTWORK_PATHS,
]);

type Route = {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [works, gres] = await Promise.all([
    listCatalogArtworks(),
    listGresArtworks(),
  ]);
  const known = new Set<string>();

  const homeImages = [
    getAbsoluteSiteImageUrl("bosque", SITE_URL),
    getAbsoluteSiteImageUrl("elefante", SITE_URL),
  ];
  const paintingImages = works
    .map((work) => absoluteUrl(work.imageUrl))
    .filter(Boolean);
  const gresImages = gres
    .map((item) => absoluteUrl(item.imageUrl))
    .filter(Boolean);

  const imagesForPath = (path: string): string[] | undefined => {
    if (path === "/") return homeImages;
    if (path === "/pinturas" && paintingImages.length > 0) return paintingImages;
    if (path === "/esculturas" && gresImages.length > 0) return gresImages;
    return undefined;
  };

  const extraRoutes: Route[] = [
    { path: "/guias", changeFrequency: "monthly", priority: 0.8 },
    ...GUIDES.map((guide) => ({
      path: `/guias/${guide.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    ...SEO_GUIDES.filter((guide) => guide.path !== "/guias").map((guide) => ({
      path: guide.path,
      changeFrequency: "monthly" as const,
      priority: guide.priority,
    })),
    { path: "/artistas-chilenas", changeFrequency: "monthly" as const, priority: 0.8 },
    ...PERFILES.map((perfil) => ({
      path: `/artistas-chilenas/${perfil.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...CUADRO_PAGES.map((page) => ({
      path: page.path,
      changeFrequency: "monthly" as const,
      priority: page.path === "/cuadros" ? 0.85 : 0.75,
    })),
  ];

  const staticRoutes: MetadataRoute.Sitemap = [];

  for (const route of [...SITEMAP_ROUTES, ...extraRoutes]) {
    if (known.has(route.path) || EXCLUDED.has(route.path)) continue;
    known.add(route.path);
    const images = imagesForPath(route.path);
    staticRoutes.push({
      url: route.path === "/" ? absoluteUrl("/") : absoluteUrl(route.path),
      lastModified: lastModifiedFor(route.path),
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      ...(images ? { images } : {}),
    });
  }

  const artworkRoutes: MetadataRoute.Sitemap = works
    .filter((work) => !known.has(`/pinturas/${work.slug}`))
    .filter((work) => !EXCLUDED.has(`/pinturas/${work.slug}`))
    .map((work) => ({
      url: absoluteUrl(`/pinturas/${work.slug}`),
      lastModified: lastModifiedFor(`/pinturas/${work.slug}`),
      changeFrequency: "monthly",
      priority: 0.7,
      images: [absoluteUrl(work.imageUrl)],
    }));

  return [...staticRoutes, ...artworkRoutes];
}

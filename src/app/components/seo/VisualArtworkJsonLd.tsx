import { absoluteUrl, ARTIST_NAME, SITE_URL } from "@/lib/site";
import type { CatalogArtwork } from "@/lib/artworks";

type RelatedWork = {
  href: string;
  label: string;
};

/**
 * VisualArtwork solo con datos que ya están en la ficha.
 * Sin precio, sin reseñas y sin unidad de medida inventada.
 * `isRelatedTo` apunta a otras fichas reales, no a una oferta.
 */
export default function VisualArtworkJsonLd({
  artwork,
  description,
  related = [],
}: {
  artwork: CatalogArtwork;
  description?: string;
  related?: RelatedWork[];
}) {
  const artistId = `${SITE_URL}/#artist`;
  const artworkUrl = `${SITE_URL}/pinturas/${artwork.slug}`;
  const resolvedImageUrl = absoluteUrl(artwork.imageUrl);

  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "VisualArtwork",
    name: artwork.name,
    image: {
      "@type": "ImageObject",
      contentUrl: resolvedImageUrl,
      url: artworkUrl,
      caption: artwork.alt || artwork.name,
      creditText: ARTIST_NAME,
      creator: { "@id": artistId },
      copyrightNotice: `© ${ARTIST_NAME}`,
      acquireLicensePage: `${SITE_URL}/comprar-pintura-concepcion`,
    },
    url: artworkUrl,
    artform: "Pintura",
    artist: {
      "@id": artistId,
      "@type": "Person",
      name: ARTIST_NAME,
      url: `${SITE_URL}/marcela-pedrosa`,
    },
  };

  if (artwork.medium) {
    schema.artMedium = artwork.medium;
    if (/tela/i.test(artwork.medium)) schema.artworkSurface = "tela";
  }
  schema.creator = {
    "@id": artistId,
    "@type": "Person",
    name: ARTIST_NAME,
    url: `${SITE_URL}/marcela-pedrosa`,
  };
  if (description) {
    schema.description = description;
  } else if (artwork.name || artwork.info) {
    schema.description = [artwork.name, artwork.info].filter(Boolean).join(". ");
  }
  schema.mainEntityOfPage = artworkUrl;
  if (related.length > 0) {
    schema.isRelatedTo = related.map((item) => ({
      "@type": "VisualArtwork",
      name: item.label,
      url: absoluteUrl(item.href),
    }));
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

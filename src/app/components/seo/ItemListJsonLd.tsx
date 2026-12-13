import React from "react";
import { absoluteUrl, ARTIST_NAME, SITE_URL } from "@/lib/site";

export type ItemListJsonLdItem = {
  name: string;
  imageUrl: string;
  url?: string;
  description?: string;
  artMedium?: string;
  artform?: string;
};

export type ItemListJsonLdProps = {
  items: ItemListJsonLdItem[];
  listName: string;
  listUrl: string;
  artform?: string;
};

/**
 * Schema.org ItemList of VisualArtwork with ImageObject (server-side JSON-LD).
 */
export default function ItemListJsonLd({
  items,
  listName,
  listUrl,
  artform,
}: ItemListJsonLdProps) {
  const artistId = `${SITE_URL}/#artist`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: listName,
    url: listUrl,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => {
      const resolvedImageUrl = absoluteUrl(item.imageUrl);
      const artwork: Record<string, unknown> = {
        "@type": "VisualArtwork",
        name: item.name,
        artist: { "@id": artistId },
        creator: { "@id": artistId },
        image: {
          "@type": "ImageObject",
          contentUrl: resolvedImageUrl,
          url: item.url || listUrl,
          caption: item.description
            ? `${item.name} — ${item.description}`
            : item.name,
          creditText: ARTIST_NAME,
          creator: { "@id": artistId },
          copyrightNotice: `© ${ARTIST_NAME}`,
          acquireLicensePage: `${SITE_URL}/comprar-pintura-concepcion`,
        },
      };

      const resolvedArtform = item.artform || artform;
      if (resolvedArtform) artwork.artform = resolvedArtform;
      if (item.url) artwork.url = item.url;
      if (item.description) artwork.description = item.description;
      if (item.artMedium) artwork.artMedium = item.artMedium;

      return {
        "@type": "ListItem",
        position: index + 1,
        item: artwork,
      };
    }),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

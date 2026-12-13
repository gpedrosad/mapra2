import React from "react";
import { absoluteUrl, ARTIST_NAME, SITE_URL } from "@/lib/site";

export type ProductJsonLdProps = {
  name: string;
  description: string;
  imageUrl: string;
  price: number;
  priceCurrency?: string;
  url: string;
  availability?: string;
  artworkUrl?: string;
  artMedium?: string;
  caption?: string;
  returnPolicyDays?: number;
  returnPolicyUrl?: string;
};

/**
 * Schema.org Product + VisualArtwork + ImageObject + Offer (server-side JSON-LD).
 */
export default function ProductJsonLd({
  name,
  description,
  imageUrl,
  price,
  priceCurrency = "CLP",
  url,
  availability,
  artworkUrl,
  artMedium,
  caption,
  returnPolicyDays,
  returnPolicyUrl,
}: ProductJsonLdProps) {
  const artistId = `${SITE_URL}/#artist`;
  const resolvedImageUrl = absoluteUrl(imageUrl);

  const offer: Record<string, unknown> = {
    "@type": "Offer",
    price,
    priceCurrency,
    url,
    itemCondition: "https://schema.org/NewCondition",
    seller: { "@id": artistId },
  };

  if (availability) offer.availability = availability;
  if (typeof returnPolicyDays === "number" && returnPolicyDays > 0) {
    const returnPolicy: Record<string, unknown> = {
      "@type": "MerchantReturnPolicy",
      applicableCountry: "CL",
      returnPolicyCategory:
        "https://schema.org/MerchantReturnFiniteReturnWindow",
      merchantReturnDays: returnPolicyDays,
    };
    if (returnPolicyUrl) returnPolicy.merchantReturnLink = returnPolicyUrl;
    offer.hasMerchantReturnPolicy = returnPolicy;
  }

  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": ["Product", "VisualArtwork"],
    name,
    description,
    brand: {
      "@type": "Brand",
      name: ARTIST_NAME,
    },
    creator: { "@id": artistId },
    artist: { "@id": artistId },
    artform: "Pintura",
    image: {
      "@type": "ImageObject",
      contentUrl: resolvedImageUrl,
      url: artworkUrl || url,
      caption: caption || `${name} — ${description}`,
      creditText: ARTIST_NAME,
      creator: { "@id": artistId },
      copyrightNotice: `© ${ARTIST_NAME}`,
      acquireLicensePage: `${SITE_URL}/comprar-pintura-concepcion`,
    },
    url,
    offers: offer,
  };

  if (artMedium) schema.artMedium = artMedium;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

import React from "react";

export interface PersonSchemaProps {
  name: string;
  jobTitle: string;
  nationality: string;
  homeLocation: {
    "@type": "Place";
    name: string;
  };
  url: string;
  image?: string;
  sameAs?: string[];
  email?: string;
  telephone?: string;
  description?: string;
  knowsAbout?: string[];
  areaServed?: string | string[];
  address?: {
    addressLocality: string;
    addressRegion: string;
    addressCountry: string;
  };
}

/**
 * Schema.org @graph unificado: VisualArtist (#artist), LocalBusiness/ArtGallery (#studio) y WebSite (#website).
 */
export default function JsonLd({
  name,
  jobTitle,
  nationality,
  homeLocation,
  url,
  image,
  sameAs = [],
  email,
  telephone,
  description,
  knowsAbout = [],
  areaServed,
  address,
}: PersonSchemaProps) {
  const baseUrl = url.replace(/\/+$/, "");
  const artistId = `${baseUrl}/#artist`;
  const studioId = `${baseUrl}/#studio`;
  const websiteId = `${baseUrl}/#website`;

  const imageObject = image
    ? {
        "@type": "ImageObject",
        contentUrl: image,
        url: image,
        creditText: name,
        creator: { "@id": artistId },
        copyrightNotice: `© ${name}`,
        acquireLicensePage: `${baseUrl}/comprar-pintura-concepcion`,
      }
    : undefined;

  const postalAddress = address
    ? {
        "@type": "PostalAddress",
        ...address,
      }
    : undefined;

  const countryName = nationality === "Chilena" ? "Chile" : nationality;

  const artistNode: Record<string, unknown> = {
    "@type": ["Person", "VisualArtist"],
    "@id": artistId,
    name,
    jobTitle,
    nationality: {
      "@type": "Country",
      name: countryName,
    },
    homeLocation,
    url: baseUrl,
    worksFor: { "@id": studioId },
    knowsAbout:
      knowsAbout.length > 0
        ? knowsAbout
        : [
            "Pintura",
            "Arte",
            "Óleo sobre tela",
            "Impresionismo figurativo",
            "Cerámica artística",
            "Arte en Concepción",
          ],
  };

  if (imageObject) artistNode.image = imageObject;
  if (sameAs.length > 0) artistNode.sameAs = sameAs;
  if (email) artistNode.email = email;
  if (telephone) artistNode.telephone = telephone;
  if (description) artistNode.description = description;
  if (postalAddress) artistNode.address = postalAddress;

  const studioNode: Record<string, unknown> = {
    "@type": ["LocalBusiness", "ArtGallery"],
    "@id": studioId,
    name: `Taller de Arte ${name}`,
    url: baseUrl,
    founder: { "@id": artistId },
  };

  if (imageObject) studioNode.image = imageObject;
  if (description) studioNode.description = description;
  if (email) studioNode.email = email;
  if (telephone) studioNode.telephone = telephone;
  if (postalAddress) studioNode.address = postalAddress;
  if (areaServed) studioNode.areaServed = areaServed;
  if (sameAs.length > 0) studioNode.sameAs = sameAs;

  const websiteNode: Record<string, unknown> = {
    "@type": "WebSite",
    "@id": websiteId,
    url: baseUrl,
    name: `${name} — Pintura y Arte`,
    inLanguage: "es-CL",
    publisher: { "@id": artistId },
  };

  const schema = {
    "@context": "https://schema.org",
    "@graph": [artistNode, studioNode, websiteNode],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// app/page.tsx  (Next.js App Router)
import type { Metadata } from "next";
import ArtistHero from "./components/ArtistHero";
import AboutArtist from "./components/AboutArtist";
import MonthlyArtOfferCard from "./components/MonthlyArtOfferCard";
import Footer from "./components/Footer";
import ProductJsonLd from "./components/seo/ProductJsonLd";
import { getManagedImageUrls } from "@/lib/managed-image-store";
import { getAbsoluteSiteImageUrl } from "@/lib/cloudinary";
import {
  TITLE,
  INFO,
  CURRENCY,
  PRICE_LIST,
  PRICE_SALE,
} from "@/lib/monthly-offer";
import { INSTAGRAM_URL, SITE_URL } from "@/lib/site";

const BASE_URL = SITE_URL;

/** Solo canonical: el título/descripción SEO vienen del layout (sin cambiar la UI). */
export const metadata: Metadata = {
  alternates: {
    canonical: BASE_URL,
  },
};

export default async function Home() {
  const imageUrls = await getManagedImageUrls([
    "home.hero.avatar",
    "home.hero.banner",
    "home.offer.image",
  ]);

  const offerImage =
    imageUrls["home.offer.image"]?.trim() ||
    getAbsoluteSiteImageUrl("elefante", BASE_URL);
  const offerPrice =
    typeof PRICE_SALE === "number" && PRICE_SALE < PRICE_LIST
      ? PRICE_SALE
      : PRICE_LIST;

  return (
    <div className="flex min-h-screen flex-col bg-[var(--background)]">
      <ProductJsonLd
        name={`${TITLE} — Pintura al óleo original de Marcela Pedrosa`}
        description={`${INFO}. Pintura original al óleo sobre tela de Marcela Pedrosa en Concepción, Chile.`}
        imageUrl={offerImage}
        price={offerPrice}
        priceCurrency={CURRENCY}
        url={`${BASE_URL}/#ofertames`}
        artworkUrl={`${BASE_URL}/pinturas/elefante`}
        artMedium="Óleo sobre tela"
        availability="https://schema.org/InStock"
        returnPolicyDays={10}
        returnPolicyUrl={`${BASE_URL}/devoluciones`}
      />

      {/* Hero Section - Full bleed, sin padding superior para impacto visual */}
      <section id="inicio" className="scroll-mt-0">
        <ArtistHero
          avatarUrl={imageUrls["home.hero.avatar"]}
          bannerUrl={imageUrls["home.hero.banner"]}
          instagramUrl={INSTAGRAM_URL}
        />
      </section>

      {/* Main Content Area */}
      <main className="flex-1">
        <section className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
          <AboutArtist />
        </section>

        {/* Oferta del Mes - Sección destacada con espaciado generoso */}
        <section id="ofertames" className="scroll-mt-24 pb-16 sm:pb-20 lg:pb-24">
          <MonthlyArtOfferCard imageUrl={imageUrls["home.offer.image"]} />
        </section>
      </main>

      {/* Footer con separación visual clara */}
      <Footer
        email="contacto@marcelapedrosa.com"
        instagramUrl={INSTAGRAM_URL}
      />
    </div>
  );
}

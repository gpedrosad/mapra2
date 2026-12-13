import type { Metadata } from "next";
import Link from "next/link";
import { ArtGallery } from "../components/ArtCard";
import type { Artwork } from "../components/ArtCard";
import Footer from "../components/Footer";
import ItemListJsonLd from "../components/seo/ItemListJsonLd";
import { listGresArtworks } from "@/lib/managed-image-store";
import { pageMetadata } from "@/lib/metadata";
import { SITE_URL } from "@/lib/site";

const BASE_URL = SITE_URL;

export const metadata: Metadata = pageMetadata({
  title: "Cerámica Gres | Marcela Pedrosa — Arte en Concepción",
  description:
    "Piezas en cerámica gres de alta temperatura creadas por Marcela Pedrosa en Concepción, Chile. Explora los objetos escultóricos y consulta disponibilidad.",
  path: "/esculturas",
  ogImageKey: "bosque",
  imageAlt: "Cerámica gres de Marcela Pedrosa en Concepción",
});

export default async function EsculturasPage() {
  const items: Artwork[] = await listGresArtworks();

  return (
    <main className="min-h-screen bg-[var(--background)]">
      {items.length > 0 && (
        <ItemListJsonLd
          listName="Cerámica gres de Marcela Pedrosa en Concepción"
          listUrl={`${BASE_URL}/esculturas`}
          artform="Cerámica"
          items={items.map((item) => ({
            name: item.title?.trim() || `Pieza en gres ${item.id}`,
            imageUrl: item.imageUrl,
            url: `${BASE_URL}/esculturas`,
            description: item.info,
            artMedium: "Cerámica gres",
          }))}
        />
      )}
      <section className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
        <header className="mb-8 sm:mb-10">
          <h1 className="text-3xl font-semibold tracking-tight text-[#0F3B2E] sm:text-4xl">
            Cerámica gres artística en Concepción
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-700 sm:text-base">
            Piezas en gres de alta temperatura. Toca o haz clic en una imagen para
            verla en grande; debajo encontrarás la descripción de cada pieza.
          </p>
          <p className="mt-3 text-sm text-zinc-600">
            <Link
              href="/ceramica-artistica-concepcion"
              className="underline-offset-4 hover:underline text-[#0F3B2E]"
            >
              Cerámica artística en Concepción
            </Link>
            {" · "}
            <Link
              href="/pinturas"
              className="underline-offset-4 hover:underline text-[#0F3B2E]"
            >
              Pinturas al óleo
            </Link>
            {" · "}
            <Link
              href="/tiempos-de-entrega"
              className="underline-offset-4 hover:underline text-[#0F3B2E]"
            >
              Tiempos de entrega
            </Link>
            {" · "}
            <Link
              href="/contacto"
              className="underline-offset-4 hover:underline text-[#0F3B2E]"
            >
              Consultar disponibilidad
            </Link>
          </p>
        </header>

        {items.length > 0 ? (
          <ArtGallery items={items} />
        ) : (
          <p className="max-w-2xl text-sm leading-relaxed text-zinc-600">
            Actualmente no hay piezas de cerámica gres publicadas en esta galería.
            Puedes consultar disponibilidad directamente en{" "}
            <Link
              href="/contacto"
              className="underline underline-offset-4 text-[#0F3B2E]"
            >
              contacto
            </Link>{" "}
            o revisar la guía de{" "}
            <Link
              href="/ceramica-artistica-concepcion"
              className="underline underline-offset-4 text-[#0F3B2E]"
            >
              cerámica artística en Concepción
            </Link>
            .
          </p>
        )}
      </section>

      <Footer email="contacto@marcelapedrosa.com" />
    </main>
  );
}

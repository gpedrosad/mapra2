import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "../components/ContactForm";
import Footer from "../components/Footer";
import { pageMetadata } from "@/lib/metadata";
import { CONTACT_EMAIL, CONTACT_PHONE } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contacto | Marcela Pedrosa — Pintura y Arte en Concepción",
  description:
    "Contacta a Marcela Pedrosa en Concepción por WhatsApp o correo para consultar pinturas originales al óleo, cerámica gres, encargos o visitas al taller.",
  path: "/contacto",
  ogImageKey: "bosque",
  imageAlt: "Contacto de Marcela Pedrosa, pintora en Concepción",
});

export default function ContactoPage() {
  return (
    <main className="min-h-screen bg-cream">
      <section className="mx-auto max-w-xl px-4 sm:px-6 py-14 sm:py-20">
        <p className="text-[11px] uppercase tracking-[0.2em] text-ink-subtle mb-3 text-center sm:text-left">
          Escribime
        </p>
        <ContactForm heading="Contacto — Taller de Arte en Concepción" />

        <div className="mt-8 rounded-2xl border border-line bg-surface/60 p-6 text-sm text-ink-body space-y-3">
          <h2 className="font-display text-lg font-medium text-ink">
            Taller y consultas directas
          </h2>
          <p>
            <strong>Ubicación:</strong> Concepción, Región del Biobío, Chile (visitas y retiros previa coordinación).
          </p>
          <p>
            <strong>Correo:</strong>{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-brand underline underline-offset-4"
            >
              {CONTACT_EMAIL}
            </a>
            {" · "}
            <strong>WhatsApp:</strong> {CONTACT_PHONE}
          </p>
          <p>
            <strong>Envíos:</strong> Despachos en la Región del Biobío y a todo Chile.
          </p>
          <p className="pt-1">
            <Link href="/pinturas" className="text-brand underline underline-offset-4">
              Ver pinturas
            </Link>
            {" · "}
            <Link href="/encargos-pintura" className="text-brand underline underline-offset-4">
              Encargos de pintura
            </Link>
            {" · "}
            <Link href="/tiempos-de-entrega" className="text-brand underline underline-offset-4">
              Tiempos de entrega
            </Link>
            {" · "}
            <Link href="/devoluciones" className="text-brand underline underline-offset-4">
              Política de devolución
            </Link>
          </p>
        </div>
      </section>
      <Footer email="contacto@marcelapedrosa.com" />
    </main>
  );
}

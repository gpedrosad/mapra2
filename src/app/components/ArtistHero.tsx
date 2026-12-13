"use client";

// src/app/components/ArtistHero.tsx
import Image from "next/image";
import Link from "next/link";
import WhatsAppButton from "./WhatsAppButton";
import { useLanguage } from "./LanguageContext";
import { FaInstagram } from "react-icons/fa";
import { FiGlobe } from "react-icons/fi";
import { getSiteImageUrl } from "@/lib/cloudinary";

export type ArtistHeroProps = {
  name?: string;
  title?: string;
  location?: string;
  bio?: string;
  avatarUrl?: string;
  bannerUrl?: string;
  phone?: string;
  instagramUrl?: string;
  websiteUrl?: string;
  /** Puede ser texto literal o keys i18n (p.ej. "ah_theme_1") */
  themes?: string[];
  className?: string;
};

// ✅ Foto de perfil de Marcela Pedrosa
const fallbackAvatar = getSiteImageUrl("MarcelaPedrosa");

// ✅ Fondo por defecto usando Cloudinary (bosque)
const fallbackBanner = getSiteImageUrl("bosque");

const THEME_KEYS = ["ah_theme_1", "ah_theme_2", "ah_theme_3"];

const FALLBACK_THEME: Record<string, string> = {
  ah_theme_1: "Fachadas",
  ah_theme_2: "Bosques",
  ah_theme_3: "Figurativo",
};

type I18nParams = Record<string, string | number>;

const CATEGORIES = [
  { href: "/pinturas", label: "Pintura" },
  { href: "/esculturas", label: "Cerámica" },
  { href: "/encargos-pintura", label: "Encargos" },
] as const;

export default function ArtistHero({
  name = "Marcela Pedrosa",
  title,
  location,
  bio,
  avatarUrl,
  bannerUrl,
  phone = "+56 9 5618 9912",
  instagramUrl,
  websiteUrl,
  themes,
  className = "",
}: ArtistHeroProps) {
  const { t } = useLanguage();

  // "" desde managed images no activa defaults de props; forzar fallback
  const resolvedAvatar = avatarUrl?.trim() || fallbackAvatar;
  const resolvedBanner = bannerUrl?.trim() || fallbackBanner;

  const tr = (key: string, params?: I18nParams, fallback?: string) => {
    const res = t?.(key, params);
    if (typeof res === "string" && res && res !== key) return res;
    return fallback ?? key;
  };

  const translateList = (
    list: string[] | undefined,
    map: Record<string, string>,
    defaultKeys: string[]
  ) => {
    const src = list && list.length ? list : defaultKeys;
    return src.map((item) => {
      if (/^ah_theme_\d+$/i.test(item)) {
        const translated = t?.(item);
        if (translated && translated !== item) return translated;
        return map[item] ?? item;
      }
      const maybe = t?.(item);
      return maybe && maybe !== item ? maybe : item;
    });
  };

  const i18nTitle =
    title ?? tr("ah_title", undefined, "Artista visual — Impresionismo figurativo");
  const i18nLocation = location ?? tr("ah_location", undefined, "Concepción, Chile");
  const i18nBioLead =
    bio ??
    tr(
      "ah_bio_lead",
      undefined,
      "Cada una de mis pinturas nace del deseo de crear una conexión emocional genuina."
    );

  const i18nThemes = translateList(themes, FALLBACK_THEME, THEME_KEYS);

  return (
    <section className={["relative w-full overflow-hidden", className].join(" ")}>
      {/* Banner a sangre completa — plano dominante */}
      <div className="relative w-full h-[52vh] min-h-[320px] max-h-[640px] sm:h-[58vh] lg:h-[62vh] overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={resolvedBanner}
            alt={tr(
              "ah_alt_banner",
              { name },
              `Pintura al óleo de un bosque con troncos y luz, de ${name}`
            )}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-[var(--background)]" />
      </div>

      {/* Contenido */}
      <div className="relative mx-auto max-w-6xl px-6 lg:px-10 pb-10 lg:pb-14 -mt-14 md:-mt-20 lg:-mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-9">
            <div className="flex justify-center lg:justify-start">
              <div className="relative h-40 w-40 sm:h-48 sm:w-48 lg:h-56 lg:w-56 rounded-2xl overflow-hidden ring-1 ring-[var(--line)] shadow-[0_12px_40px_rgba(26,23,20,0.12)] z-10 bg-cream">
                <Image
                  src={resolvedAvatar}
                  alt={tr("ah_alt_avatar", { name }, `Retrato de ${name}`)}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 192px, 224px"
                />
              </div>
            </div>

            <div className="mt-6 lg:mt-8">
              <h1 className="font-display text-balance text-4xl sm:text-5xl lg:text-[3.5rem] font-medium tracking-tight text-ink text-center lg:text-left leading-[1.1]">
                {name}
              </h1>

              <p className="mt-2 text-ink-muted text-sm sm:text-[0.95rem] tracking-wide text-center lg:text-left">
                {i18nTitle}
                <span className="mx-2 text-ink-faint" aria-hidden>
                  ·
                </span>
                {i18nLocation}
              </p>

              <p className="mt-6 text-pretty text-lg sm:text-xl text-ink-body leading-[1.65] max-w-2xl lg:max-w-3xl mx-auto lg:mx-0 text-center lg:text-left">
                {i18nBioLead}
              </p>

              <a
                href="#sobre"
                className="mt-3 inline-flex justify-center lg:justify-start w-full lg:w-auto text-sm font-medium text-ink-body hover:text-ink underline-offset-[5px] hover:underline transition-colors"
              >
                {tr("ah_about_title", undefined, "Sobre la artista")} →
              </a>

              <p className="mt-7 text-sm text-ink-muted text-center lg:text-left leading-relaxed">
                {[i18nThemes.slice(0, 2).join(" · "), i18nLocation]
                  .filter(Boolean)
                  .join("  ·  ")}
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <WhatsAppButton
                  phone={phone}
                  text={tr(
                    "ah_cta_whatsapp_text",
                    { name },
                    `Hola, me gustaría hablar con ${name}.`
                  )}
                  label={tr("ah_cta_whatsapp", undefined, "Escribir por WhatsApp")}
                  size="lg"
                />

                {instagramUrl && (
                  <a
                    href={instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm border border-line-strong text-ink hover:bg-ink hover:text-cream hover:border-ink transition-colors"
                    aria-label={tr(
                      "ah_cta_instagram_aria",
                      { name },
                      `Abrir Instagram de ${name}`
                    )}
                    title={tr("ah_cta_instagram_title", undefined, "Abrir Instagram")}
                  >
                    <FaInstagram className="opacity-90" />
                    {tr("ah_cta_instagram", undefined, "Instagram")}
                  </a>
                )}

                {websiteUrl && (
                  <a
                    href={websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm border border-line-strong text-ink hover:bg-ink hover:text-cream hover:border-ink transition-colors"
                    aria-label={tr("ah_cta_site_aria", { name }, `Abrir sitio web de ${name}`)}
                    title={tr("ah_cta_site_title", undefined, "Abrir sitio web")}
                  >
                    <FiGlobe className="opacity-90" />
                    {tr("ah_cta_site", undefined, "Sitio web")}
                  </a>
                )}
              </div>

              <nav
                aria-label="Categorías"
                className="mt-8 lg:mt-9"
              >
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
                  {CATEGORIES.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="inline-flex items-center justify-center rounded-xl border border-line-strong bg-surface/70 px-5 py-2.5 sm:px-6 sm:py-3 font-display text-sm sm:text-base text-ink-body transition-colors hover:border-brand/40 hover:bg-surface-elevated hover:text-ink"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

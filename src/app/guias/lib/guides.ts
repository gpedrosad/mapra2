import type { Metadata } from "next";
import { getOgImageUrl } from "@/lib/cloudinary";
import { ARTIST_NAME, SITE_URL } from "@/lib/site";
import { cuidarColgarOleo } from "./content/cuidar-colgar-oleo";
import { elegirCuadroComedor } from "./content/elegir-cuadro-comedor";
import { elegirCuadroLiving } from "./content/elegir-cuadro-living";
import { encargarPintura } from "./content/encargar-pintura";
import { impresionismoFigurativo } from "./content/impresionismo-figurativo";
import { oleoVsAcrilico } from "./content/oleo-vs-acrilico";
import { precioCuadroChile } from "./content/precio-cuadro-chile";
import type { Guide } from "./types";

export const GUIDE_DATE = "2026-10-17";
export const GUIDE_MODIFIED = "2026-10-23";

export const GUIDES: Guide[] = [
  {
    slug: "elegir-cuadro-para-el-living",
    title: "Cómo elegir un cuadro para el living",
    description:
      "Tamaño, color y luz para elegir un cuadro de living. Cómo medir el muro, la altura y el sol del norte en una casa en Chile.",
    imageKey: "bosque",
    imageAlt: "Pintura de paisaje al óleo de Marcela Pedrosa",
    ctaTitle: "¿Quieres ver si una obra calza con tu living?",
    ctaBody:
      "Escríbenos las medidas del muro y la orientación de la luz. Te respondemos por la obra disponible o por un formato a conversar.",
    whatsappText:
      "Hola Marcela, quiero elegir un cuadro para el living. Te mando las medidas del muro y cómo le da la luz.",
    consultaIntro:
      "Si ya mediste el muro y viste una tela de este taller, nombra la ficha. El valor no está en la guía.",
    modified: "2026-10-30",
    blocks: elegirCuadroLiving,
  },
  {
    slug: "elegir-cuadro-para-el-comedor",
    title: "Cómo elegir un cuadro para el comedor | Bodegón al óleo",
    h1: "Cuadro para el comedor | bodegón al óleo",
    description:
      "Bodegón de calabazas, ciudad de colores y el par de día y noche. Mide el paño sentado y consulta el valor: no está en la ficha.",
    metaDescription:
      "Mide el ancho libre y la altura desde la silla, revisa la lámpara y la luz, y compara un bodegón, una ciudad y casas al óleo. El valor se consulta.",
    imageKey: "c5",
    imageAlt: "Bodegón al óleo de calabazas y zapallos, de Marcela Pedrosa",
    ctaTitle: "¿El muro es el del comedor?",
    ctaBody:
      "Escribe el ancho libre, si hay aparador y qué ficha viste: el bodegón, la ciudad o las casas de día y de noche. El valor se responde en la consulta.",
    whatsappText:
      "Hola Marcela, quiero elegir un cuadro para el comedor. Te mando el ancho del muro y la obra que vi en el sitio.",
    consultaIntro:
      "Esta guía mide el paño. Si ya viste una tela, nómbrala: bodegón, ciudad o casas de día y de noche.",
    published: "2026-10-24",
    modified: "2026-11-08",
    blocks: elegirCuadroComedor,
  },
  {
    slug: "oleo-vs-acrilico",
    title: "Óleo o acrílico: diferencias, duración y cómo distinguirlos",
    h1: "Óleo vs acrílico para comprar arte",
    description:
      "Diferencias entre óleo y acrílico al comprar arte original: secado, superficie, duración y qué mirar en la tela.",
    metaDescription:
      "El óleo une el pigmento con aceite secante y seca lento; el acrílico, con resina al agua y seca rápido. Qué dura más y cómo saber cuál tiene un cuadro.",
    imageKey: "mujer",
    imageAlt: "Pintura al óleo de Marcela Pedrosa",
    ctaTitle: "¿Buscas un óleo para tu casa?",
    ctaBody:
      "Cuéntanos el lugar y el tamaño aproximado. Desde el taller en Concepción vemos si hay una obra en óleo que conversa con ese muro.",
    whatsappText:
      "Hola Marcela, estoy comparando óleo y acrílico. Me interesa ver obras al óleo y te cuento el espacio.",
    consultaIntro:
      "Las pinturas publicadas de Marcela son óleo sobre tela. El acrílico no está en la galería.",
    modified: "2026-12-14",
    blocks: oleoVsAcrilico,
  },
  {
    slug: "cuidar-y-colgar-pintura-al-oleo",
    title: "Cómo colgar un cuadro al óleo y cuidarlo en casa",
    h1: "Cómo colgar y cuidar una pintura al óleo",
    description:
      "Cómo colgar un cuadro y cómo cuidar una pintura al óleo en casa: humedad, sol, herrajes y limpieza en seco. Para casas y departamentos en Chile.",
    metaDescription:
      "Cómo colgar un cuadro al óleo: dos puntos, tarugo y muro seco. Cuidado: sin sol del norte, polvo en seco. Consulta el lugar por WhatsApp o correo.",
    imageKey: "bosque",
    imageAlt: "Pintura al óleo de paisaje de Marcela Pedrosa",
    ctaTitle: "¿Vas a colgar un óleo y quieres confirmar el lugar?",
    ctaBody:
      "Si la obra es de este taller, escribe antes de perforar el muro. Te orientamos con las medidas y el tipo de muro que tienes.",
    whatsappText:
      "Hola Marcela, quiero colgar una pintura al óleo. Te cuento el muro y las medidas para hacerlo con cuidado.",
    consultaIntro:
      "Si la obra es de este taller y quieres confirmar cómo colgarla, nómbrala en el mensaje.",
    modified: "2026-11-10",
    blocks: cuidarColgarOleo,
  },
  {
    slug: "que-es-el-impresionismo-figurativo",
    title: "Impresionismo figurativo: qué es y cómo reconocerlo",
    description:
      "Qué es el impresionismo figurativo y cómo reconocerlo: figura reconocible, pincelada suelta y luz del momento, con ejemplos al óleo de bosque y casas.",
    modified: "2026-12-21",
    imageKey: "bosque",
    imageAlt: "Paisaje al óleo en clave de impresionismo figurativo",
    ctaTitle: "¿Quieres ver este lenguaje en una tela?",
    ctaBody:
      "En el taller hay pintura al óleo de fachadas y bosques, hecha en Concepción. Escríbenos y te mostramos lo que está disponible.",
    whatsappText:
      "Hola Marcela, leí sobre el impresionismo figurativo y me gustaría conocer las obras disponibles.",
    consultaIntro:
      "Para ver el lenguaje en una tela de Marcela, nombra la ficha. El valor se acuerda en la consulta.",
    blocks: impresionismoFigurativo,
  },
  {
    slug: "como-encargar-una-pintura",
    title: "Cómo encargar una pintura a un artista: pasos y preguntas",
    h1: "Cómo encargar una pintura a un artista",
    description:
      "Cómo encargar una pintura: pasos, plazos generales del óleo y preguntas útiles antes de acordar motivo, tamaño y entrega.",
    metaDescription:
      "Qué definir antes de encargar una pintura: motivo, medidas, material, plazo, anticipo y derechos de imagen. Preguntas clave para acordarlo por escrito.",
    imageKey: "gente",
    imageAlt: "Pintura figurativa de Marcela Pedrosa",
    ctaTitle: "¿Quieres encargar una pintura?",
    ctaBody:
      "Manda el motivo, las medidas del muro y la fecha que tienes en mente. Desde Concepción vemos si el encargo es viable y en qué plazo general.",
    whatsappText:
      "Hola Marcela, me gustaría encargar una pintura. Te cuento el motivo, las medidas del muro y la fecha que manejo.",
    consultaIntro:
      "Un encargo parte por el motivo y la medida. Si ya hay una tela que calza, consulta esa ficha.",
    modified: "2026-11-08",
    blocks: encargarPintura,
  },
  {
    slug: "cuanto-cuesta-un-cuadro-original-en-chile",
    title: "Cuánto cuesta un cuadro pintado a mano en Chile: factores",
    h1: "Cuánto cuesta un cuadro original en Chile",
    description:
      "Factores que mueven el precio de un cuadro original en Chile: tamaño, técnica, circuito y encargo. El monto se consulta al taller.",
    metaDescription:
      "Qué define el valor de un cuadro pintado a mano: tamaño, soporte, tiempo, trayectoria, marco y despacho. Sin cifras: qué preguntar antes de comprar.",
    imageKey: "mujer",
    imageAlt: "Obra original al óleo de Marcela Pedrosa",
    ctaTitle: "¿Quieres el valor de una obra concreta?",
    ctaBody:
      "El monto se responde obra por obra. Escríbenos qué pieza te interesa, o las medidas si se trata de un encargo, y te indicamos el valor.",
    whatsappText:
      "Hola Marcela, quiero consultar el valor de un cuadro original. Te cuento si busco una obra disponible o un encargo, y las medidas.",
    consultaIntro:
      "Esta guía no publica montos. El valor de una obra de Marcela se pide por WhatsApp o por correo.",
    modified: "2026-12-21",
    blocks: precioCuadroChile,
  },
];

export function getGuide(slug: string) {
  return GUIDES.find((guide) => guide.slug === slug);
}

export function guideHeading(guide: Pick<Guide, "title" | "h1">) {
  return guide.h1 ?? guide.title;
}

export function guideMetadata(guide: Guide): Metadata {
  const url = `${SITE_URL}/guias/${guide.slug}`;
  const image = getOgImageUrl(guide.imageKey, SITE_URL);

  return {
    title: { absolute: guide.title },
    description: guide.metaDescription ?? guide.description,
    alternates: { canonical: url },
    authors: [{ name: "Marcela Pedrosa", url: `${SITE_URL}/marcela-pedrosa` }],
    openGraph: {
      title: guide.title,
      description: guide.metaDescription ?? guide.description,
      url,
      type: "article",
      locale: "es_CL",
      siteName: `${ARTIST_NAME} — Pintura y Arte`,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: guide.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: guide.title,
      description: guide.metaDescription ?? guide.description,
      images: [image],
    },
  };
}

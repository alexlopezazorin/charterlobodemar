import type { Metadata } from "next";

export const SITE_URL = "https://www.charterlobodemar.es";
export const BUSINESS_NAME = "Lobo de Mar Charter";
export const OG_IMAGE = "/home/hero-section/hero.png";

type PageMetadataOptions = {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  noIndex?: boolean;
  languages?: Record<string, string>;
  locale?: string;
};

/**
 * Metadata completa y coherente para cada ruta: canonical propio, Open Graph
 * y Twitter con la misma intención de búsqueda, sin duplicar la marca que
 * añade la plantilla del layout.
 */
export function pageMetadata({
  title,
  description,
  path,
  image = OG_IMAGE,
  imageAlt = "Velero Katmandú navegando por La Manga del Mar Menor",
  noIndex = false,
  languages,
  locale = "es_ES",
}: PageMetadataOptions): Metadata {
  const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url, ...(languages ? { languages } : {}) },
    robots: noIndex
      ? { index: false, follow: true }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    openGraph: {
      type: "website",
      locale,
      url,
      siteName: BUSINESS_NAME,
      title,
      description,
      images: [{ url: image, width: 1920, height: 1080, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: image, alt: imageAlt }],
    },
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${item.path}`,
    })),
  };
}

export const EXPERIENCES = [
  {
    name: "Atardecer Lobo de Mar Premium",
    duration: "3 horas",
    schedule: "19:00–22:00",
    lowSeasonPrice: 340,
    highSeasonPrice: 390,
    description:
      "Navegación, baño, puesta de sol y regreso disfrutando del skyline iluminado de La Manga.",
    url: `${SITE_URL}/atardecer-velero-la-manga`,
  },
  {
    name: "Escapada Katmandú",
    duration: "4 horas",
    schedule: "10:00–14:00",
    lowSeasonPrice: 300,
    highSeasonPrice: 350,
    description:
      "Salida privada de mañana para navegar, bañarse y disfrutar de paddle surf y snorkel.",
    url: `${SITE_URL}/precios-charter`,
  },
  {
    name: "Travesía Lobo de Mar",
    duration: "6 horas",
    schedule: "Horario a convenir",
    lowSeasonPrice: 390,
    highSeasonPrice: 440,
    description:
      "Un destino principal y un fondeo largo para navegar y bañarse sin prisas.",
    url: `${SITE_URL}/precios-charter`,
  },
  {
    name: "Gran Travesía Lobo de Mar",
    duration: "8 horas",
    schedule: "Horario a convenir",
    lowSeasonPrice: 480,
    highSeasonPrice: 530,
    description:
      "La ruta más completa, con más tiempo de navegación y fondeos.",
    url: `${SITE_URL}/precios-charter`,
  },
] as const;

export function experienceOffersJsonLd() {
  return EXPERIENCES.map((experience) => ({
    "@type": "Offer",
    name: `${experience.name} (${experience.duration})`,
    description: `${experience.description} Horario: ${experience.schedule}. Precio total de la salida privada: ${experience.lowSeasonPrice} € en temporada baja y ${experience.highSeasonPrice} € en temporada alta.`,
    url: experience.url,
    priceCurrency: "EUR",
    priceSpecification: {
      "@type": "PriceSpecification",
      priceCurrency: "EUR",
      minPrice: experience.lowSeasonPrice,
      maxPrice: experience.highSeasonPrice,
    },
    seller: { "@id": `${SITE_URL}/#business` },
  }));
}

export const EXPERIENCES_EN = [
  {
    name: "Atardecer Lobo de Mar Premium",
    duration: "3 hours",
    schedule: "7:00–10:00 pm",
    lowSeasonPrice: 340,
    highSeasonPrice: 390,
    description:
      "Sailing, a swim, sunset and the return journey enjoying the illuminated skyline of La Manga.",
    url: `${SITE_URL}/en/sunset-sailing-la-manga`,
  },
  {
    name: "Escapada Katmandú",
    duration: "4 hours",
    schedule: "10:00 am–2:00 pm",
    lowSeasonPrice: 300,
    highSeasonPrice: 350,
    description:
      "A private morning trip to sail, swim and enjoy paddle boarding and snorkelling.",
    url: `${SITE_URL}/en/charter-prices-la-manga`,
  },
  {
    name: "Travesía Lobo de Mar",
    duration: "6 hours",
    schedule: "Time to agree",
    lowSeasonPrice: 390,
    highSeasonPrice: 440,
    description:
      "One main destination and a long anchorage, to sail and swim without rushing.",
    url: `${SITE_URL}/en/charter-prices-la-manga`,
  },
  {
    name: "Gran Travesía Lobo de Mar",
    duration: "8 hours",
    schedule: "Time to agree",
    lowSeasonPrice: 480,
    highSeasonPrice: 530,
    description:
      "The most complete route, with more sailing time and more anchorages.",
    url: `${SITE_URL}/en/charter-prices-la-manga`,
  },
] as const;

export function experienceOffersJsonLdEn() {
  return EXPERIENCES_EN.map((experience) => ({
    "@type": "Offer",
    name: `${experience.name} (${experience.duration})`,
    description: `${experience.description} Time: ${experience.schedule}. Total price of the private trip: €${experience.lowSeasonPrice} in low season and €${experience.highSeasonPrice} in high season.`,
    url: experience.url,
    priceCurrency: "EUR",
    priceSpecification: {
      "@type": "PriceSpecification",
      priceCurrency: "EUR",
      minPrice: experience.lowSeasonPrice,
      maxPrice: experience.highSeasonPrice,
    },
    seller: { "@id": `${SITE_URL}/#business` },
  }));
}

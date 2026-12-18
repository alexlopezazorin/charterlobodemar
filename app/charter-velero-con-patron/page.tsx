import type { Metadata } from "next";
import CharterPageComponent from "@/components/charter-velero/charter-page";
import { SITE_URL } from "../layout";

const jsonLdCharterService = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Charter de Velero con Patrón en La Manga",
  "description": "Alquiler privado de velero con patrón profesional en La Manga del Mar Menor. Experiencias privadas de 3 a 8 horas para grupos de hasta 6 personas. Incluye snorkel, paddle surf, ducha de agua dulce.",
  "url": `${SITE_URL}/charter-velero-con-patron`,
  "provider": {
    "@type": "Organization",
    "name": "Charter Lobo de Mar",
    "url": SITE_URL,
    "telephone": "+34637715281",
    "email": "lobodemarcharter@gmail.com",
  },
  "areaServed": {
    "@type": "Place",
    "name": "La Manga del Mar Menor",
  },
  "serviceType": "Sailing Charter",
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Charter Paquetes",
    "itemListElement": [
      {
        "@type": "Offer",
        "name": "Atardecer Lobo de Mar Premium - 3 horas",
        "description": "Navegación, baño, puesta de sol y regreso disfrutando del skyline iluminado de La Manga. De 19:00 a 22:00.",
        "price": "340",
        "priceCurrency": "EUR",
      },
      {
        "@type": "Offer",
        "name": "Escapada Katmandú - 4 horas",
        "description": "Escapada privada de 10:00 a 14:00 con baño, paddle surf y snorkel.",
        "price": "300",
        "priceCurrency": "EUR",
      },
      {
        "@type": "Offer",
        "name": "Travesía Lobo de Mar - 6 horas",
        "description": "Un destino principal y un fondeo largo para baño y snorkel. Horario a convenir.",
        "price": "390",
        "priceCurrency": "EUR",
      },
      {
        "@type": "Offer",
        "name": "Gran Travesía Lobo de Mar - 8 horas",
        "description": "La ruta más completa, con más tiempo de navegación y fondeos. Horario a convenir.",
        "price": "480",
        "priceCurrency": "EUR",
      },
    ],
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "5",
    "reviewCount": "19",
  },
};

export const metadata: Metadata = {
  title: "Charter Velero con Patrón La Manga | Alquiler Privado desde 300€",
  description: "Charter privado de velero con patrón profesional en La Manga del Mar Menor. Experiencias privadas de 3 a 8 horas para grupos de hasta 6 personas. Snorkel, fondeo, puesta de sol. Desde 300€.",
  keywords: [
    "charter velero La Manga",
    "alquiler velero con patrón",
    "charter privado Mar Menor",
    "excursión en barco La Manga",
    "patrón profesional velero",
    "charter grupos La Manga",
  ],
  alternates: {
    canonical: `${SITE_URL}/charter-velero-con-patron`,
  },
  openGraph: {
    title: "Charter Velero con Patrón La Manga | Alquiler Privado",
    description: "Alquila un velero privado con patrón profesional en La Manga. Experiencias de 3 a 8 horas, snorkel y fondeo. Grupos hasta 6 personas.",
    url: `${SITE_URL}/charter-velero-con-patron`,
    type: "website",
    images: [
      {
        url: "/home/hero-section/hero.png",
        width: 1200,
        height: 630,
        alt: "Charter Velero Lobo de Mar - Navegación en La Manga",
      },
    ],
  },
};

export default function CharterVeleroPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdCharterService) }}
      />
      <CharterPageComponent />
    </>
  );
}

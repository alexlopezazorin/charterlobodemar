import PreciosPageComponent from "@/components/precios-charter/precios-page";
import {
  breadcrumbJsonLd,
  experienceOffersJsonLd,
  pageMetadata,
  SITE_URL,
} from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Precios de alquiler de velero en La Manga | Desde 300 €",
  description:
    "Precios de alquiler de barco y velero con patrón en La Manga del Mar Menor: excursiones privadas de 3, 4, 6 y 8 horas, temporada baja y alta, inclusiones y cancelación.",
  path: "/precios-charter",
  languages: {
    es: `${SITE_URL}/precios-charter`,
    en: `${SITE_URL}/en/charter-prices-la-manga`,
    "x-default": `${SITE_URL}/precios-charter`,
  },
});

const jsonLdService = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}/precios-charter#service`,
  name: "Experiencias privadas en velero en La Manga",
  description:
    "Precios por temporada de las salidas privadas en el velero Katmandú con patrón desde Puerto Tomás Maestre.",
  url: `${SITE_URL}/precios-charter`,
  provider: { "@id": `${SITE_URL}/#business` },
  areaServed: { "@type": "Place", name: "La Manga del Mar Menor, Murcia" },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Tarifas Lobo de Mar Charter",
    itemListElement: experienceOffersJsonLd(),
  },
};

const faqs = [
  {
    question: "¿Qué incluye el precio de la salida?",
    answer:
      "El precio incluye el alquiler de la embarcación, patrón profesional, seguro de pasajeros, paddle surf y colchoneta, material de snorkel y de seguridad, combustible hasta 2 horas de navegación y limpieza final.",
  },
  {
    question: "¿Cuál es la política de cancelación?",
    answer:
      "Se devuelve el 100 % de la señal si se cancela antes de 5 días de la salida, el 50 % si se cancela entre 4 y 2 días antes, y el 0 % si se cancela el día de antes o el mismo día de la salida.",
  },
  {
    question: "¿Puedo llevar comida y bebida?",
    answer: "Sí, puedes llevar tu propia comida y bebida a bordo.",
  },
];

const jsonLdFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export default function PreciosPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdService) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd([{ name: "Inicio", path: "/" }, { name: "Precios del charter en La Manga", path: "/precios-charter" }])) }} />
      <PreciosPageComponent />
    </>
  );
}

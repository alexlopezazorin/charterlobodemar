import CharterPageComponent from "@/components/charter-velero/charter-page";
import {
  breadcrumbJsonLd,
  experienceOffersJsonLd,
  pageMetadata,
  SITE_URL,
} from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Velero con patrón en La Manga | Charter privado desde 300 €",
  description:
    "Alquiler de barco y charter privado en el velero Katmandú con patrón en La Manga del Mar Menor, Murcia. Excursiones, escapadas y travesías de 3 a 8 horas desde Puerto Tomás Maestre.",
  path: "/charter-velero-con-patron",
  languages: {
    es: `${SITE_URL}/charter-velero-con-patron`,
    en: `${SITE_URL}/en/private-sailboat-charter-la-manga`,
    "x-default": `${SITE_URL}/charter-velero-con-patron`,
  },
});

const jsonLdService = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}/charter-velero-con-patron#service`,
  name: "Alquiler de velero con patrón en La Manga",
  serviceType: "Charter privado en velero con patrón",
  description:
    "Salidas privadas de 3 a 8 horas a bordo del Katmandú desde Puerto Tomás Maestre, con baño, paddle surf y snorkel.",
  url: `${SITE_URL}/charter-velero-con-patron`,
  provider: { "@id": `${SITE_URL}/#business` },
  areaServed: { "@type": "Place", name: "La Manga del Mar Menor, Murcia" },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Experiencias en velero en La Manga",
    itemListElement: experienceOffersJsonLd(),
  },
};

export default function CharterVeleroPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdService) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd([{ name: "Inicio", path: "/" }, { name: "Velero con patrón en La Manga", path: "/charter-velero-con-patron" }])) }} />
      <CharterPageComponent />
    </>
  );
}

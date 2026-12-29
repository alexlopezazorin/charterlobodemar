import CharterPageComponent from "@/components/charter-velero/charter-page";
import {
  breadcrumbJsonLd,
  experienceOffersJsonLdEn,
  pageMetadata,
  SITE_URL,
} from "@/lib/seo";

const PATH = "/en/sailboat-charter-skipper-la-manga";

export const metadata = pageMetadata({
  title: "Sailboat with skipper in La Manga | Private charter from €300",
  description:
    "Boat hire and private charter aboard the Katmandú sailboat with a skipper in La Manga del Mar Menor, Murcia. Trips, escapes and voyages of 3 to 8 hours from Puerto Tomás Maestre, with assistance in English.",
  path: PATH,
  locale: "en_US",
  imageAlt: "Katmandú sailing in La Manga del Mar Menor, Murcia",
  languages: {
    es: `${SITE_URL}/charter-velero-con-patron`,
    en: `${SITE_URL}${PATH}`,
    "x-default": `${SITE_URL}/charter-velero-con-patron`,
  },
});

const jsonLdService = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}${PATH}#service`,
  name: "Skippered sailboat charter in La Manga",
  serviceType: "Private skippered sailboat charter",
  description:
    "Private trips of 3 to 8 hours aboard Katmandú from Puerto Tomás Maestre, with swimming, paddle boarding and snorkelling.",
  url: `${SITE_URL}${PATH}`,
  inLanguage: "en",
  provider: { "@id": `${SITE_URL}/#business` },
  areaServed: { "@type": "Place", name: "La Manga del Mar Menor, Murcia" },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Sailing experiences in La Manga",
    itemListElement: experienceOffersJsonLdEn(),
  },
};

export default function SailboatCharterSkipperPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdService) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd([{ name: "Home", path: "/en" }, { name: "Sailboat with skipper in La Manga", path: PATH }])) }} />
      <CharterPageComponent lang="en" />
    </>
  );
}

import PreciosPageComponent from "@/components/precios-charter/precios-page";
import {
  breadcrumbJsonLd,
  experienceOffersJsonLdEn,
  pageMetadata,
  SITE_URL,
} from "@/lib/seo";

const PATH = "/en/charter-prices-la-manga";

export const metadata = pageMetadata({
  title: "Sailboat charter prices in La Manga | From €300",
  description:
    "Prices for boat and skippered sailboat hire in La Manga del Mar Menor: private trips of 3, 4, 6 and 8 hours, low and high season, what is included and cancellation policy.",
  path: PATH,
  locale: "en_US",
  imageAlt: "Katmandú sailing in La Manga del Mar Menor, Murcia",
  languages: {
    es: `${SITE_URL}/precios-charter`,
    en: `${SITE_URL}${PATH}`,
    "x-default": `${SITE_URL}/precios-charter`,
  },
});

const jsonLdService = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}${PATH}#service`,
  name: "Private sailing experiences in La Manga",
  description:
    "Seasonal prices for private trips aboard the Katmandú sailboat with a skipper from Puerto Tomás Maestre.",
  url: `${SITE_URL}${PATH}`,
  inLanguage: "en",
  provider: { "@id": `${SITE_URL}/#business` },
  areaServed: { "@type": "Place", name: "La Manga del Mar Menor, Murcia" },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Lobo de Mar Charter rates",
    itemListElement: experienceOffersJsonLdEn(),
  },
};

const faqs = [
  {
    question: "What does the price of the trip include?",
    answer:
      "The price includes the boat hire, a professional skipper, passenger insurance, paddle board and floating mat, snorkelling and safety equipment, fuel for up to 2 hours of sailing and final cleaning.",
  },
  {
    question: "What is the cancellation policy?",
    answer:
      "100% of the deposit is refunded if you cancel more than 5 days before the trip, 50% if you cancel between 4 and 2 days before, and 0% if you cancel the day before or on the day of the trip.",
  },
  {
    question: "Can I bring food and drink?",
    answer: "Yes, you are welcome to bring your own food and drink on board.",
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

export default function CharterPricesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdService) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd([{ name: "Home", path: "/en" }, { name: "Charter prices in La Manga", path: PATH }])) }} />
      <PreciosPageComponent lang="en" />
    </>
  );
}

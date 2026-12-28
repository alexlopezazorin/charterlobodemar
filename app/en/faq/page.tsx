import PreguntasFrecuentes, { faqsEn } from "@/components/preguntas-frecuentes/preguntas-frecuentes";
import { breadcrumbJsonLd, pageMetadata, SITE_URL } from "@/lib/seo";

const PATH = "/en/faq";

export const metadata = pageMetadata({
  title: "Frequently asked questions about sailing charters in La Manga",
  description:
    "What skippered sailboat hire includes, licences, departures from Puerto Tomás Maestre, celebrations, swimming, routes and safety for children.",
  path: PATH,
  locale: "en_US",
  imageAlt: "Katmandú sailing in La Manga del Mar Menor, Murcia",
  languages: {
    es: `${SITE_URL}/preguntas-frecuentes`,
    en: `${SITE_URL}${PATH}`,
    "x-default": `${SITE_URL}/preguntas-frecuentes`,
  },
});

const jsonLdFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqsEn.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export default function FaqPageEn() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/en" },
              { name: "Frequently asked questions", path: PATH },
            ]),
          ),
        }}
      />
      <PreguntasFrecuentes lang="en" />
    </>
  );
}

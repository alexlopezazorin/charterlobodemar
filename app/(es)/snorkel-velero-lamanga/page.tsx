import SnorkelPageComponent from "@/components/snorkel-velero/snorkel-page";
import { breadcrumbJsonLd, pageMetadata, SITE_URL } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Snorkel y paddle surf en velero en La Manga",
  description:
    "Excursión en velero con snorkel, baño, paddle surf y colchoneta en La Manga del Mar Menor. Material incluido y patrón a bordo, con salida desde Puerto Tomás Maestre.",
  path: "/snorkel-velero-lamanga",
});

const jsonLdWebPage = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${SITE_URL}/snorkel-velero-lamanga#webpage`,
  name: "Snorkel en velero en La Manga",
  url: `${SITE_URL}/snorkel-velero-lamanga`,
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@type": "Thing", name: "Snorkel en La Manga del Mar Menor" },
};

export default function SnorkelPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebPage) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd([{ name: "Inicio", path: "/" }, { name: "Snorkel en velero en La Manga", path: "/snorkel-velero-lamanga" }])) }} />
      <SnorkelPageComponent />
    </>
  );
}

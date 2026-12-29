import FondearPageComponent from "@/components/fondear-lamanga/fondear-page";
import { breadcrumbJsonLd, pageMetadata, SITE_URL } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Fondear en La Manga del Mar Menor | Guía y fondeos",
  description:
    "Guía práctica para fondear en La Manga del Mar Menor: elección del fondeo, seguridad, respeto a la posidonia y paradas para bañarse desde un velero con patrón.",
  path: "/fondear-lamanga",
});

const jsonLdWebPage = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${SITE_URL}/fondear-lamanga#webpage`,
  name: "Fondear en La Manga del Mar Menor",
  url: `${SITE_URL}/fondear-lamanga`,
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@type": "Thing", name: "Fondeo en La Manga del Mar Menor" },
};

export default function FondearPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebPage) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd([{ name: "Inicio", path: "/" }, { name: "Fondear en La Manga", path: "/fondear-lamanga" }])) }} />
      <FondearPageComponent />
    </>
  );
}

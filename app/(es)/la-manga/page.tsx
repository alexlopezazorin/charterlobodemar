import LaMangaPage from "@/components/la-manga/la-manga-page";
import { breadcrumbJsonLd, pageMetadata, SITE_URL } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Qué ver en La Manga del Mar Menor desde un velero",
  description:
    "Ruta en velero por La Manga del Mar Menor y el Mediterráneo: Calblanque, Cabo de Palos, Isla Grosa, Isla Perdiguera y fondeos para bañarse y hacer snorkel.",
  path: "/la-manga",
});

const jsonLdWebPage = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${SITE_URL}/la-manga#webpage`,
  name: "Qué ver en La Manga del Mar Menor desde un velero",
  url: `${SITE_URL}/la-manga`,
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@type": "Place", name: "La Manga del Mar Menor" },
};

export default function LaManga() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebPage) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd([{ name: "Inicio", path: "/" }, { name: "La Manga del Mar Menor", path: "/la-manga" }])) }} />
      <LaMangaPage />
    </>
  );
}

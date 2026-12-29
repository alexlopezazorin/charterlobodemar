import HomePage from "@/components/home/home";
import { pageMetadata, SITE_URL } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Alquiler de velero con patrón en La Manga | Lobo de Mar",
  description:
    "Charter privado en el velero Katmandú con patrón en La Manga del Mar Menor, Murcia. Excursiones y escapadas de 3 a 8 horas desde Puerto Tomás Maestre, con baño, paddle surf y snorkel, desde 300 €.",
  path: "/",
  languages: {
    es: `${SITE_URL}/`,
    en: `${SITE_URL}/en`,
    "x-default": `${SITE_URL}/`,
  },
});

export default function Home() {
  return <HomePage />;
}

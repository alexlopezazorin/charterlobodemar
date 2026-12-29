import HomePage from "@/components/home/home";
import { pageMetadata, SITE_URL } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Skippered sailboat charter in La Manga | Lobo de Mar",
  description:
    "Private charter aboard the Katmandú sailboat with a skipper in La Manga del Mar Menor, Murcia. Trips and escapes of 3 to 8 hours from Puerto Tomás Maestre, with swimming, paddle boarding and snorkelling, from €300.",
  path: "/en",
  locale: "en_US",
  imageAlt: "Katmandú sailing in La Manga del Mar Menor, Murcia",
  languages: {
    es: `${SITE_URL}/`,
    en: `${SITE_URL}/en`,
    "x-default": `${SITE_URL}/`,
  },
});

export default function HomeEn() {
  return <HomePage lang="en" />;
}

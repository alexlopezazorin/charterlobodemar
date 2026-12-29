import PoliticadePrivacidad from "@/components/legal/politica-de-privacidad";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Política de privacidad | Lobo de Mar Charter",
  description: "Información sobre el tratamiento de datos personales en la web de Lobo de Mar Charter.",
  path: "/legal/politica-de-privacidad",
  noIndex: true,
});

export default function Page() {
  return <PoliticadePrivacidad />;
}

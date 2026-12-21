import AvisoLegal from "@/components/legal/aviso-legal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Aviso legal | Lobo de Mar Charter",
  description: "Información legal y condiciones de uso de la web de Lobo de Mar Charter.",
  path: "/legal/aviso-legal",
  noIndex: true,
});

export default function Page() {
  return <AvisoLegal />;
}

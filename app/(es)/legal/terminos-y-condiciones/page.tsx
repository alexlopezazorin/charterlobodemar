import TerminosYCondiciones from "@/components/legal/terminos-y-condiciones";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Términos y condiciones | Lobo de Mar Charter",
  description: "Términos y condiciones del servicio de Lobo de Mar Charter.",
  path: "/legal/terminos-y-condiciones",
  noIndex: true,
});

export default function Page() {
  return <TerminosYCondiciones />;
}

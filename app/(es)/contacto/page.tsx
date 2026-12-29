import Contacto from "@/components/contacto/contacto";
import { breadcrumbJsonLd, pageMetadata, SITE_URL } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Reserva tu excursión en velero en La Manga | Contacto",
  description:
    "Consulta disponibilidad para tu excursión, escapada o travesía privada en velero con patrón en La Manga del Mar Menor. Contacta por WhatsApp, teléfono, email o formulario.",
  path: "/contacto",
  languages: {
    es: `${SITE_URL}/contacto`,
    en: `${SITE_URL}/en/contact`,
    "x-default": `${SITE_URL}/contacto`,
  },
});

const jsonLdContactPage = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": `${SITE_URL}/contacto#webpage`,
  name: "Contacto y reservas de Lobo de Mar Charter",
  url: `${SITE_URL}/contacto`,
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@id": `${SITE_URL}/#business` },
};

export default function ContactoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdContactPage) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd([{ name: "Inicio", path: "/" }, { name: "Contacto y reservas", path: "/contacto" }])) }} />
      <Contacto />
    </>
  );
}

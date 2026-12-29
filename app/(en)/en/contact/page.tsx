import Contacto from "@/components/contacto/contacto";
import { breadcrumbJsonLd, pageMetadata, SITE_URL } from "@/lib/seo";

const PATH = "/en/contact";

export const metadata = pageMetadata({
  title: "Book your sailing trip in La Manga | Contact",
  description:
    "Check availability for your private trip, escape or voyage aboard a skippered sailboat in La Manga del Mar Menor. Contact us on WhatsApp, by phone, email or with the form — we are happy to help in English.",
  path: PATH,
  locale: "en_US",
  imageAlt: "Katmandú sailing in La Manga del Mar Menor, Murcia",
  languages: {
    es: `${SITE_URL}/contacto`,
    en: `${SITE_URL}${PATH}`,
    "x-default": `${SITE_URL}/contacto`,
  },
});

const jsonLdContactPage = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": `${SITE_URL}${PATH}#webpage`,
  name: "Contact and bookings at Lobo de Mar Charter",
  url: `${SITE_URL}${PATH}`,
  inLanguage: "en",
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@id": `${SITE_URL}/#business` },
};

export default function ContactPageEn() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdContactPage) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd([{ name: "Home", path: "/en" }, { name: "Contact and bookings", path: PATH }])) }} />
      <Contacto lang="en" />
    </>
  );
}

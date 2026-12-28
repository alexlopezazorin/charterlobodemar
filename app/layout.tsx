import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/common/header";
import Footer from "@/components/common/footer";
import CookieBanner from "@/components/cookies";
import GoogleAnalytics from "@/components/analytics";
import WhatsAppButton from "@/components/common/whatsapp-button";
import LangSetter from "@/components/common/lang-setter";
import {
  BUSINESS_NAME,
  experienceOffersJsonLd,
  OG_IMAGE,
  SITE_URL,
} from "@/lib/seo";

const outfit = Outfit({ subsets: ["latin"], display: "swap" });

export { SITE_URL };

const DEFAULT_TITLE =
  "Alquiler de velero con patrón en La Manga | Lobo de Mar";
const DEFAULT_DESCRIPTION =
  "Charter privado en el velero Katmandú con patrón en La Manga del Mar Menor, Murcia. Excursiones y escapadas de 3 a 8 horas desde Puerto Tomás Maestre, con baño, paddle surf y snorkel, desde 300 €.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: "%s | Lobo de Mar Charter",
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: BUSINESS_NAME,
  authors: [{ name: BUSINESS_NAME, url: SITE_URL }],
  creator: BUSINESS_NAME,
  publisher: BUSINESS_NAME,
  category: "Charter náutico",
  verification: {
    google: "mmSHHPq-0NF1jAYXX4YYgRgVaprlZxW6u7_4eFxCqOE",
  },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: SITE_URL,
    siteName: BUSINESS_NAME,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: OG_IMAGE,
        width: 1920,
        height: 1080,
        alt: "Velero Katmandú navegando por La Manga del Mar Menor",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: OG_IMAGE,
        alt: "Velero Katmandú navegando por La Manga del Mar Menor",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
  },
};

const jsonLdGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: BUSINESS_NAME,
      alternateName: "Charter Lobo de Mar",
      inLanguage: "es-ES",
      publisher: { "@id": `${SITE_URL}/#business` },
    },
    {
      "@type": ["LocalBusiness", "TravelAgency"],
      "@id": `${SITE_URL}/#business`,
      name: BUSINESS_NAME,
      alternateName: "Charter Lobo de Mar",
      description:
        "Alquiler privado del velero Katmandú con patrón en La Manga del Mar Menor, con salidas desde Puerto Tomás Maestre para navegar, bañarse y disfrutar de paddle surf y snorkel.",
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/logo.png`,
      image: `${SITE_URL}${OG_IMAGE}`,
      telephone: "+34637715281",
      email: "lobodemarcharter@gmail.com",
      priceRange: "300 €–530 €",
      currenciesAccepted: "EUR",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Puerto Deportivo Tomás Maestre, km 13",
        addressLocality: "La Manga del Mar Menor",
        addressRegion: "Murcia",
        postalCode: "30380",
        addressCountry: "ES",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 37.6647,
        longitude: -0.7338,
      },
      hasMap: "https://maps.app.goo.gl/7nqsUgrXmdJUkgA27",
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "reservations",
        telephone: "+34637715281",
        email: "lobodemarcharter@gmail.com",
        availableLanguage: ["es", "en"],
        areaServed: "ES",
      },
      areaServed: [
        { "@type": "Place", name: "La Manga del Mar Menor" },
        { "@type": "Place", name: "Mar Menor" },
        { "@type": "Place", name: "Cabo de Palos" },
        { "@type": "Place", name: "Murcia" },
      ],
      sameAs: [
        "https://www.instagram.com/charterlobodemar/",
        "https://www.facebook.com/profile.php?id=61571894465835",
        "https://maps.app.goo.gl/7nqsUgrXmdJUkgA27",
      ],
      makesOffer: experienceOffersJsonLd(),
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <Script
          defer
          src="https://cloud.umami.is/script.js"
          data-website-id="c596e9ae-36c2-41e5-8ead-bd3b39fd1d7d"
          strategy="afterInteractive"
        />
      </head>
      <body className={outfit.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
        />
        <LangSetter />
        <Header />
        <main className="pt-[88px] md:pt-28">{children}</main>
        <Footer />
        <CookieBanner />
        <GoogleAnalytics />
        <WhatsAppButton />
      </body>
    </html>
  );
}

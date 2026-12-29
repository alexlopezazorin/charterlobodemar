import Image from "next/image";
import Link from "next/link";
import { whatsappSalidaUrlEn } from "@/lib/contact";
import {
  breadcrumbJsonLd,
  pageMetadata,
  SITE_URL,
} from "@/lib/seo";

const PATH = "/en/sunset-sailing-la-manga";

export const metadata = pageMetadata({
  title: "Sunset sailing in La Manga | Private trip 7:00–10:00 pm",
  description:
    "Private sunset sailing in La Manga del Mar Menor: sailing, a swim, sunset and the return journey with the skyline lit up. A 3-hour trip from Puerto Tomás Maestre, €340 in low season and €390 in high season.",
  path: PATH,
  locale: "en_US",
  image: "/home/info/barco.png",
  imageAlt: "Sunset from the Katmandú sailboat in La Manga del Mar Menor",
  languages: {
    es: `${SITE_URL}/atardecer-velero-la-manga`,
    en: `${SITE_URL}${PATH}`,
    "x-default": `${SITE_URL}/atardecer-velero-la-manga`,
  },
});

const faqs = [
  {
    question: "What time is the sunset sailing trip?",
    answer:
      "Atardecer Lobo de Mar Premium lasts 3 hours and has a fixed time of 7:00 to 10:00 pm.",
  },
  {
    question: "Where does the sailboat depart from?",
    answer:
      "The trip departs from Puerto Tomás Maestre, at km 13 of La Manga del Mar Menor.",
  },
  {
    question: "How much does sunset sailing in La Manga cost?",
    answer:
      "The total price is €340 in low season, from 1 September to 31 May, and €390 in high season, from 1 June to 31 August.",
  },
  {
    question: "What does the experience include?",
    answer:
      "It includes the Katmandú sailboat, a professional skipper, passenger insurance, paddle board and floating mat, snorkelling and safety equipment, fuel for up to 2 hours of sailing and final cleaning.",
  },
  {
    question: "Do I need to know how to sail or hold a licence?",
    answer:
      "No. The trip is private and includes a skipper, so you only have to enjoy the sailing, the swim and the sunset. You will be looked after in English.",
  },
];

const jsonLdService = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}${PATH}#service`,
  name: "Atardecer Lobo de Mar Premium",
  serviceType: "Private sunset sailing trip",
  description:
    "Sailing, a swim, sunset and the return journey enjoying the illuminated skyline of La Manga.",
  url: `${SITE_URL}${PATH}`,
  inLanguage: "en",
  provider: { "@id": `${SITE_URL}/#business` },
  areaServed: {
    "@type": "Place",
    name: "La Manga del Mar Menor, Murcia",
  },
  offers: [
    {
      "@type": "Offer",
      name: "Atardecer Lobo de Mar Premium in low season",
      description: "Private 3-hour trip, from 7:00 to 10:00 pm, from 1 September to 31 May.",
      price: 340,
      priceCurrency: "EUR",
      url: `${SITE_URL}${PATH}`,
      seller: { "@id": `${SITE_URL}/#business` },
    },
    {
      "@type": "Offer",
      name: "Atardecer Lobo de Mar Premium in high season",
      description: "Private 3-hour trip, from 7:00 to 10:00 pm, from 1 June to 31 August.",
      price: 390,
      priceCurrency: "EUR",
      url: `${SITE_URL}${PATH}`,
      seller: { "@id": `${SITE_URL}/#business` },
    },
  ],
};

const jsonLdFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export default function SunsetSailingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdService) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/en" },
              { name: "Sunset sailing in La Manga", path: PATH },
            ]),
          ),
        }}
      />

      <div className="bg-gradient-to-b from-azul-claro-fondo to-white">
        <section className="mx-auto max-w-6xl px-4 pb-14 pt-16 md:px-8">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-acento">
            Atardecer Lobo de Mar Premium
          </p>
          <h1 className="mb-5 max-w-4xl text-4xl font-bold leading-tight text-azul-oscuro md:text-6xl">
            Sunset sailing in La Manga
          </h1>
          <p className="max-w-3xl text-lg leading-relaxed text-gris-claro md:text-xl">
            Sailing, a swim, sunset and the return journey enjoying the
            illuminated skyline of La Manga. A private 3-hour trip aboard
            Katmandú, skipper included, departing from Puerto Tomás Maestre.
          </p>

          <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.35fr_1fr]">
            <div className="relative aspect-[9/7] overflow-hidden rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.16)]">
              <Image
                src="/home/info/barco.png"
                alt="Sunset from the Katmandú sailboat in La Manga del Mar Menor"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 680px"
                className="object-cover"
              />
            </div>

            <aside className="rounded-3xl bg-white p-7 shadow-[0_8px_30px_rgba(0,0,0,0.10)]">
              <h2 className="text-2xl font-bold text-azul-oscuro">Trip details</h2>
              <dl className="mt-5 space-y-4 text-gris-claro">
                <div>
                  <dt className="font-bold text-azul-oscuro">Time</dt>
                  <dd>7:00–10:00 pm · 3 hours</dd>
                </div>
                <div>
                  <dt className="font-bold text-azul-oscuro">Departure</dt>
                  <dd>Puerto Tomás Maestre, km 13 of La Manga del Mar Menor</dd>
                </div>
                <div>
                  <dt className="font-bold text-azul-oscuro">Total price</dt>
                  <dd>€340 in low season · €390 in high season</dd>
                </div>
                <div>
                  <dt className="font-bold text-azul-oscuro">Seasons</dt>
                  <dd>Low: 1 September–31 May. High: 1 June–31 August.</dd>
                </div>
              </dl>
              <a
                href={whatsappSalidaUrlEn("the Atardecer Lobo de Mar Premium sunset trip (3 hours)")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex w-full justify-center rounded-full bg-azul px-6 py-3 font-bold text-white transition-colors hover:bg-azul-oscuro"
              >
                Check availability
              </a>
              <p className="mt-4 text-center text-sm text-gris-claro">
                You can also see all the{" "}
                <Link href="/en/charter-prices-la-manga" className="font-bold text-azul underline underline-offset-4">
                  charter trips and prices
                </Link>
                .
              </p>
            </aside>
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-4 py-10 md:px-8">
          <h2 className="mb-5 text-3xl font-bold text-azul-oscuro">
            A private sunset, without sharing the sailboat
          </h2>
          <div className="space-y-4 leading-relaxed text-gris-claro">
            <p>
              Katmandú leaves Puerto Tomás Maestre to sail in the last light
              of the afternoon. During the trip there is time to swim and use
              the paddle board, the floating mat and the snorkelling gear
              included, before watching the sun go down over La Manga del
              Mar Menor.
            </p>
            <p>
              What makes this experience special is the return journey after
              dark, with the La Manga skyline lit up. Your skipper, with over
              10 years of experience, takes care of the sailing and looks
              after you in Spanish and English; you need no licence and no
              sailing experience.
            </p>
            <p>
              If you would rather sail in the morning or spend more time
              swimming and at anchor, take a look at the{" "}
              <Link href="/en/sailboat-charter-skipper-la-manga" className="font-bold text-azul underline underline-offset-4">
                skippered sailboat charter in La Manga
              </Link>{" "}
              and the 4, 6 and 8-hour trips.
            </p>
          </div>

          <h2 className="mb-5 mt-14 text-3xl font-bold text-azul-oscuro">What is included</h2>
          <ul className="grid gap-3 text-gris-claro sm:grid-cols-2">
            {[
              "Katmandú sailboat on a private trip",
              "Professional skipper",
              "Passenger insurance",
              "Paddle board and floating mat",
              "Snorkelling gear",
              "Safety equipment",
              "Fuel for up to 2 hours of sailing",
              "Final cleaning",
            ].map((item) => (
              <li key={item} className="rounded-2xl bg-white p-4 shadow-sm">
                ✓ {item}
              </li>
            ))}
          </ul>
          <p className="mt-5 leading-relaxed text-gris-claro">
            You can bring your own food and drink. The cancellation policy
            and the rest of the terms are summarised in the{" "}
            <Link href="/en/faq" className="font-bold text-azul underline underline-offset-4">
              frequently asked questions
            </Link>
            .
          </p>

          <h2 className="mb-6 mt-14 text-3xl font-bold text-azul-oscuro">
            Questions about sunset sailing
          </h2>
          <div className="space-y-6">
            {faqs.map((faq) => (
              <div key={faq.question} className="border-b border-azul-claro/40 pb-6">
                <h3 className="mb-2 text-lg font-bold text-azul-oscuro">{faq.question}</h3>
                <p className="leading-relaxed text-gris-claro">{faq.answer}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-3xl bg-azul-oscuro p-8 text-center text-white">
            <h2 className="mb-3 text-3xl font-bold">Would you like to watch the sunset from Katmandú?</h2>
            <p className="mx-auto mb-7 max-w-2xl text-white/80">
              Tell us the date you have in mind and we will confirm
              availability for the 7:00 to 10:00 pm trip.
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <a
                href={whatsappSalidaUrlEn("the Atardecer Lobo de Mar Premium sunset trip (3 hours)")}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white px-7 py-3 font-bold text-azul transition-colors hover:bg-azul-claro"
              >
                Ask on WhatsApp
              </a>
              <Link
                href="/en/contact"
                className="rounded-full border border-white/40 px-7 py-3 font-bold text-white transition-colors hover:bg-white/10"
              >
                Contact form
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

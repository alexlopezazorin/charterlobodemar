import Image from "next/image";
import Link from "next/link";
import { whatsappUrl } from "@/lib/contact";
import { breadcrumbJsonLd, pageMetadata, SITE_URL } from "@/lib/seo";

const PATH = "/en/private-sailboat-charter-la-manga";

export const metadata = pageMetadata({
  title: "Private sailboat charter in La Manga, Murcia | Skippered trips",
  description:
    "Private sailing charter aboard Katmandú in La Manga del Mar Menor, Murcia. Skippered boat trips from Puerto Tomás Maestre with swimming, paddle boarding and snorkelling, from €300.",
  path: PATH,
  imageAlt: "Katmandú sailing in La Manga del Mar Menor, Murcia",
  languages: {
    es: `${SITE_URL}/charter-velero-con-patron`,
    en: `${SITE_URL}${PATH}`,
    "x-default": `${SITE_URL}/charter-velero-con-patron`,
  },
});

const trips = [
  {
    name: "Sunset sailing in La Manga",
    detail: "3 hours, 7:00–10:00 pm",
    price: "€340 low season · €390 high season",
    text: "Sailing, a swim, sunset and the return journey with La Manga skyline lit up.",
  },
  {
    name: "Katmandú Escape",
    detail: "4 hours, 10:00 am–2:00 pm",
    price: "€300 low season · €350 high season",
    text: "A morning sailing trip with time for swimming, paddle boarding and snorkelling.",
  },
  {
    name: "Lobo de Mar Voyage",
    detail: "6 hours, time to agree",
    price: "€390 low season · €440 high season",
    text: "One main destination and a long anchorage, without rushing.",
  },
  {
    name: "Grand Lobo de Mar Voyage",
    detail: "8 hours, time to agree",
    price: "€480 low season · €530 high season",
    text: "The most complete route, with more sailing time and anchorages.",
  },
];

const faqs = [
  {
    question: "Where does the sailing trip depart from?",
    answer:
      "All trips depart from Puerto Tomás Maestre marina, at km 13 of La Manga del Mar Menor, Murcia.",
  },
  {
    question: "Do I need a boating licence?",
    answer:
      "No. This is a private sailboat charter with a professional skipper included, and assistance is available in Spanish and English.",
  },
  {
    question: "What is included in the price?",
    answer:
      "The price includes the Katmandú sailboat, professional skipper, passenger insurance, paddle board and floating mat, snorkelling and safety equipment, fuel for up to 2 hours of navigation and final cleaning.",
  },
];

const jsonLdService = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}${PATH}#service`,
  name: "Private sailboat charter in La Manga",
  serviceType: "Skippered private sailing charter",
  description:
    "Private sailing trips aboard Katmandú from Puerto Tomás Maestre in La Manga del Mar Menor, Murcia, with swimming, paddle boarding and snorkelling.",
  url: `${SITE_URL}${PATH}`,
  provider: { "@id": `${SITE_URL}/#business` },
  areaServed: { "@type": "Place", name: "La Manga del Mar Menor, Murcia" },
  availableLanguage: ["en", "es"],
};

const jsonLdFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  inLanguage: "en",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export default function EnglishCharterPage() {
  return (
    <div lang="en">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdService) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Private sailboat charter in La Manga", path: PATH },
            ]),
          ),
        }}
      />

      <div className="bg-gradient-to-b from-azul-claro-fondo to-white">
        <section className="mx-auto max-w-6xl px-4 pb-14 pt-16 md:px-8">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-acento">
            Lobo de Mar Charter · Murcia, Spain
          </p>
          <h1 className="mb-5 max-w-4xl text-4xl font-bold leading-tight text-azul-oscuro md:text-6xl">
            Private sailboat charter in La Manga
          </h1>
          <p className="max-w-3xl text-lg leading-relaxed text-gris-claro md:text-xl">
            Sail aboard the private yacht Katmandú with a professional skipper
            from Puerto Tomás Maestre, La Manga del Mar Menor. Enjoy a relaxed
            boat trip near Cartagena and Murcia with swimming, paddle boarding
            and snorkelling.
          </p>

          <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.16)]">
            <Image
              src="/home/hero-section/hero.png"
              alt="Katmandú private sailboat charter in La Manga del Mar Menor"
              fill
              priority
              sizes="(max-width: 1152px) 100vw, 1088px"
              className="object-cover"
            />
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 py-10 md:px-8">
          <h2 className="mb-6 text-3xl font-bold text-azul-oscuro">
            Skippered sailing trips in the Mar Menor
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {trips.map((trip) => (
              <article key={trip.name} className="rounded-3xl bg-white p-7 shadow-sm">
                <h3 className="text-2xl font-bold text-azul-oscuro">{trip.name}</h3>
                <p className="mt-2 font-semibold text-acento">{trip.detail}</p>
                <p className="mt-3 leading-relaxed text-gris-claro">{trip.text}</p>
                <p className="mt-4 font-bold text-azul-oscuro">{trip.price}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 leading-relaxed text-gris-claro">
            High season runs from 1 June to 31 August. Low season runs from
            1 September to 31 May. You are welcome to bring your own food and
            drinks aboard.
          </p>

          <h2 className="mb-5 mt-14 text-3xl font-bold text-azul-oscuro">
            A private boat trip near Cartagena and Murcia
          </h2>
          <p className="leading-relaxed text-gris-claro">
            Departures are always from Puerto Tomás Maestre in La Manga, making
            the trip a practical sea day for visitors staying around Cabo de
            Palos, Cartagena, San Javier, Santiago de la Ribera, Los Alcázares
            or Murcia. The skipper has more than 10 years of experience and
            assistance is available in English and Spanish.
          </p>

          <h2 className="mb-6 mt-14 text-3xl font-bold text-azul-oscuro">
            Frequently asked questions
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
            <h2 className="mb-3 text-3xl font-bold">Check availability for your sailing trip</h2>
            <p className="mx-auto mb-7 max-w-2xl text-white/80">
              Tell us your preferred date and trip length, and we will confirm
              availability from Puerto Tomás Maestre.
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <a
                href={whatsappUrl("Hello, I would like to check availability for a private sailing trip in La Manga. Date: ___. Trip: ___. We are ___ people.")}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white px-7 py-3 font-bold text-azul transition-colors hover:bg-azul-claro"
              >
                Ask on WhatsApp
              </a>
              <Link href="/charter-velero-con-patron" hrefLang="es" className="rounded-full border border-white/40 px-7 py-3 font-bold text-white transition-colors hover:bg-white/10">
                Ver en español
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

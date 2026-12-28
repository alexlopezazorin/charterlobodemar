import Image from "next/image";
import Link from "next/link";
import { whatsappSalidaUrl } from "@/lib/contact";
import {
  breadcrumbJsonLd,
  pageMetadata,
  SITE_URL,
} from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Atardecer en velero en La Manga | Salida privada 19:00–22:00",
  description:
    "Atardecer en velero privado por La Manga del Mar Menor: navegación, baño, puesta de sol y regreso con el skyline iluminado. Salida de 3 horas desde Puerto Tomás Maestre, 340 € en temporada baja y 390 € en alta.",
  path: "/atardecer-velero-la-manga",
  image: "/home/info/barco.png",
  imageAlt: "Puesta de sol desde el velero Katmandú en La Manga del Mar Menor",
  languages: {
    es: `${SITE_URL}/atardecer-velero-la-manga`,
    en: `${SITE_URL}/en/sunset-sailing-la-manga`,
    "x-default": `${SITE_URL}/atardecer-velero-la-manga`,
  },
});

const faqs = [
  {
    question: "¿A qué hora es la salida al atardecer en velero?",
    answer:
      "El Atardecer Lobo de Mar Premium dura 3 horas y tiene horario fijo de 19:00 a 22:00.",
  },
  {
    question: "¿Desde dónde sale el velero?",
    answer:
      "La salida es desde Puerto Tomás Maestre, en el km 13 de La Manga del Mar Menor.",
  },
  {
    question: "¿Cuánto cuesta el atardecer en velero en La Manga?",
    answer:
      "El precio total es de 340 € en temporada baja, del 1 de septiembre al 31 de mayo, y de 390 € en temporada alta, del 1 de junio al 31 de agosto.",
  },
  {
    question: "¿Qué incluye la experiencia?",
    answer:
      "Incluye el velero Katmandú, patrón profesional, seguro de pasajeros, paddle surf y colchoneta, material de snorkel y de seguridad, combustible hasta 2 horas de navegación y limpieza final.",
  },
  {
    question: "¿Necesito saber navegar o tener titulación?",
    answer:
      "No. La salida es privada y con patrón incluido, así que solo tienes que disfrutar de la navegación, el baño y la puesta de sol.",
  },
];

const jsonLdService = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}/atardecer-velero-la-manga#service`,
  name: "Atardecer Lobo de Mar Premium",
  serviceType: "Salida privada en velero al atardecer",
  description:
    "Navegación, baño, puesta de sol y regreso disfrutando del skyline iluminado de La Manga.",
  url: `${SITE_URL}/atardecer-velero-la-manga`,
  provider: { "@id": `${SITE_URL}/#business` },
  areaServed: {
    "@type": "Place",
    name: "La Manga del Mar Menor, Murcia",
  },
  offers: [
    {
      "@type": "Offer",
      name: "Atardecer Lobo de Mar Premium en temporada baja",
      description: "Salida privada de 3 horas, de 19:00 a 22:00, del 1 de septiembre al 31 de mayo.",
      price: 340,
      priceCurrency: "EUR",
      url: `${SITE_URL}/atardecer-velero-la-manga`,
      seller: { "@id": `${SITE_URL}/#business` },
    },
    {
      "@type": "Offer",
      name: "Atardecer Lobo de Mar Premium en temporada alta",
      description: "Salida privada de 3 horas, de 19:00 a 22:00, del 1 de junio al 31 de agosto.",
      price: 390,
      priceCurrency: "EUR",
      url: `${SITE_URL}/atardecer-velero-la-manga`,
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

export default function AtardecerVeleroPage() {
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
              { name: "Inicio", path: "/" },
              { name: "Atardecer en velero en La Manga", path: "/atardecer-velero-la-manga" },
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
            Atardecer en velero en La Manga
          </h1>
          <p className="max-w-3xl text-lg leading-relaxed text-gris-claro md:text-xl">
            Navegación, baño, puesta de sol y regreso disfrutando del skyline
            iluminado de La Manga. Una salida privada de 3 horas a bordo del
            Katmandú, con patrón incluido y salida desde Puerto Tomás Maestre.
          </p>

          <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.35fr_1fr]">
            <div className="relative aspect-[9/7] overflow-hidden rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.16)]">
              <Image
                src="/home/info/barco.png"
                alt="Puesta de sol desde el velero Katmandú en La Manga del Mar Menor"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 680px"
                className="object-cover"
              />
            </div>

            <aside className="rounded-3xl bg-white p-7 shadow-[0_8px_30px_rgba(0,0,0,0.10)]">
              <h2 className="text-2xl font-bold text-azul-oscuro">Datos de la salida</h2>
              <dl className="mt-5 space-y-4 text-gris-claro">
                <div>
                  <dt className="font-bold text-azul-oscuro">Horario</dt>
                  <dd>19:00–22:00 · 3 horas</dd>
                </div>
                <div>
                  <dt className="font-bold text-azul-oscuro">Salida</dt>
                  <dd>Puerto Tomás Maestre, km 13 de La Manga del Mar Menor</dd>
                </div>
                <div>
                  <dt className="font-bold text-azul-oscuro">Precio total</dt>
                  <dd>340 € en temporada baja · 390 € en temporada alta</dd>
                </div>
                <div>
                  <dt className="font-bold text-azul-oscuro">Temporadas</dt>
                  <dd>Baja: 1 de septiembre–31 de mayo. Alta: 1 de junio–31 de agosto.</dd>
                </div>
              </dl>
              <a
                href={whatsappSalidaUrl("Atardecer Lobo de Mar Premium de 3 horas")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex w-full justify-center rounded-full bg-azul px-6 py-3 font-bold text-white transition-colors hover:bg-azul-oscuro"
              >
                Consultar disponibilidad
              </a>
              <p className="mt-4 text-center text-sm text-gris-claro">
                También puedes ver todas las{" "}
                <Link href="/precios-charter" className="font-bold text-azul underline underline-offset-4">
                  salidas y precios del charter
                </Link>
                .
              </p>
            </aside>
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-4 py-10 md:px-8">
          <h2 className="mb-5 text-3xl font-bold text-azul-oscuro">
            Una puesta de sol privada, sin compartir el velero
          </h2>
          <div className="space-y-4 leading-relaxed text-gris-claro">
            <p>
              El Katmandú sale de Puerto Tomás Maestre para navegar con la luz
              de última hora de la tarde. Durante la salida hay tiempo para
              bañarse y utilizar el paddle surf, la colchoneta y el material
              de snorkel incluidos, antes de ver caer el sol sobre La Manga
              del Mar Menor.
            </p>
            <p>
              Lo que hace especial a esta experiencia es el regreso ya de
              noche, con el skyline de La Manga iluminado. El patrón, con más
              de 10 años de experiencia, se encarga de la navegación y atiende
              en español e inglés; no necesitas titulación ni saber navegar.
            </p>
            <p>
              Si prefieres navegar por la mañana o dedicarle más tiempo al
              baño y al fondeo, consulta el{" "}
              <Link href="/charter-velero-con-patron" className="font-bold text-azul underline underline-offset-4">
                alquiler de velero con patrón en La Manga
              </Link>{" "}
              y las salidas de 4, 6 y 8 horas.
            </p>
          </div>

          <h2 className="mb-5 mt-14 text-3xl font-bold text-azul-oscuro">Qué incluye</h2>
          <ul className="grid gap-3 text-gris-claro sm:grid-cols-2">
            {[
              "Velero Katmandú en salida privada",
              "Patrón profesional",
              "Seguro de pasajeros",
              "Paddle surf y colchoneta",
              "Material de snorkel",
              "Material de seguridad",
              "Combustible hasta 2 horas de navegación",
              "Limpieza final",
            ].map((item) => (
              <li key={item} className="rounded-2xl bg-white p-4 shadow-sm">
                ✓ {item}
              </li>
            ))}
          </ul>
          <p className="mt-5 leading-relaxed text-gris-claro">
            Puedes llevar tu propia comida y bebida. La política de
            cancelación y el resto de condiciones están resumidas en{" "}
            <Link href="/preguntas-frecuentes" className="font-bold text-azul underline underline-offset-4">
              preguntas frecuentes
            </Link>
            .
          </p>

          <h2 className="mb-6 mt-14 text-3xl font-bold text-azul-oscuro">
            Preguntas sobre el atardecer en velero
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
            <h2 className="mb-3 text-3xl font-bold">¿Quieres ver la puesta de sol desde el Katmandú?</h2>
            <p className="mx-auto mb-7 max-w-2xl text-white/80">
              Dinos la fecha que tienes en mente y te confirmamos la
              disponibilidad de la salida de 19:00 a 22:00.
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <a
                href={whatsappSalidaUrl("Atardecer Lobo de Mar Premium de 3 horas")}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white px-7 py-3 font-bold text-azul transition-colors hover:bg-azul-claro"
              >
                Consultar por WhatsApp
              </a>
              <Link
                href="/contacto"
                className="rounded-full border border-white/40 px-7 py-3 font-bold text-white transition-colors hover:bg-white/10"
              >
                Formulario de contacto
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

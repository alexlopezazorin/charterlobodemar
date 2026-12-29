import Image from "next/image";
import Link from "next/link";
import { whatsappUrl } from "@/lib/contact";
import { breadcrumbJsonLd, pageMetadata, SITE_URL } from "@/lib/seo";

const PATH = "/escapada-velero-cerca-cartagena-san-javier-murcia";

export const metadata = pageMetadata({
  title: "Escapada en velero cerca de Cartagena, San Javier y Murcia",
  description:
    "Plan de excursión privada en velero con patrón para quienes vienen de Cartagena, San Javier, Santiago de la Ribera, Los Alcázares o Murcia. Salida desde Puerto Tomás Maestre, en La Manga del Mar Menor.",
  path: PATH,
});

const faqs = [
  {
    question: "¿El velero sale desde Cartagena, San Javier o Murcia?",
    answer:
      "No. Todas las salidas de Lobo de Mar Charter son desde Puerto Tomás Maestre, en el km 13 de La Manga del Mar Menor. Es el punto de embarque también para quienes vienen de Cartagena, San Javier o Murcia.",
  },
  {
    question: "¿Qué tipo de escapada en velero puedo reservar?",
    answer:
      "Puedes elegir salidas privadas de 3, 4, 6 u 8 horas: atardecer, escapada de mañana, travesía con fondeo largo o ruta completa de día, siempre con patrón incluido.",
  },
  {
    question: "¿La salida sirve para un cumpleaños o una despedida?",
    answer:
      "La salida es privada, así que puede plantearse como plan de cumpleaños, despedida, celebración con amigos, escapada en pareja o actividad de empresa. Cuéntanos la idea al consultar disponibilidad.",
  },
];

const jsonLdWebPage = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${SITE_URL}${PATH}#webpage`,
  name: "Escapada en velero cerca de Cartagena, San Javier y Murcia",
  url: `${SITE_URL}${PATH}`,
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@id": `${SITE_URL}/#business` },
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

const origins = [
  {
    title: "Desde Cartagena y Cabo de Palos",
    text: "Si estás en Cartagena, Cabo de Palos, Los Belones o La Manga Club y buscas una excursión en barco distinta, el plan es venir hasta Puerto Tomás Maestre y embarcar en el Katmandú para navegar por La Manga del Mar Menor.",
  },
  {
    title: "Desde San Javier, Santiago de la Ribera y Los Alcázares",
    text: "Para quienes veranean o viven en San Javier, Santiago de la Ribera, Los Alcázares o Playa Honda, una salida privada en velero es una escapada fácil de encajar en el día: navegación, baño, paddle surf y snorkel con patrón incluido.",
  },
  {
    title: "Desde Murcia capital",
    text: "Si vienes de Murcia y buscas un plan de mar para una celebración, una escapada en pareja o un día con familia o amigos, puedes reservar la salida y desplazarte hasta el puerto de embarque en La Manga.",
  },
];

const occasions = [
  "Cumpleaños en velero",
  "Despedidas y celebraciones con amigos",
  "Escapada en pareja al atardecer",
  "Plan familiar con baño y snorkel",
  "Actividad privada de empresa",
  "Excursión de día por el Mar Menor y el Mediterráneo",
];

export default function EscapadaCercaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebPage) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Inicio", path: "/" },
              { name: "Escapada en velero cerca de Cartagena, San Javier y Murcia", path: PATH },
            ]),
          ),
        }}
      />

      <div className="bg-gradient-to-b from-azul-claro-fondo to-white">
        <section className="mx-auto max-w-6xl px-4 pb-14 pt-16 md:px-8">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-acento">
            Charter privado en La Manga del Mar Menor
          </p>
          <h1 className="mb-5 max-w-4xl text-4xl font-bold leading-tight text-azul-oscuro md:text-6xl">
            Escapada en velero cerca de Cartagena, San Javier y Murcia
          </h1>
          <p className="max-w-3xl text-lg leading-relaxed text-gris-claro md:text-xl">
            Una excursión privada en el velero Katmandú, con patrón incluido,
            para navegar, bañarse y disfrutar de paddle surf y snorkel. El
            embarque es siempre en <strong>Puerto Tomás Maestre</strong>, en el
            km 13 de La Manga del Mar Menor.
          </p>

          <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.35fr_1fr]">
            <div className="relative aspect-[9/7] overflow-hidden rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.16)]">
              <Image
                src="/home/info/clientes.png"
                alt="Grupo disfrutando de una excursión privada en velero por La Manga del Mar Menor"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 680px"
                className="object-cover"
              />
            </div>
            <aside className="rounded-3xl bg-white p-7 shadow-[0_8px_30px_rgba(0,0,0,0.10)]">
              <h2 className="text-2xl font-bold text-azul-oscuro">Elige tu salida</h2>
              <ul className="mt-5 space-y-3 leading-relaxed text-gris-claro">
                <li><strong>Atardecer:</strong> 3 horas, de 19:00 a 22:00.</li>
                <li><strong>Escapada Katmandú:</strong> 4 horas, de 10:00 a 14:00.</li>
                <li><strong>Travesía:</strong> 6 horas, horario a convenir.</li>
                <li><strong>Gran Travesía:</strong> 8 horas, horario a convenir.</li>
              </ul>
              <p className="mt-5 leading-relaxed text-gris-claro">
                Precios desde 300 € en temporada baja. Revisa las{" "}
                <Link href="/precios-charter" className="font-bold text-azul underline underline-offset-4">
                  tarifas del alquiler de velero
                </Link>{" "}
                o la salida del{" "}
                <Link href="/atardecer-velero-la-manga" className="font-bold text-azul underline underline-offset-4">
                  atardecer en velero
                </Link>
                .
              </p>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex w-full justify-center rounded-full bg-azul px-6 py-3 font-bold text-white transition-colors hover:bg-azul-oscuro"
              >
                Consultar disponibilidad
              </a>
            </aside>
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-4 py-10 md:px-8">
          <h2 className="mb-6 text-3xl font-bold text-azul-oscuro">
            Un plan de mar para venir desde la zona
          </h2>
          <div className="space-y-5">
            {origins.map((origin) => (
              <article key={origin.title} className="rounded-3xl bg-white p-6 shadow-sm">
                <h3 className="mb-2 text-xl font-bold text-azul-oscuro">{origin.title}</h3>
                <p className="leading-relaxed text-gris-claro">{origin.text}</p>
              </article>
            ))}
          </div>

          <h2 className="mb-5 mt-14 text-3xl font-bold text-azul-oscuro">
            Experiencias privadas para celebrar y desconectar
          </h2>
          <p className="leading-relaxed text-gris-claro">
            Al ser una salida privada con patrón, el ritmo se adapta al plan:
            paseo tranquilo, baño y fondeo, ruta más larga o puesta de sol con
            regreso viendo el skyline iluminado de La Manga. Puedes llevar tu
            propia comida y bebida.
          </p>
          <ul className="mt-6 grid gap-3 text-gris-claro sm:grid-cols-2">
            {occasions.map((occasion) => (
              <li key={occasion} className="rounded-2xl bg-white p-4 shadow-sm">✓ {occasion}</li>
            ))}
          </ul>

          <h2 className="mb-6 mt-14 text-3xl font-bold text-azul-oscuro">Preguntas frecuentes</h2>
          <div className="space-y-6">
            {faqs.map((faq) => (
              <div key={faq.question} className="border-b border-azul-claro/40 pb-6">
                <h3 className="mb-2 text-lg font-bold text-azul-oscuro">{faq.question}</h3>
                <p className="leading-relaxed text-gris-claro">{faq.answer}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-3xl bg-azul-oscuro p-8 text-center text-white">
            <h2 className="mb-3 text-3xl font-bold">¿Preparamos tu escapada en velero?</h2>
            <p className="mx-auto mb-7 max-w-2xl text-white/80">
              Dinos la fecha, el tipo de salida y qué celebráis o qué plan
              tenéis en mente. Te confirmamos disponibilidad desde Puerto
              Tomás Maestre.
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="rounded-full bg-white px-7 py-3 font-bold text-azul transition-colors hover:bg-azul-claro">
                Consultar por WhatsApp
              </a>
              <Link href="/charter-velero-con-patron" className="rounded-full border border-white/40 px-7 py-3 font-bold text-white transition-colors hover:bg-white/10">
                Ver el charter con patrón
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

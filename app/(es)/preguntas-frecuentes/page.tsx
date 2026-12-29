import PreguntasFrecuentes from "@/components/preguntas-frecuentes/preguntas-frecuentes";
import { breadcrumbJsonLd, pageMetadata, SITE_URL } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Preguntas frecuentes del charter en velero en La Manga",
  description:
    "Qué incluye el alquiler de velero con patrón, titulación, salida desde Puerto Tomás Maestre, celebraciones, baño, rutas y seguridad para niños.",
  path: "/preguntas-frecuentes",
  languages: {
    es: `${SITE_URL}/preguntas-frecuentes`,
    en: `${SITE_URL}/en/faq`,
    "x-default": `${SITE_URL}/preguntas-frecuentes`,
  },
});

const faqs = [
  {
    question: "¿Qué incluye el alquiler del barco?",
    answer:
      "El alquiler incluye la embarcación equipada con el material de seguridad obligatorio y sus seguros correspondientes, patrón con más de 10 años de experiencia y combustible hasta 2 horas de navegación. También incluye paddle surf y colchoneta, material de snorkel, solárium en proa, nevera, zonas de sombra y altavoz bluetooth.",
  },
  {
    question: "¿Desde dónde zarpamos?",
    answer:
      "Las salidas son desde Puerto Tomás Maestre, en el km 13 de La Manga del Mar Menor. Una vez hecha la reserva se enviará la ubicación exacta del embarque.",
  },
  {
    question: "¿Puedo llevar comida y bebida a bordo?",
    answer:
      "Sí, puedes traer comida ya preparada o de picoteo y la bebida que desees.",
  },
  {
    question: "¿Se puede parar a bañarse?",
    answer:
      "Sí. Durante la salida se puede fondear para bañarse y disfrutar del paddle surf, la colchoneta y el snorkel, respetando siempre las normas de fondeo y el ecosistema marino.",
  },
  {
    question: "¿Hay alguna ruta recomendada?",
    answer:
      "La ruta se acuerda con el patrón antes de zarpar, según las condiciones del tiempo y del mar y el tipo de salida elegido.",
  },
  {
    question: "¿Es seguro para niños?",
    answer:
      "Sí. Hay chalecos salvavidas adaptados según la edad y, por seguridad, cada niño debe ir supervisado por un adulto.",
  },
  {
    question: "¿Necesito titulación para alquilar el velero?",
    answer:
      "No. Todas las salidas son privadas y con patrón incluido, así que no necesitas titulación ni saber navegar.",
  },
  {
    question: "¿Puedo celebrar un cumpleaños o una despedida en el velero?",
    answer:
      "Sí, la salida privada puede plantearse como cumpleaños, despedida, celebración con amigos, escapada en pareja o actividad de empresa. Cuéntanos la idea al consultar disponibilidad.",
  },
  {
    question: "¿Puedo reservar si vengo de Cartagena, San Javier o Murcia?",
    answer:
      "Sí. El embarque es siempre en Puerto Tomás Maestre, en el km 13 de La Manga del Mar Menor, también para quienes vienen de Cartagena, San Javier, Santiago de la Ribera, Los Alcázares o Murcia.",
  },
];

const jsonLdFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export default function PreguntasFrecuentesPage() {
  return (
    <>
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
              { name: "Preguntas frecuentes", path: "/preguntas-frecuentes" },
            ]),
          ),
        }}
      />
      <PreguntasFrecuentes />
    </>
  );
}

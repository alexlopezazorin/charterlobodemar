import Image from "next/image";
import Link from "next/link";

export type FaqItem = {
  image: string;
  imageAlt: string;
  question: string;
  answer: string;
};

export const faqsEs: FaqItem[] = [
  {
    image: "/preguntas-frecuentes/incluido-en-el-alquiler.png",
    imageAlt: "Qué incluye el alquiler del velero",
    question: "¿Qué incluye el alquiler del barco?",
    answer:
      "El alquiler incluye la embarcación equipada con el material de seguridad obligatorio y sus seguros correspondientes, patrón con más de 10 años de experiencia y combustible hasta 2 horas de navegación. También incluye paddle surf y colchoneta, material de snorkel, solárium en proa, nevera, zonas de sombra y altavoz bluetooth.",
  },
  {
    image: "/preguntas-frecuentes/inicio-ruta.png",
    imageAlt: "Salida desde Puerto Tomás Maestre",
    question: "¿Desde dónde zarpamos?",
    answer:
      "Las salidas son desde Puerto Tomás Maestre, en el km 13 de La Manga del Mar Menor. Una vez hecha la reserva se enviará la ubicación exacta del embarque.",
  },
  {
    image: "/preguntas-frecuentes/comida-y-bebida.png",
    imageAlt: "Comida y bebida a bordo del velero",
    question: "¿Puedo llevar comida y bebida a bordo?",
    answer: "Sí, puedes traer comida ya preparada o de picoteo y la bebida que desees.",
  },
  {
    image: "/preguntas-frecuentes/bañarse.png",
    imageAlt: "Baño durante la salida en velero",
    question: "¿Se puede parar a bañarse?",
    answer:
      "Sí. Durante la salida se puede fondear para bañarse y disfrutar del paddle surf, la colchoneta y el snorkel, respetando siempre las normas de fondeo y el ecosistema marino.",
  },
  {
    image: "/preguntas-frecuentes/ruta-recomendada.png",
    imageAlt: "Ruta en velero por La Manga del Mar Menor",
    question: "¿Hay alguna ruta recomendada?",
    answer:
      "La ruta se acuerda con el patrón antes de zarpar, según las condiciones del tiempo y del mar y el tipo de salida elegido.",
  },
  {
    image: "/preguntas-frecuentes/seguro-para-niños.png",
    imageAlt: "Seguridad para niños a bordo",
    question: "¿Es seguro para niños?",
    answer:
      "Sí. Hay chalecos salvavidas adaptados según la edad y, por seguridad, cada niño debe ir supervisado por un adulto.",
  },
  {
    image: "/preguntas-frecuentes/ruta-recomendada.png",
    imageAlt: "Velero con patrón en La Manga",
    question: "¿Necesito titulación para alquilar el velero?",
    answer:
      "No. Todas las salidas son privadas y con patrón incluido, así que no necesitas titulación ni saber navegar.",
  },
  {
    image: "/preguntas-frecuentes/comida-y-bebida.png",
    imageAlt: "Celebración privada en velero en La Manga",
    question: "¿Puedo celebrar un cumpleaños o una despedida en el velero?",
    answer:
      "Sí, la salida privada puede plantearse como cumpleaños, despedida, celebración con amigos, escapada en pareja o actividad de empresa. Cuéntanos la idea al consultar disponibilidad.",
  },
  {
    image: "/preguntas-frecuentes/inicio-ruta.png",
    imageAlt: "Puerto Tomás Maestre, punto de salida del velero",
    question: "¿Puedo reservar si vengo de Cartagena, San Javier o Murcia?",
    answer:
      "Sí. El embarque es siempre en Puerto Tomás Maestre, en el km 13 de La Manga del Mar Menor, también para quienes vienen de Cartagena, San Javier, Santiago de la Ribera, Los Alcázares o Murcia.",
  },
];

export const faqsEn: FaqItem[] = [
  {
    image: "/preguntas-frecuentes/incluido-en-el-alquiler.png",
    imageAlt: "What the sailboat hire includes",
    question: "What does the boat hire include?",
    answer:
      "The hire includes the boat equipped with the mandatory safety equipment and its corresponding insurance, a skipper with over 10 years of experience and fuel for up to 2 hours of sailing. It also includes paddle board and floating mat, snorkelling gear, a sun deck on the bow, a fridge, shaded areas and a Bluetooth speaker.",
  },
  {
    image: "/preguntas-frecuentes/inicio-ruta.png",
    imageAlt: "Departure from Puerto Tomás Maestre",
    question: "Where do we set sail from?",
    answer:
      "Trips depart from Puerto Tomás Maestre, at km 13 of La Manga del Mar Menor. Once your booking is made, we will send you the exact boarding location.",
  },
  {
    image: "/preguntas-frecuentes/comida-y-bebida.png",
    imageAlt: "Food and drink on board the sailboat",
    question: "Can I bring food and drink on board?",
    answer: "Yes, you can bring ready-prepared food or snacks and whatever drinks you like.",
  },
  {
    image: "/preguntas-frecuentes/bañarse.png",
    imageAlt: "Swimming during the sailing trip",
    question: "Can we stop for a swim?",
    answer:
      "Yes. During the trip we can anchor so you can swim and enjoy the paddle board, the floating mat and snorkelling, always respecting the anchoring rules and the marine ecosystem.",
  },
  {
    image: "/preguntas-frecuentes/ruta-recomendada.png",
    imageAlt: "Sailing route around La Manga del Mar Menor",
    question: "Is there a recommended route?",
    answer:
      "The route is agreed with the skipper before setting sail, depending on the weather and sea conditions and the type of trip you have chosen.",
  },
  {
    image: "/preguntas-frecuentes/seguro-para-niños.png",
    imageAlt: "Safety for children on board",
    question: "Is it safe for children?",
    answer:
      "Yes. There are life jackets adapted to each age and, for safety, every child must be supervised by an adult.",
  },
  {
    image: "/preguntas-frecuentes/ruta-recomendada.png",
    imageAlt: "Skippered sailboat in La Manga",
    question: "Do I need a licence to hire the sailboat?",
    answer:
      "No. All trips are private and include a skipper, so you do not need a licence or any sailing experience. You will also be looked after in English.",
  },
  {
    image: "/preguntas-frecuentes/comida-y-bebida.png",
    imageAlt: "Private celebration on a sailboat in La Manga",
    question: "Can I celebrate a birthday or a hen party on the sailboat?",
    answer:
      "Yes, a private trip can be arranged as a birthday, a hen party, a celebration with friends, a couple's escape or a company activity. Tell us your idea when you check availability.",
  },
  {
    image: "/preguntas-frecuentes/inicio-ruta.png",
    imageAlt: "Puerto Tomás Maestre, the sailboat departure point",
    question: "Can I book if I am coming from Cartagena, San Javier or Murcia?",
    answer:
      "Yes. Boarding is always at Puerto Tomás Maestre, at km 13 of La Manga del Mar Menor, including for those coming from Cartagena, San Javier, Santiago de la Ribera, Los Alcázares or Murcia.",
  },
];

export default function PreguntasFrecuentes({ lang = "es" }: { lang?: "es" | "en" }) {
  const en = lang === "en";
  const faqs = en ? faqsEn : faqsEs;
  return (
    <section className="min-h-screen bg-gradient-to-b from-azul-claro-fondo to-white px-4 py-16">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 text-center">
          <h1 className="mb-3 text-4xl font-bold text-azul-oscuro">
            {en ? "Frequently asked questions about sailing charters" : "Preguntas frecuentes del charter en velero"}
          </h1>
          <p className="text-gris-claro">
            {en ? (
              <>What you need to know before booking your trip in La Manga del
              Mar Menor. You can also see the{" "}
              <Link href="/en/charter-prices-la-manga" className="font-bold text-azul underline underline-offset-4">
                price of each experience
              </Link>{" "}
              and the{" "}
              <Link href="/en/sunset-sailing-la-manga" className="font-bold text-azul underline underline-offset-4">
                sunset sailing
              </Link>{" "}
              trip.</>
            ) : (
              <>Lo que necesitas saber antes de reservar tu salida en La Manga del
              Mar Menor. También puedes consultar los{" "}
              <Link href="/precios-charter" className="font-bold text-azul underline underline-offset-4">
                precios de cada experiencia
              </Link>{" "}
              y la salida del{" "}
              <Link href="/atardecer-velero-la-manga" className="font-bold text-azul underline underline-offset-4">
                atardecer en velero
              </Link>
              .</>
            )}
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {faqs.map((faq) => (
            <article
              key={faq.question}
              className="flex items-center gap-6 rounded-2xl bg-white p-6 shadow-sm"
            >
              <div className="w-[15%] flex-shrink-0 md:w-[12%]">
                <Image
                  src={faq.image}
                  alt={faq.imageAlt}
                  width={160}
                  height={160}
                  loading="lazy"
                  className="h-auto w-full object-contain"
                />
              </div>
              <div className="w-[85%]">
                <h2 className="mb-2 text-base font-semibold text-azul-oscuro">
                  {faq.question}
                </h2>
                <p className="text-sm leading-relaxed text-gris-claro">
                  {faq.answer}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

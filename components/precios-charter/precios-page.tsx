import Link from "next/link";
import { whatsappUrl, whatsappUrlEn } from "@/lib/contact";

type Card = {
  name: string;
  tagline: string;
  price: string;
  scheduleLabel: string;
  schedule: string;
  includes: string[];
  ideal: string;
  popular?: boolean;
};

const cardsEs: Card[] = [
  {
    name: "Atardecer Lobo de Mar Premium",
    tagline: "3 horas · Navegación, baño, puesta de sol y regreso disfrutando del skyline iluminado de La Manga.",
    price: "340€ / 390€",
    scheduleLabel: "Horario:",
    schedule: "19:00-22:00",
    includes: ["Velero Katmandú equipado", "Patrón profesional (+10 años)", "Combustible hasta 2 horas de navegación", "Paddle surf, colchoneta y snorkel", "Seguro de pasajeros y material de seguridad"],
    ideal: "Parejas y grupos que buscan la salida más especial del día",
  },
  {
    name: "Escapada Katmandú",
    tagline: "4 horas · navegar, baño, paddle y snorkel",
    price: "300€ / 350€",
    scheduleLabel: "Horarios:",
    schedule: "10:00-14:00",
    includes: ["Velero Katmandú", "Patrón profesional (+10 años)", "Navegación y fondeo", "Parada snorkel completa", "Paddle surf, colchoneta y snorkel"],
    ideal: "Familias, primeros charters, experiencia equilibrada",
  },
  {
    name: "Travesía Lobo de Mar",
    tagline: "6 horas · un destino principal, sin prisas",
    price: "390€ / 440€",
    scheduleLabel: "Horario:",
    schedule: "A convenir con el cliente",
    includes: ["Velero y patrón profesional", "Fondeo largo para baño y snorkel", "Ruta según viento y mar", "Paddle surf, colchoneta y snorkel", "Puedes llevar comida y bebida"],
    ideal: "Quienes quieren más tiempo de navegación y fondeo",
  },
  {
    name: "Gran Travesía Lobo de Mar",
    tagline: "8 horas · la ruta más completa",
    price: "480€ / 530€",
    scheduleLabel: "Horario:",
    schedule: "A convenir con el cliente",
    includes: ["Velero Katmandú + patrón (+10 años)", "Más tiempo de navegación y fondeos", "Fondeos icónicos de La Manga", "Experiencia completa del día", "Navegación de largo recorrido"],
    ideal: "Quienes quieren dedicarle el día completo al mar",
    popular: true,
  },
];

const cardsEn: Card[] = [
  {
    name: "Atardecer Lobo de Mar Premium",
    tagline: "3 hours · Sailing, a swim, sunset and the return journey enjoying the illuminated skyline of La Manga.",
    price: "€340 / €390",
    scheduleLabel: "Time:",
    schedule: "7:00–10:00 pm",
    includes: ["Fully equipped Katmandú sailboat", "Professional skipper (10+ years)", "Fuel for up to 2 hours of sailing", "Paddle board, floating mat and snorkelling", "Passenger insurance and safety equipment"],
    ideal: "Couples and groups looking for the most special trip of the day",
  },
  {
    name: "Escapada Katmandú",
    tagline: "4 hours · sailing, swimming, paddle boarding and snorkelling",
    price: "€300 / €350",
    scheduleLabel: "Time:",
    schedule: "10:00 am–2:00 pm",
    includes: ["Katmandú sailboat", "Professional skipper (10+ years)", "Sailing and anchoring", "A full snorkelling stop", "Paddle board, floating mat and snorkelling"],
    ideal: "Families, first-time charters, a balanced experience",
  },
  {
    name: "Travesía Lobo de Mar",
    tagline: "6 hours · one main destination, without rushing",
    price: "€390 / €440",
    scheduleLabel: "Time:",
    schedule: "To agree with you",
    includes: ["Sailboat and professional skipper", "A long anchorage for swimming and snorkelling", "Route according to wind and sea", "Paddle board, floating mat and snorkelling", "You can bring your own food and drink"],
    ideal: "Those who want more time sailing and at anchor",
  },
  {
    name: "Gran Travesía Lobo de Mar",
    tagline: "8 hours · the most complete route",
    price: "€480 / €530",
    scheduleLabel: "Time:",
    schedule: "To agree with you",
    includes: ["Katmandú sailboat + skipper (10+ years)", "More sailing time and more anchorages", "Iconic La Manga anchorages", "The full-day experience", "Longer-distance sailing"],
    ideal: "Those who want to give the whole day to the sea",
    popular: true,
  },
];

const incluyePrecioEs = [
  "Alquiler del velero Katmandú",
  "Patrón profesional con más de 10 años de experiencia",
  "Seguro de pasajeros",
  "Paddle surf y colchoneta",
  "Material de snorkel",
  "Material de seguridad",
  "Combustible hasta 2 horas de navegación",
  "Limpieza final",
];

const incluyePrecioEn = [
  "Hire of the Katmandú sailboat",
  "Professional skipper with over 10 years of experience",
  "Passenger insurance",
  "Paddle board and floating mat",
  "Snorkelling gear",
  "Safety equipment",
  "Fuel for up to 2 hours of sailing",
  "Final cleaning",
];

const faqsEs = [
  {
    question: "¿Qué incluye el precio de la salida?",
    answer: "El precio incluye el alquiler de la embarcación, patrón profesional, seguro de pasajeros, paddle surf y colchoneta, material de snorkel y de seguridad, combustible hasta 2 horas de navegación y limpieza final.",
  },
  {
    question: "¿Cuál es la política de cancelación?",
    answer: "Se devuelve el 100 % de la señal si se cancela antes de 5 días de la salida, el 50 % si se cancela entre 4 y 2 días antes, y el 0 % si se cancela el día de antes o el mismo día de la salida.",
  },
  {
    question: "¿Puedo llevar comida y bebida?",
    answer: "Sí, puedes llevar tu propia comida y bebida a bordo.",
  },
];

const faqsEn = [
  {
    question: "What does the price of the trip include?",
    answer: "The price includes the boat hire, a professional skipper, passenger insurance, paddle board and floating mat, snorkelling and safety equipment, fuel for up to 2 hours of sailing and final cleaning.",
  },
  {
    question: "What is the cancellation policy?",
    answer: "100% of the deposit is refunded if you cancel more than 5 days before the trip, 50% if you cancel between 4 and 2 days before, and 0% if you cancel the day before or on the day of the trip.",
  },
  {
    question: "Can I bring food and drink?",
    answer: "Yes, you are welcome to bring your own food and drink on board.",
  },
];

export default function PreciosPage({ lang = "es" }: { lang?: "es" | "en" }) {
  const en = lang === "en";
  const cards = en ? cardsEn : cardsEs;
  const incluyePrecio = en ? incluyePrecioEn : incluyePrecioEs;
  const faqs = en ? faqsEn : faqsEs;

  return (
    <div className="min-h-screen bg-gradient-to-b from-azul-claro-fondo to-white">
      <section className="pt-16 pb-12 px-4 md:px-8 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-azul-oscuro mb-4">
          {en ? "Sailboat charter prices in La Manga" : "Precios de alquiler de velero en La Manga"}
        </h1>

        <p className="text-xl text-gris-claro mb-8 leading-relaxed">
          {en ? (
            <>See the <strong>total price of each private trip</strong> aboard the Katmandú sailboat with a skipper, from Puerto Tomás Maestre. There are experiences of <strong>3 to 8 hours, from €300</strong>, with swimming, paddle boarding and snorkelling.</>
          ) : (
            <>Consulta el <strong>precio total de cada salida privada</strong> en el velero Katmandú con patrón, desde Puerto Tomás Maestre. Hay experiencias de <strong>3 a 8 horas, desde 300 €</strong>, con baño, paddle surf y snorkel.</>
          )}
        </p>

        <h2 className="text-3xl font-bold text-azul-oscuro mb-4">{en ? "Experiences and rates by season" : "Experiencias y tarifas por temporada"}</h2>
        <p className="text-gris-claro mb-8 bg-azul-claro/10 p-4 rounded-lg">
          {en ? (
            <><strong>Low season:</strong> from 1 September to 31 May · <strong>High season:</strong> from 1 June to 31 August</>
          ) : (
            <><strong>Temporada baja:</strong> del 1 de septiembre al 31 de mayo · <strong>Temporada alta:</strong> del 1 de junio al 31 de agosto</>
          )}
        </p>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {cards.map((card) => (
            <div
              key={card.name}
              className={card.popular
                ? "border-2 border-acento rounded-lg p-8 hover:shadow-xl transition servicio-card bg-acento/5"
                : "border-2 border-azul-claro/30 rounded-lg p-8 hover:shadow-xl transition servicio-card"}
            >
              <div className="mb-6">
                {card.popular && (
                  <div className="inline-block bg-acento text-white px-3 py-1 rounded-full text-sm font-bold mb-3">
                    {en ? "MOST POPULAR" : "MÁS POPULAR"}
                  </div>
                )}
                <h3 className="text-3xl font-bold text-azul mb-2">{card.name}</h3>
                <p className="text-gris-claro text-lg">{card.tagline}</p>
              </div>

              <div className="mb-6">
                <p className="text-5xl font-bold text-acento">{card.price}</p>
                <p className="text-gris-claro text-sm mt-2">{en ? "Total price · Low / High season" : "Precio total · Baja / Alta"}</p>
              </div>

              <div className="mb-6 pb-6 border-b border-azul-claro/20">
                <p className="text-gris-claro font-semibold mb-3">{card.scheduleLabel}</p>
                <p className="text-gris-claro">{card.schedule}</p>
              </div>

              <div className="mb-6">
                <p className="text-gris-claro font-semibold mb-3">{en ? "Includes:" : "Incluye:"}</p>
                <ul className="text-gris-claro space-y-2 text-sm">
                  {card.includes.map((item) => (
                    <li key={item}>✓ {item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-gris-claro font-semibold mb-2">{en ? "Ideal for:" : "Ideal para:"}</p>
                <p className="text-gris-claro">{card.ideal}</p>
              </div>
            </div>
          ))}
        </div>

        <h2 className="text-3xl font-bold text-azul-oscuro mb-6 mt-12">{en ? "What the price includes" : "Qué incluye el precio"}</h2>
        <div className="bg-green-50 border-2 border-green-300 rounded-lg p-8 mb-12">
          <ul className="grid gap-3 text-gris-claro sm:grid-cols-2">
            {incluyePrecio.map((item) => (
              <li key={item}>✓ {item}</li>
            ))}
          </ul>
          <p className="mt-5 text-gris-claro">
            {en ? (
              <>You can bring your own food and drink. If you are looking for the late-afternoon trip, see the page for{" "}
                <Link href="/en/sunset-sailing-la-manga" className="font-bold text-azul underline underline-offset-4">
                  sunset sailing in La Manga
                </Link>
                .</>
            ) : (
              <>Puedes llevar tu propia comida y bebida. Si buscas la salida de última hora de la tarde, mira la página del{" "}
                <Link href="/atardecer-velero-la-manga" className="font-bold text-azul underline underline-offset-4">
                  atardecer en velero en La Manga
                </Link>
                .</>
            )}
          </p>
        </div>

        <h2 className="text-3xl font-bold text-azul-oscuro mb-6 mt-12">{en ? "Questions about prices" : "Preguntas sobre precios"}</h2>
        <div className="space-y-6 mb-12">
          {faqs.map((faq, i) => (
            <div key={faq.question} className={i < faqs.length - 1 ? "border-b pb-6" : "pb-6"}>
              <h3 className="text-lg font-bold text-azul-oscuro mb-3">{faq.question}</h3>
              <p className="text-gris-claro">{faq.answer}</p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-azul to-azul-claro p-8 rounded-lg text-white text-center">
          <h2 className="text-3xl font-bold mb-3">{en ? "Ready to hire a sailboat in La Manga?" : "¿Listo para el alquiler de velero en La Manga?"}</h2>
          <p className="mb-6">{en ? "Check availability for your preferred date and trip." : "Consulta disponibilidad para la fecha y la salida que prefieras."}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={en ? whatsappUrlEn() : whatsappUrl()} className="bg-white text-azul font-bold py-3 px-8 rounded-lg hover:bg-azul-claro transition-colors cursor-pointer">
              WhatsApp: +34 637 715 281
            </a>
            <a href="mailto:lobodemarcharter@gmail.com" className="border-2 border-white text-white font-bold py-3 px-8 rounded-lg hover:bg-white/10 transition-colors cursor-pointer">
              Email: lobodemarcharter@gmail.com
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

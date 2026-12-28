import Link from "next/link";
import { whatsappUrl, whatsappUrlEn } from "@/lib/contact";

const incluyeEs = [
  { title: "Velero Katmandú", desc: "Salida privada desde Puerto Tomás Maestre" },
  { title: "Patrón Profesional", desc: "+10 años en Mar Menor" },
  { title: "Combustible", desc: "Hasta 2 horas de navegación" },
  { title: "Seguridad", desc: "Chalecos, botiquín, equipos" },
  { title: "Snorkel Completo", desc: "Gafas, tubo, aletas" },
  { title: "Paddle surf y colchoneta", desc: "Incluidos en la salida" },
  { title: "Seguro de pasajeros", desc: "Incluido en el precio" },
  { title: "Limpieza final", desc: "Incluida en el precio" },
];

const incluyeEn = [
  { title: "Katmandú sailboat", desc: "Private trip from Puerto Tomás Maestre" },
  { title: "Professional skipper", desc: "Over 10 years in the Mar Menor" },
  { title: "Fuel", desc: "Up to 2 hours of sailing" },
  { title: "Safety", desc: "Life jackets, first-aid kit, equipment" },
  { title: "Full snorkelling kit", desc: "Mask, snorkel and fins" },
  { title: "Paddle board and floating mat", desc: "Included on the trip" },
  { title: "Passenger insurance", desc: "Included in the price" },
  { title: "Final cleaning", desc: "Included in the price" },
];

const paquetesEs = [
  { duration: "Atardecer Lobo de Mar Premium", subtitle: "3 horas · 19:00-22:00", price: "340€", features: ["Navegación y baño", "Puesta de sol", "Skyline iluminado de La Manga"] },
  { duration: "Escapada Katmandú", subtitle: "4 horas · 10:00-14:00", price: "300€", features: ["Navegación", "Baño y snorkel", "Paddle surf"] },
  { duration: "Travesía Lobo de Mar", subtitle: "6 horas · horario a convenir", price: "390€", features: ["Un destino principal", "Fondeo largo", "Sin prisas"] },
  { duration: "Gran Travesía Lobo de Mar", subtitle: "8 horas · horario a convenir", price: "480€", features: ["Ruta más completa", "Más fondeos", "Día entero de mar"] },
];

const paquetesEn = [
  { duration: "Atardecer Lobo de Mar Premium", subtitle: "3 hours · 7:00–10:00 pm", price: "€340", features: ["Sailing and a swim", "Sunset", "La Manga skyline lit up"] },
  { duration: "Escapada Katmandú", subtitle: "4 hours · 10:00 am–2:00 pm", price: "€300", features: ["Sailing", "Swimming and snorkelling", "Paddle boarding"] },
  { duration: "Travesía Lobo de Mar", subtitle: "6 hours · time to agree", price: "€390", features: ["One main destination", "A long anchorage", "No rushing"] },
  { duration: "Gran Travesía Lobo de Mar", subtitle: "8 hours · time to agree", price: "€480", features: ["The most complete route", "More anchorages", "A whole day at sea"] },
];

const destinosEs = [
  { name: "Calblanque", desc: "Playa virgen con acantilados rocosos. Fondeo 10-12m, fauna marina variada. La joya de La Manga." },
  { name: "Isla Grosa", desc: "Isla protegida con monoboyas. Aguas cristalinas, peces coloridos, tortugas ocasionales. Ideal familias." },
  { name: "Isla Perdiguera", desc: "Pequeña isla tranquila. Fondeo 3-6m, perfecto para principiantes. Zona protegida." },
  { name: "Cabo de Palos", desc: "Faro histórico icónico. Snorkel avanzado, panorámicas, posible avistamiento de delfines." },
];

const destinosEn = [
  { name: "Calblanque", desc: "An unspoilt beach with rocky cliffs. Anchorage in 10–12 m, varied marine life. The jewel of La Manga." },
  { name: "Isla Grosa", desc: "A protected island with mooring buoys. Crystal-clear water, colourful fish, the occasional turtle. Ideal for families." },
  { name: "Isla Perdiguera", desc: "A small, peaceful island. Anchorage in 3–6 m, perfect for beginners. A protected area." },
  { name: "Cabo de Palos", desc: "An iconic historic lighthouse. Advanced snorkelling, panoramic views, possible dolphin sightings." },
];

const planesEs = ["Cumpleaños en velero", "Despedidas y celebraciones", "Escapada en pareja", "Plan con familia o amigos", "Actividad de empresa", "Puesta de sol privada"];
const planesEn = ["Birthday on board", "Hen parties and celebrations", "A couple's escape", "A plan with family or friends", "Company activity", "Private sunset"];

export default function CharterPage({ lang = "es" }: { lang?: "es" | "en" }) {
  const en = lang === "en";
  const incluye = en ? incluyeEn : incluyeEs;
  const paquetes = en ? paquetesEn : paquetesEs;
  const destinos = en ? destinosEn : destinosEs;
  const planes = en ? planesEn : planesEs;

  return (
    <div className="min-h-screen bg-gradient-to-b from-azul-claro-fondo to-white">
      {/* Hero Section */}
      <section className="pt-20 pb-12 px-4 md:px-8 max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-azul-oscuro mb-4">
          {en ? "Skippered sailboat charter in La Manga" : "Alquiler de velero con patrón en La Manga"}
        </h1>

        <p className="text-lg text-gris-claro mb-8 leading-relaxed max-w-3xl">
          {en ? (
            <>Hire the <strong>private Katmandú sailboat with a skipper</strong> and set sail from Puerto Tomás Maestre, at km 13 of La Manga del Mar Menor. No licence is needed: your skipper, with over 10 years of experience, takes care of the sailing while you enjoy swimming, paddle boarding and snorkelling. You will be looked after in English throughout.</>
          ) : (
            <>Alquila el <strong>velero privado Katmandú con patrón</strong> y sal desde Puerto Tomás Maestre, en el km 13 de La Manga del Mar Menor. No necesitas titulación: el patrón, con más de 10 años de experiencia, se encarga de la navegación mientras disfrutas del baño, el paddle surf y el snorkel.</>
          )}
        </p>

        {/* Incluye */}
        <h2 className="text-3xl font-bold text-azul-oscuro mb-6 mt-12">{en ? "What's included?" : "¿Qué Incluye?"}</h2>
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {incluye.map((item, i) => (
            <div key={i} className="flex gap-3 items-start">
              <div className="text-azul font-bold">✓</div>
              <div>
                <h3 className="font-bold text-azul-oscuro">{item.title}</h3>
                <p className="text-gris-claro text-sm">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Paquetes */}
        <h2 className="text-3xl font-bold text-azul-oscuro mb-6">{en ? "Sailing experiences and prices from" : "Experiencias en velero y precios desde"}</h2>
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {paquetes.map((pkg, i) => (
            <div key={i} className="servicio-card bg-white rounded-lg p-6 border border-azul-claro/20">
              <h3 className="text-2xl font-bold text-azul mb-1">{pkg.duration}</h3>
              <p className="text-gris-claro text-sm mb-4">{pkg.subtitle}</p>
              <p className="text-4xl font-bold text-acento mb-1">{pkg.price}</p>
              <p className="text-gris-claro text-xs mb-4">{en ? "Total price in low season" : "Precio total en temporada baja"}</p>
              <ul className="space-y-2">
                {pkg.features.map((f, j) => (
                  <li key={j} className="text-gris-claro text-sm flex items-center gap-2">
                    <span className="text-acento">✓</span> {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Destinos */}
        <h2 className="text-3xl font-bold text-azul-oscuro mb-6">{en ? "Destinations and anchorages along the route" : "Destinos y fondeos según la ruta"}</h2>
        <div className="space-y-4 mb-12">
          {destinos.map((spot, i) => (
            <div key={i} className="bg-white border-l-4 border-acento p-4 rounded servicio-card">
              <h3 className="font-bold text-azul-oscuro">{spot.name}</h3>
              <p className="text-gris-claro text-sm mt-1">{spot.desc}</p>
            </div>
          ))}
        </div>

        <h2 className="text-3xl font-bold text-azul-oscuro mb-6">{en ? "Trips and escapes for every plan" : "Excursiones y escapadas para cada plan"}</h2>
        <p className="text-gris-claro leading-relaxed mb-6">
          {en
            ? "A private sailing trip works beautifully as a gentle cruise, a couple's escape, a family plan, a birthday, a hen party, a celebration with friends or a company activity. You choose whether you would rather sail further, anchor for a swim or watch the sunset; your skipper adapts the route to the length of the trip and the conditions on the day."
            : "Una salida privada en velero encaja como paseo tranquilo, escapada en pareja, plan familiar, cumpleaños, despedida, celebración con amigos o actividad de empresa. Tú eliges si prefieres navegar más, fondear para bañarte o ver la puesta de sol; el patrón adapta la ruta a la duración y a las condiciones del día."}
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mb-12">
          {planes.map((plan) => (
            <div key={plan} className="bg-white rounded-lg p-5 border border-azul-claro/20 text-azul-oscuro font-semibold">✓ {plan}</div>
          ))}
        </div>

        <h2 className="text-3xl font-bold text-azul-oscuro mb-6">{en ? "Near Cartagena, San Javier and Murcia" : "Cerca de Cartagena, San Javier y Murcia"}</h2>
        {en ? (
          <p className="text-gris-claro leading-relaxed mb-12">
            Boarding is at Puerto Tomás Maestre, in La Manga del Mar Menor. If you are coming from Cartagena, Cabo de Palos, San Javier, Santiago de la Ribera, Los Alcázares, Playa Honda, Los Belones, La Manga Club or Murcia, take a look at our guide to a{" "}
            <Link href="/escapada-velero-cerca-cartagena-san-javier-murcia" className="font-bold text-azul underline underline-offset-4">
              sailing escape near Cartagena, San Javier and Murcia
            </Link>{" "}
            (in Spanish).
          </p>
        ) : (
          <p className="text-gris-claro leading-relaxed mb-12">
            El embarque es en Puerto Tomás Maestre, en La Manga del Mar Menor. Si vienes de Cartagena, Cabo de Palos, San Javier, Santiago de la Ribera, Los Alcázares, Playa Honda, Los Belones, La Manga Club o Murcia, consulta nuestra guía de{" "}
            <Link href="/escapada-velero-cerca-cartagena-san-javier-murcia" className="font-bold text-azul underline underline-offset-4">
              escapada en velero cerca de Cartagena, San Javier y Murcia
            </Link>
            .
          </p>
        )}

        {!en && (
          <section lang="en" className="bg-white rounded-lg p-6 border border-azul-claro/20 mb-12">
            <h2 className="text-2xl font-bold text-azul-oscuro mb-3">Private sailboat charter in La Manga</h2>
            <p className="text-gris-claro leading-relaxed">
              Skippered sailing trips, sunset sailing and private boat trips in the Mar Menor, Murcia.{" "}
              <Link href="/en/private-sailboat-charter-la-manga" hrefLang="en" className="font-bold text-azul underline underline-offset-4">
                See trips and prices in English
              </Link>
              .
            </p>
          </section>
        )}

        {/* CTA */}
        <div className="bg-gradient-to-r from-azul to-azul-claro p-8 rounded-lg text-white text-center">
          <h2 className="text-3xl font-bold mb-3">{en ? "Ready to hire a sailboat in La Manga?" : "¿Listo para el alquiler de velero en La Manga?"}</h2>
          {en ? (
            <p className="mb-6">Check availability, or first look at the <Link href="/en/charter-prices-la-manga" className="font-bold underline underline-offset-4">price of each trip</Link> and the <Link href="/en/sunset-sailing-la-manga" className="font-bold underline underline-offset-4">sunset sailing</Link> page.</p>
          ) : (
            <p className="mb-6">Consulta disponibilidad o revisa primero el <Link href="/precios-charter" className="font-bold underline underline-offset-4">precio de cada salida</Link> y la página del <Link href="/atardecer-velero-la-manga" className="font-bold underline underline-offset-4">atardecer en velero</Link>.</p>
          )}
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

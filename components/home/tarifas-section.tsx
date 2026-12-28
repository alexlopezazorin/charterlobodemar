"use client";
import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { whatsappSalidaUrl, whatsappSalidaUrlEn } from "@/lib/contact";

type Opcion = {
    nombre: string;
    precio: number;
    salida: string;
    horario: string;
    descripcion: string;
};

type Tarifa = {
    temporada: string;
    periodo: string;
    salidaPrivada: string;
    opciones: Opcion[];
};

const tarifasEs: Tarifa[] = [
    {
        temporada: "Temporada Baja",
        periodo: "Del 1 de septiembre al 31 de mayo",
        salidaPrivada: "Salida privada con patrón incluido",
        opciones: [
            { nombre: "Atardecer Lobo de Mar Premium · 3h", precio: 340, salida: "Atardecer Lobo de Mar Premium de 3 horas", horario: "19:00-22:00", descripcion: "Navegación, baño, puesta de sol y regreso disfrutando del skyline iluminado de La Manga." },
            { nombre: "Escapada Katmandú · 4h", precio: 300, salida: "Escapada Katmandú de 4 horas", horario: "10:00-14:00", descripcion: "La escapada perfecta para navegar, bañarte, paddle surf y snorkel." },
            { nombre: "Travesía Lobo de Mar · 6h", precio: 390, salida: "Travesía Lobo de Mar de 6 horas", horario: "Horario a convenir con el cliente", descripcion: "Un destino principal y un fondeo largo, sin prisas." },
            { nombre: "Gran Travesía Lobo de Mar · 8h", precio: 480, salida: "Gran Travesía Lobo de Mar de 8 horas", horario: "Horario a convenir con el cliente", descripcion: "La ruta más completa, con más tiempo de navegación y fondeos." },
        ],
    },
    {
        temporada: "Temporada Alta",
        periodo: "Del 1 de junio al 31 de agosto",
        salidaPrivada: "Salida privada con patrón incluido",
        opciones: [
            { nombre: "Atardecer Lobo de Mar Premium · 3h", precio: 390, salida: "Atardecer Lobo de Mar Premium de 3 horas", horario: "19:00-22:00", descripcion: "Navegación, baño, puesta de sol y regreso disfrutando del skyline iluminado de La Manga." },
            { nombre: "Escapada Katmandú · 4h", precio: 350, salida: "Escapada Katmandú de 4 horas", horario: "10:00-14:00", descripcion: "La escapada perfecta para navegar, bañarte, paddle surf y snorkel." },
            { nombre: "Travesía Lobo de Mar · 6h", precio: 440, salida: "Travesía Lobo de Mar de 6 horas", horario: "Horario a convenir con el cliente", descripcion: "Un destino principal y un fondeo largo, sin prisas." },
            { nombre: "Gran Travesía Lobo de Mar · 8h", precio: 530, salida: "Gran Travesía Lobo de Mar de 8 horas", horario: "Horario a convenir con el cliente", descripcion: "La ruta más completa, con más tiempo de navegación y fondeos." },
        ],
    },
];

const tarifasEn: Tarifa[] = [
    {
        temporada: "Low season",
        periodo: "From 1 September to 31 May",
        salidaPrivada: "Private trip with skipper included",
        opciones: [
            { nombre: "Atardecer Lobo de Mar Premium · 3h", precio: 340, salida: "the Atardecer Lobo de Mar Premium sunset trip (3 hours)", horario: "7:00–10:00 pm", descripcion: "Sailing, a swim, sunset and the return journey enjoying the illuminated skyline of La Manga." },
            { nombre: "Escapada Katmandú · 4h", precio: 300, salida: "the Escapada Katmandú trip (4 hours)", horario: "10:00 am–2:00 pm", descripcion: "The perfect escape to sail, swim, paddle board and snorkel." },
            { nombre: "Travesía Lobo de Mar · 6h", precio: 390, salida: "the Travesía Lobo de Mar voyage (6 hours)", horario: "Time to agree with you", descripcion: "One main destination and a long anchorage, without rushing." },
            { nombre: "Gran Travesía Lobo de Mar · 8h", precio: 480, salida: "the Gran Travesía Lobo de Mar voyage (8 hours)", horario: "Time to agree with you", descripcion: "The most complete route, with more sailing time and more anchorages." },
        ],
    },
    {
        temporada: "High season",
        periodo: "From 1 June to 31 August",
        salidaPrivada: "Private trip with skipper included",
        opciones: [
            { nombre: "Atardecer Lobo de Mar Premium · 3h", precio: 390, salida: "the Atardecer Lobo de Mar Premium sunset trip (3 hours)", horario: "7:00–10:00 pm", descripcion: "Sailing, a swim, sunset and the return journey enjoying the illuminated skyline of La Manga." },
            { nombre: "Escapada Katmandú · 4h", precio: 350, salida: "the Escapada Katmandú trip (4 hours)", horario: "10:00 am–2:00 pm", descripcion: "The perfect escape to sail, swim, paddle board and snorkel." },
            { nombre: "Travesía Lobo de Mar · 6h", precio: 440, salida: "the Travesía Lobo de Mar voyage (6 hours)", horario: "Time to agree with you", descripcion: "One main destination and a long anchorage, without rushing." },
            { nombre: "Gran Travesía Lobo de Mar · 8h", precio: 530, salida: "the Gran Travesía Lobo de Mar voyage (8 hours)", horario: "Time to agree with you", descripcion: "The most complete route, with more sailing time and more anchorages." },
        ],
    },
];

const incluyeEs = ["Patrón profesional", "Seguro de pasajeros", "Paddle surf y colchoneta", "Material de snorkel", "Material de seguridad", "Limpieza final"];
const incluyeEn = ["Professional skipper", "Passenger insurance", "Paddle board and floating mat", "Snorkelling gear", "Safety equipment", "Final cleaning"];

export default function TarifasSection({ lang = "es" }: { lang?: "es" | "en" }) {
    const en = lang === "en";
    const tarifas = en ? tarifasEn : tarifasEs;
    const incluye = en ? incluyeEn : incluyeEs;
    const scrollRef = useRef<HTMLDivElement>(null);
    const sectionRef = useRef<HTMLElement>(null);
    const hintDoneRef = useRef(false);
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        const scrollEl = scrollRef.current;
        const sectionEl = sectionRef.current;
        if (!scrollEl || !sectionEl) return;

        const sectionObserver = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && !hintDoneRef.current && scrollEl.scrollWidth > scrollEl.clientWidth) {
                    hintDoneRef.current = true;
                    setTimeout(() => {
                        scrollEl.style.scrollSnapType = "none";
                        scrollEl.scrollTo({ left: 120, behavior: "smooth" });
                        setTimeout(() => {
                            scrollEl.scrollTo({ left: 0, behavior: "smooth" });
                            setTimeout(() => { scrollEl.style.scrollSnapType = ""; }, 500);
                        }, 700);
                    }, 1000);
                }
            },
            { threshold: 0.6 }
        );
        sectionObserver.observe(sectionEl);

        const handleScroll = () => {
            setActiveIndex(scrollEl.scrollLeft > scrollEl.clientWidth / 2 ? 1 : 0);
        };
        scrollEl.addEventListener("scroll", handleScroll, { passive: true });

        return () => {
            sectionObserver.disconnect();
            scrollEl.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return (
        <section ref={sectionRef} id="tarifas" className="scroll-mt-[88px] md:scroll-mt-28 py-16 px-4">
            <div className="max-w-5xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-azul-oscuro text-4xl font-bold mb-3">{en ? "Skippered sailboat rates" : "Tarifas del velero con patrón"}</h2>
                    {en ? (
                        <>
                            <p className="text-gris-claro">The total price includes <strong>boat hire + skipper + fuel (up to 2 hours of sailing) + final cleaning</strong>.</p>
                            <p className="text-gris-claro"><span className="font-bold">Would you like a tailor-made trip? Just ask us</span>, with no obligation, and we will plan it together.</p>
                        </>
                    ) : (
                        <>
                            <p className="text-gris-claro">El precio total incluye <strong>alquiler de la embarcación + patrón + combustible (hasta 2h de navegación) + limpieza final</strong>.</p>
                            <p className="text-gris-claro"><span className="font-bold">¿Quieres una Salida a Medida? Pregúntanos</span> sin ningún tipo de compromiso y lo planificamos juntos.</p>
                        </>
                    )}
                </div>

                <div ref={scrollRef} className="no-scrollbar flex overflow-x-auto snap-x snap-mandatory gap-8 md:overflow-x-visible md:justify-center">
                    {tarifas.map((tarifa, tarifaIndex) => (
                        <div key={tarifa.temporada} className="snap-start shrink-0 w-full md:w-auto md:flex-1 bg-white rounded-3xl p-8 flex flex-col gap-6">
                            <div className="text-center">
                                <h3 className="text-azul-oscuro text-2xl font-bold">{tarifa.temporada}</h3>
                                <p className="text-gris-claro text-sm mt-1">{tarifa.periodo}</p>
                                <p className="text-gris-claro text-sm mt-1">{tarifa.salidaPrivada}</p>
                            </div>

                            <div className="flex flex-col divide-y divide-gray-100">
                                {tarifa.opciones.map((opcion) => (
                                    <div key={opcion.nombre} className="py-4 flex flex-col gap-1">
                                        <div className="flex justify-between items-start gap-3">
                                            {opcion.nombre.startsWith("Atardecer") ? (
                                                <Link href={en ? "/en/sunset-sailing-la-manga" : "/atardecer-velero-la-manga"} className="text-azul-oscuro font-semibold underline decoration-azul-claro underline-offset-4 hover:text-azul">
                                                    {opcion.nombre}
                                                </Link>
                                            ) : (
                                                <span className="text-azul-oscuro font-semibold">{opcion.nombre}</span>
                                            )}
                                            <span className="text-right">
                                                <span className="block text-acento font-bold text-lg">{opcion.precio} €</span>
                                                <span className="block text-gris-claro text-xs">{en ? "total price" : "precio total"}</span>
                                            </span>
                                        </div>
                                        <p className="text-gris-claro text-sm">{opcion.horario}</p>
                                        <p className="text-gris-claro text-sm">{opcion.descripcion}</p>
                                        <a
                                            href={en ? whatsappSalidaUrlEn(opcion.salida, tarifaIndex === 0 ? "low" : "high") : whatsappSalidaUrl(opcion.salida, tarifa.temporada)}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="mt-2 inline-flex w-fit items-center rounded-full border border-azul-oscuro px-4 py-2 text-sm font-bold text-azul-oscuro transition-colors hover:bg-azul-oscuro hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-azul-claro"
                                            aria-label={en ? `Check availability for ${opcion.nombre} in ${tarifa.temporada.toLowerCase()}` : `Consultar disponibilidad para ${opcion.nombre} en ${tarifa.temporada.toLowerCase()}`}
                                        >
                                            {en ? "Check this trip" : "Consultar esta salida"}
                                        </a>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-auto rounded-2xl bg-azul-claro-fondo p-4 text-sm text-gris-claro">
                                <p className="font-bold text-azul-oscuro mb-2">{en ? "Included" : "Incluye"}</p>
                                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1">
                                    {incluye.map((item) => (
                                        <li key={item}>✓ {item}</li>
                                    ))}
                                </ul>
                                <p className="mt-2 text-xs">{en ? "Fuel for up to 2 hours of sailing." : "Combustible hasta 2h de navegación."}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="flex justify-center gap-2 mt-6 md:hidden">
                    {tarifas.map((_, i) => (
                        <div
                            key={i}
                            className={`rounded-full transition-all duration-300 ${
                                activeIndex === i ? "w-5 h-2 bg-azul-oscuro" : "w-2 h-2 bg-gray-300"
                            }`}
                        > </div>
                    ))}
                </div>

                <div className="mt-10 rounded-3xl bg-white p-6 md:p-8">
                    <h3 className="text-azul-oscuro text-2xl font-bold text-center mb-6">{en ? "Booking is this easy" : "Reservar es así de fácil"}</h3>
                    <ol className="grid gap-5 md:grid-cols-3 text-center">
                        {en ? (
                            <>
                                <li><span className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-acento font-bold text-white">1</span><p className="font-bold text-azul-oscuro">Check availability</p><p className="text-sm text-gris-claro mt-1">Tell us the date, the trip and how many people are in your group.</p></li>
                                <li><span className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-acento font-bold text-white">2</span><p className="font-bold text-azul-oscuro">Confirm your date</p><p className="text-sm text-gris-claro mt-1">We will confirm your booking and the next steps.</p></li>
                                <li><span className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-acento font-bold text-white">3</span><p className="font-bold text-azul-oscuro">Receive the details</p><p className="text-sm text-gris-claro mt-1">We will send you the exact meeting point and how to prepare for boarding.</p></li>
                            </>
                        ) : (
                            <>
                                <li><span className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-acento font-bold text-white">1</span><p className="font-bold text-azul-oscuro">Consulta disponibilidad</p><p className="text-sm text-gris-claro mt-1">Indícanos la fecha, la salida y cuántas personas sois.</p></li>
                                <li><span className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-acento font-bold text-white">2</span><p className="font-bold text-azul-oscuro">Confirma tu fecha</p><p className="text-sm text-gris-claro mt-1">Te confirmaremos la reserva y los siguientes pasos.</p></li>
                                <li><span className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-acento font-bold text-white">3</span><p className="font-bold text-azul-oscuro">Recibe las indicaciones</p><p className="text-sm text-gris-claro mt-1">Te enviaremos la ubicación exacta y cómo preparar el embarque.</p></li>
                            </>
                        )}
                    </ol>
                    <p className="text-center mt-6"><Link href={en ? "/en/charter-prices-la-manga" : "/precios-charter"} className="font-bold text-azul hover:text-azul-oscuro underline underline-offset-4">{en ? "See sailboat charter prices in La Manga →" : "Ver precios del alquiler de velero en La Manga →"}</Link></p>
                </div>

                <p className="text-gris-claro text-sm text-center mt-8">{en
                    ? "Cancellation policy: 100% of the deposit is refunded if you cancel more than 5 days before the trip, 50% if you cancel between 4 and 2 days before, and 0% if you cancel the day before or on the day of the trip."
                    : "Política de cancelación: se devuelve el 100% de la señal si se cancela antes de 5 días de la salida, el 50% si se cancela entre 4 y 2 días antes, y el 0% si se cancela el día de antes o el mismo día de la salida."}</p>
            </div>
        </section>
    );
}

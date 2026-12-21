"use client";
import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { whatsappSalidaUrl } from "@/lib/contact";

const tarifas = [
    {
        temporada: "Temporada Baja",
        periodo: "Del 1 de septiembre al 31 de mayo",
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
        opciones: [
            { nombre: "Atardecer Lobo de Mar Premium · 3h", precio: 390, salida: "Atardecer Lobo de Mar Premium de 3 horas", horario: "19:00-22:00", descripcion: "Navegación, baño, puesta de sol y regreso disfrutando del skyline iluminado de La Manga." },
            { nombre: "Escapada Katmandú · 4h", precio: 350, salida: "Escapada Katmandú de 4 horas", horario: "10:00-14:00", descripcion: "La escapada perfecta para navegar, bañarte, paddle surf y snorkel." },
            { nombre: "Travesía Lobo de Mar · 6h", precio: 440, salida: "Travesía Lobo de Mar de 6 horas", horario: "Horario a convenir con el cliente", descripcion: "Un destino principal y un fondeo largo, sin prisas." },
            { nombre: "Gran Travesía Lobo de Mar · 8h", precio: 530, salida: "Gran Travesía Lobo de Mar de 8 horas", horario: "Horario a convenir con el cliente", descripcion: "La ruta más completa, con más tiempo de navegación y fondeos." },
        ],
    },
];

export default function TarifasSection() {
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
                    <h2 className="text-azul-oscuro text-4xl font-bold mb-3">Tarifas del velero con patrón</h2>
                    <p className="text-gris-claro">El precio total incluye <strong>alquiler de la embarcación + patrón + combustible (hasta 2h de navegación) + limpieza final</strong>.</p>
                    <p className="text-gris-claro"><span className="font-bold">¿Quieres una Salida a Medida? Pregúntanos</span> sin ningún tipo de compromiso y lo planificamos juntos.</p>
                </div>

                <div ref={scrollRef} className="no-scrollbar flex overflow-x-auto snap-x snap-mandatory gap-8 md:overflow-x-visible md:justify-center">
                    {tarifas.map((tarifa) => (
                        <div key={tarifa.temporada} className="snap-start shrink-0 w-full md:w-auto md:flex-1 bg-white rounded-3xl p-8 flex flex-col gap-6">
                            <div className="text-center">
                                <h3 className="text-azul-oscuro text-2xl font-bold">{tarifa.temporada}</h3>
                                <p className="text-gris-claro text-sm mt-1">{tarifa.periodo}</p>
                                <p className="text-gris-claro text-sm mt-1">Salida privada con patrón incluido</p>
                            </div>

                            <div className="flex flex-col divide-y divide-gray-100">
                                {tarifa.opciones.map((opcion) => (
                                    <div key={opcion.nombre} className="py-4 flex flex-col gap-1">
                                        <div className="flex justify-between items-start gap-3">
                                            {opcion.nombre.startsWith("Atardecer") ? (
                                                <Link href="/atardecer-velero-la-manga" className="text-azul-oscuro font-semibold underline decoration-azul-claro underline-offset-4 hover:text-azul">
                                                    {opcion.nombre}
                                                </Link>
                                            ) : (
                                                <span className="text-azul-oscuro font-semibold">{opcion.nombre}</span>
                                            )}
                                            <span className="text-right">
                                                <span className="block text-acento font-bold text-lg">{opcion.precio} €</span>
                                                <span className="block text-gris-claro text-xs">precio total</span>
                                            </span>
                                        </div>
                                        <p className="text-gris-claro text-sm">{opcion.horario}</p>
                                        <p className="text-gris-claro text-sm">{opcion.descripcion}</p>
                                        <a
                                            href={whatsappSalidaUrl(opcion.salida, tarifa.temporada)}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="mt-2 inline-flex w-fit items-center rounded-full border border-azul-oscuro px-4 py-2 text-sm font-bold text-azul-oscuro transition-colors hover:bg-azul-oscuro hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-azul-claro"
                                            aria-label={`Consultar disponibilidad para ${opcion.nombre} en ${tarifa.temporada.toLowerCase()}`}
                                        >
                                            Consultar esta salida
                                        </a>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-auto rounded-2xl bg-azul-claro-fondo p-4 text-sm text-gris-claro">
                                <p className="font-bold text-azul-oscuro mb-2">Incluye</p>
                                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1">
                                    <li>✓ Patrón profesional</li>
                                    <li>✓ Seguro de pasajeros</li>
                                    <li>✓ Paddle surf y colchoneta</li>
                                    <li>✓ Material de snorkel</li>
                                    <li>✓ Material de seguridad</li>
                                    <li>✓ Limpieza final</li>
                                </ul>
                                <p className="mt-2 text-xs">Combustible hasta 2h de navegación.</p>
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
                    <h3 className="text-azul-oscuro text-2xl font-bold text-center mb-6">Reservar es así de fácil</h3>
                    <ol className="grid gap-5 md:grid-cols-3 text-center">
                        <li><span className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-acento font-bold text-white">1</span><p className="font-bold text-azul-oscuro">Consulta disponibilidad</p><p className="text-sm text-gris-claro mt-1">Indícanos la fecha, la salida y cuántas personas sois.</p></li>
                        <li><span className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-acento font-bold text-white">2</span><p className="font-bold text-azul-oscuro">Confirma tu fecha</p><p className="text-sm text-gris-claro mt-1">Te confirmaremos la reserva y los siguientes pasos.</p></li>
                        <li><span className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-acento font-bold text-white">3</span><p className="font-bold text-azul-oscuro">Recibe las indicaciones</p><p className="text-sm text-gris-claro mt-1">Te enviaremos la ubicación exacta y cómo preparar el embarque.</p></li>
                    </ol>
                    <p className="text-center mt-6"><Link href="/precios-charter" className="font-bold text-azul hover:text-azul-oscuro underline underline-offset-4">Ver precios del alquiler de velero en La Manga →</Link></p>
                </div>

                <p className="text-gris-claro text-sm text-center mt-8">Política de cancelación: se devuelve el 100% de la señal si se cancela antes de 5 días de la salida, el 50% si se cancela entre 4 y 2 días antes, y el 0% si se cancela el día de antes o el mismo día de la salida.</p>
            </div>
        </section>
    );
}

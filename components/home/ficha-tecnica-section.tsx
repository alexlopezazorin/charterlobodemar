import Image from "next/image";

const fichatecnicaEs = [
    { src: "/home/ficha-tecnica/eslora.png", alt: "eslora", label1: "Eslora", label2: "11,99m" },
    { src: "/home/ficha-tecnica/manga.png", alt: "manga", label1: "Manga", label2: "3,49m" },
    { src: "/home/ficha-tecnica/baños.png", alt: "baños", label1: "Baños", label2: "2" },
    { src: "/home/ficha-tecnica/tipo_de_alquiler.png", alt: "tipo de alquiler", label1: "Tipo de alquiler", label2: "Con patrón" },
    { src: "/home/ficha-tecnica/camarotes.png", alt: "camarotes", label1: "Camarotes", label2: "2 dobles + 2 camas en salón" },
    { src: "/home/ficha-tecnica/cocina.png", alt: "cocina", label1: "Cocina", label2: "Gas butano y horno" },
    { src: "/home/ficha-tecnica/tecnologia_a_bordo.png", alt: "tecnología a bordo", label1: "Tecnología", label2: "Plotter, equipo de viento, sonda" },
    { src: "/home/ficha-tecnica/solarium.png", alt: "solarium", label1: "Solárium", label2: "Amplio solárium/cama en proa con colchonetas" },
    { src: "/home/ficha-tecnica/plataforma_de_baño.png", alt: "plataforma de baño", label1: "Plataforma de baño", label2: "Plataforma con escalera de baño" },
    { src: "/home/ficha-tecnica/equipamientos_adicionales.png", alt: "equipamientos adicionales", label1: "Equipamiento extra", label2: "Tabla Paddlesurf y equipos de snorkel" },
    { src: "/home/ficha-tecnica/salida.png", alt: "salida", label1: "Salida desde", label2: "Puerto Tomás Maestre" },
    { src: "/home/ficha-tecnica/motores.png", alt: "motores", label1: "Motor", label2: "1 motor Perkins 50cv" },
    { src: "/home/ficha-tecnica/año_de_construccion.png", alt: "año de construcción", label1: "Año de construcción", label2: "1989" },
    { src: "/home/ficha-tecnica/deposito_de_combustible.png", alt: "depósito de combustible", label1: "Depósito de combustible", label2: "200L" },
    { src: "/home/ficha-tecnica/deposito_agua.png", alt: "depósito de agua", label1: "Depósito de agua", label2: "2 x 150L" },
];

const fichatecnicaEn = [
    { src: "/home/ficha-tecnica/eslora.png", alt: "length", label1: "Length", label2: "11.99 m" },
    { src: "/home/ficha-tecnica/manga.png", alt: "beam", label1: "Beam", label2: "3.49 m" },
    { src: "/home/ficha-tecnica/baños.png", alt: "bathrooms", label1: "Bathrooms", label2: "2" },
    { src: "/home/ficha-tecnica/tipo_de_alquiler.png", alt: "charter type", label1: "Charter type", label2: "With skipper" },
    { src: "/home/ficha-tecnica/camarotes.png", alt: "cabins", label1: "Cabins", label2: "2 doubles + 2 berths in the saloon" },
    { src: "/home/ficha-tecnica/cocina.png", alt: "galley", label1: "Galley", label2: "Butane gas hob and oven" },
    { src: "/home/ficha-tecnica/tecnologia_a_bordo.png", alt: "technology on board", label1: "Technology", label2: "Plotter, wind instruments, depth sounder" },
    { src: "/home/ficha-tecnica/solarium.png", alt: "sun deck", label1: "Sun deck", label2: "Large sun deck / sun pad on the bow with cushions" },
    { src: "/home/ficha-tecnica/plataforma_de_baño.png", alt: "bathing platform", label1: "Bathing platform", label2: "Platform with swimming ladder" },
    { src: "/home/ficha-tecnica/equipamientos_adicionales.png", alt: "extra equipment", label1: "Extra equipment", label2: "Paddle board and snorkelling gear" },
    { src: "/home/ficha-tecnica/salida.png", alt: "departure", label1: "Departs from", label2: "Puerto Tomás Maestre" },
    { src: "/home/ficha-tecnica/motores.png", alt: "engine", label1: "Engine", label2: "1 Perkins engine, 50 hp" },
    { src: "/home/ficha-tecnica/año_de_construccion.png", alt: "year built", label1: "Year built", label2: "1989" },
    { src: "/home/ficha-tecnica/deposito_de_combustible.png", alt: "fuel tank", label1: "Fuel tank", label2: "200 L" },
    { src: "/home/ficha-tecnica/deposito_agua.png", alt: "water tanks", label1: "Water tanks", label2: "2 x 150 L" },
];

export default function FichaTecnicaSection({ lang = "es" }: { lang?: "es" | "en" }) {
    const en = lang === "en";
    const fichatecnica = en ? fichatecnicaEn : fichatecnicaEs;
    return (
        <section id="ficha-tecnica" className="scroll-mt-[88px] md:scroll-mt-28 py-16 px-4">
            <div className="max-w-5xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-azul-oscuro text-4xl font-bold mb-3">{en ? "Technical specifications" : "Ficha Técnica"}</h2>
                    <p className="text-gris-claro">{en ? "Combines luxury, comfort and safety." : "Combina lujo, confort y seguridad."}</p>
                    <p className="text-gris-claro">{en ? "Private day trips from Puerto Tomás Maestre, skipper included." : "Salidas privadas de día desde Puerto Tomás Maestre, con patrón incluido."}</p>
                </div>

                <div className="grid grid-cols-3 md:grid-cols-4 gap-x-4 gap-y-6 md:gap-x-8 md:gap-y-12">
                    {fichatecnica.map((servicio) => (
                        <div key={servicio.alt} className={`servicio-card bg-white rounded-2xl p-6 flex-col items-center text-center gap-4 hover:-translate-y-0.5 transition-transform duration-300 ${'flex'}`}>
                            <Image src={servicio.src} alt={servicio.alt} width={96} height={96} loading="lazy" className="w-24 h-24 object-contain" />
                            <div className="flex flex-col gap-1">
                                <p className="text-azul-oscuro font-bold text-sm md:text-base">{servicio.label1}</p>
                                <p className="text-gris-claro text-sm md:text-base">{servicio.label2}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

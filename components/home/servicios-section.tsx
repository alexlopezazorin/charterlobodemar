import Image from "next/image";

const serviciosIncluidosEs = [
    { src: "/home/servicios-incluidos/patron.png", alt: "Patrón profesional", label: "Patrón profesional", info: "Más de 10 años de experiencia" },
    { src: "/home/servicios-incluidos/material_de_seguridad.png", alt: "Material de seguridad", label: "Material de Seguridad", info: "Material de seguridad a bordo" },
    { src: "/home/servicios-incluidos/seguro_de_pasajeros.png", alt: "Seguro de pasajeros", label: "Seguro de pasajeros", info: "Seguro incluido en el precio" },
    { src: "/home/servicios-incluidos/chalecos.png", alt: "Chalecos salvavidas", label: "Chalecos salvavidas", info: "Tallas para niños 10-15kg y 15-40kg" },
    { src: "/home/servicios-incluidos/paddlesurf.png", alt: "Paddle surf", label: "Paddle surf", info: "Tabla incluida en la salida" },
    { src: "/home/servicios-incluidos/paddlesurf.png", alt: "Colchoneta para el baño", label: "Colchoneta", info: "Incluida para el baño durante el fondeo" },
    { src: "/home/servicios-incluidos/snorkel.png", alt: "Snorkel", label: "Snorkel", info: "Material de snorkel incluido" },
    { src: "/home/servicios-incluidos/preparacion.png", alt: "Limpieza final", label: "Limpieza final", info: "Incluida en el precio" },
];

const serviciosIncluidosEn = [
    { src: "/home/servicios-incluidos/patron.png", alt: "Professional skipper", label: "Professional skipper", info: "Over 10 years of experience" },
    { src: "/home/servicios-incluidos/material_de_seguridad.png", alt: "Safety equipment", label: "Safety equipment", info: "Safety equipment on board" },
    { src: "/home/servicios-incluidos/seguro_de_pasajeros.png", alt: "Passenger insurance", label: "Passenger insurance", info: "Insurance included in the price" },
    { src: "/home/servicios-incluidos/chalecos.png", alt: "Life jackets", label: "Life jackets", info: "Children's sizes 10–15 kg and 15–40 kg" },
    { src: "/home/servicios-incluidos/paddlesurf.png", alt: "Paddle boarding", label: "Paddle boarding", info: "Board included on the trip" },
    { src: "/home/servicios-incluidos/paddlesurf.png", alt: "Floating mat for swimming", label: "Floating mat", info: "Included for swimming while at anchor" },
    { src: "/home/servicios-incluidos/snorkel.png", alt: "Snorkelling", label: "Snorkelling", info: "Snorkelling gear included" },
    { src: "/home/servicios-incluidos/preparacion.png", alt: "Final cleaning", label: "Final cleaning", info: "Included in the price" },
];

export default function ServiciosSection({ lang = "es" }: { lang?: "es" | "en" }) {
    const en = lang === "en";
    const serviciosIncluidos = en ? serviciosIncluidosEn : serviciosIncluidosEs;
    return (
        <section id="servicios-incluidos" className="py-16 px-4">
            <div className="max-w-3xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-azul-oscuro text-4xl font-bold">{en ? "What's included in your sailing trip" : "Qué incluye la salida en velero"}</h2>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
                    {serviciosIncluidos.map((servicio) => (
                        <div key={servicio.alt} className="servicio-card bg-white rounded-2xl p-6 flex flex-col items-center text-center gap-3 hover:-translate-y-0.5 transition-transform duration-300">
                            <Image src={servicio.src} alt={servicio.alt} width={96} height={96} loading="lazy" className="w-24 h-24 object-contain" />
                            <div><p className="text-azul-oscuro font-semibold">{servicio.label}</p><p className="text-gris-claro text-sm mt-1">{servicio.info}</p></div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

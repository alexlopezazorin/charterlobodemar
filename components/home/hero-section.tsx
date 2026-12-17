import { whatsappUrl } from "@/lib/contact";

export default function HeroSection() {
    return (
        <section id="inicio" className="scroll-mt-[88px] md:scroll-mt-28 relative min-h-screen -mt-[88px] md:-mt-28 flex items-center justify-center overflow-hidden">
            <img src="/home/hero-section/hero.png" alt="Katmandú navegando por La Manga" className="absolute inset-0 w-full h-full object-cover object-center" />
            <div className="absolute inset-0 bg-gradient-to-b from-azul-oscuro/55 via-gray-900/25 to-gray-900/45" />

            <div className="relative z-10 text-center text-white px-6 pt-24 pb-20 md:pt-32 max-w-4xl mx-auto">
                <p className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-sm border border-white/35 px-4 py-2 text-sm md:text-base font-bold shadow-lg mb-6">
                    <span aria-hidden="true" className="text-acento">★</span>
                    Desde 200 € por barco · 5,0 en Google
                </p>
                <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 leading-tight drop-shadow-lg">
                    Velero privado con patrón en <span className="text-acento">La Manga</span>
                </h1>
                <p className="text-lg md:text-2xl max-w-2xl mx-auto mb-10 leading-relaxed drop-shadow">
                    Salidas para hasta <strong>6 personas</strong> desde Puerto Tomás Maestre, con paddle surf, snorkel y baños en el Mar Menor y el Mediterráneo.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <a
                        href={whatsappUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto bg-acento hover:bg-acento/90 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/70 text-white font-bold px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg"
                    >
                        Consultar disponibilidad
                    </a>
                    <a
                        href="#tarifas"
                        className="w-full sm:w-auto bg-white text-gris-oscuro font-bold px-8 py-4 rounded-full transition-all duration-300 hover:bg-white/90 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-acento/70 hover:scale-105"
                    >
                        Ver tarifas
                    </a>
                </div>
            </div>

            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-0.5 text-white animate-bounce" aria-hidden="true">
                <span className="text-xs font-bold tracking-widest uppercase">Descubrir</span>
                <svg width="24" height="24" viewBox="0 0 20 20" fill="none">
                    <path d="M4 7L10 13L16 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
            </div>
        </section>
    );
}

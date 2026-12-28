import HeroSection from "./hero-section";
import InfoSection from "./info-section";
import InstagramSection from "./instagram-section";
import LaMangaSection from "./lamanga-section";
import TarifasSection from "./tarifas-section";
import ServiciosSection from "./servicios-section";
import FichaTecnicaSection from "./ficha-tecnica-section";
import OpinionesSection from "./opiniones-section";

export default function HomePage({ lang = "es" }: { lang?: "es" | "en" }) {
    return (
        <div className="bg-gradient-to-b from-azul-claro-fondo to-white">
            <HeroSection lang={lang} />

            <InfoSection lang={lang} />

            <InstagramSection lang={lang} />
            <TarifasSection lang={lang} />
            <ServiciosSection lang={lang} />
            <LaMangaSection lang={lang} />
            <FichaTecnicaSection lang={lang} />

            <OpinionesSection lang={lang} />
        </div>
    );
}

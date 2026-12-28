import Link from "next/link";

export default function LaMangaSection({ lang = "es" }: { lang?: "es" | "en" }) {
    const en = lang === "en";
    return (
        <section
            id="la-manga"
            className="scroll-mt-[88px] md:scroll-mt-28 py-20"
        >
            <div className="max-w-2xl mx-auto text-center px-6">
                <h2 className="text-azul-oscuro text-4xl font-bold mb-6">
                    {en ? "What to see in La Manga del Mar Menor from the sea" : "Qué ver en La Manga del Mar Menor desde el mar"}
                </h2>
                <p className="text-gris-claro text-lg leading-relaxed mb-4">
                    {en
                        ? "La Manga separates the Mar Menor from the Mediterranean and offers wonderfully varied sailing among anchorages, islands, coves and the coastline skyline."
                        : "La Manga separa el Mar Menor del Mediterráneo y ofrece una navegación muy variada entre fondeos, islas, calas y el skyline de la costa."}
                </p>
                <p className="text-gris-claro text-lg leading-relaxed mb-10">
                    {en
                        ? "Aboard Katmandú, the route adapts to the length of your trip and the conditions on the day, with time to sail, swim and enjoy paddle boarding and snorkelling."
                        : "A bordo del Katmandú, la ruta se adapta a la duración de la salida y a las condiciones del día, con tiempo para navegar, bañarse y disfrutar del paddle surf y el snorkel."}
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <Link href="/la-manga" className="inline-flex justify-center items-center gap-2 bg-azul text-white font-semibold px-8 py-3 rounded-full hover:bg-azul-oscuro transition-colors duration-300">
                        {en ? "Destinations in La Manga" : "Destinos en La Manga"} <span aria-hidden="true">→</span>
                    </Link>
                    <Link href="/snorkel-velero-lamanga" className="inline-flex justify-center items-center gap-2 border-2 border-azul text-azul font-semibold px-8 py-3 rounded-full hover:bg-azul hover:text-white transition-colors duration-300">
                        {en ? "Snorkelling by sailboat" : "Snorkel en velero"}
                    </Link>
                    <Link href={en ? "/en/sunset-sailing-la-manga" : "/atardecer-velero-la-manga"} className="inline-flex justify-center items-center gap-2 border-2 border-azul text-azul font-semibold px-8 py-3 rounded-full hover:bg-azul hover:text-white transition-colors duration-300">
                        {en ? "Sunset sailing" : "Atardecer en velero"}
                    </Link>
                </div>
            </div>
        </section>
    );
}

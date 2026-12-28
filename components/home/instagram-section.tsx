"use client";
import Image from "next/image";
import { useRef, useState, useEffect } from "react";

const images = [
    { src: "/home/instagram/1.png", alt: "Salida en velero con Lobo de Mar Charter en La Manga, foto 1 de Instagram" },
    { src: "/home/instagram/2.png", alt: "Salida en velero con Lobo de Mar Charter en La Manga, foto 2 de Instagram" },
    { src: "/home/instagram/3.png", alt: "Salida en velero con Lobo de Mar Charter en La Manga, foto 3 de Instagram" },
    { src: "/home/instagram/4.png", alt: "Salida en velero con Lobo de Mar Charter en La Manga, foto 4 de Instagram" },
    { src: "/home/instagram/5.png", alt: "Salida en velero con Lobo de Mar Charter en La Manga, foto 5 de Instagram" },
    { src: "/home/instagram/6.png", alt: "Salida en velero con Lobo de Mar Charter en La Manga, foto 6 de Instagram" },
    { src: "/home/instagram/7.png", alt: "Salida en velero con Lobo de Mar Charter en La Manga, foto 7 de Instagram" },
    { src: "/home/instagram/8.png", alt: "Salida en velero con Lobo de Mar Charter en La Manga, foto 8 de Instagram" },
    { src: "/home/instagram/9.png", alt: "Salida en velero con Lobo de Mar Charter en La Manga, foto 9 de Instagram" },
    { src: "/home/instagram/10.png", alt: "Salida en velero con Lobo de Mar Charter en La Manga, foto 10 de Instagram" },
    { src: "/home/instagram/11.png", alt: "Salida en velero con Lobo de Mar Charter en La Manga, foto 11 de Instagram" },
    { src: "/home/instagram/12.svg", alt: "Grupo disfrutando en velero con Lobo de Mar Charter en La Manga" },
    { src: "/home/instagram/13.svg", alt: "Grupo disfrutando en velero con Lobo de Mar Charter en La Manga" },
    { src: "/home/instagram/14.svg", alt: "Grupo disfrutando en velero con Lobo de Mar Charter en La Manga" },
    { src: "/home/instagram/15.svg", alt: "Grupo disfrutando en velero con Lobo de Mar Charter en La Manga" },
    { src: "/home/instagram/16.svg", alt: "Grupo disfrutando en velero con Lobo de Mar Charter en La Manga" },
    { src: "/home/instagram/17.svg", alt: "Grupo disfrutando en velero con Lobo de Mar Charter en La Manga" },
    { src: "/home/instagram/18.svg", alt: "Grupo disfrutando en velero con Lobo de Mar Charter en La Manga" },
    { src: "/home/instagram/19.svg", alt: "Grupo disfrutando en velero con Lobo de Mar Charter en La Manga" },
    { src: "/home/instagram/20.svg", alt: "Grupo disfrutando en velero con Lobo de Mar Charter en La Manga" },
];

const ROTATIONS = [-2.5, 1.8, -1.2, 2.2, -1.8, 1.2, -2.0, 1.5, -2.3, 1.6, -1.0, 2.0, -1.5, 1.3, -2.1, 1.7, -1.1, 2.3, -1.7, 1.4];

export default function InstagramSection({ lang = "es" }: { lang?: "es" | "en" }) {
    const en = lang === "en";
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

    const modalSwipeX = useRef(0);

    const onModalTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
        modalSwipeX.current = e.touches[0].clientX;
        e.stopPropagation();
    };

    const onModalTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
        const dx = modalSwipeX.current - e.changedTouches[0].clientX;
        if (Math.abs(dx) > 50) {
            setSelectedIndex(prev => {
                if (prev === null) return null;
                return dx > 0
                    ? (prev + 1) % images.length
                    : (prev - 1 + images.length) % images.length;
            });
        }
        e.stopPropagation();
    };

    useEffect(() => {
        if (selectedIndex === null) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "ArrowRight") setSelectedIndex(p => p !== null ? (p + 1) % images.length : null);
            else if (e.key === "ArrowLeft") setSelectedIndex(p => p !== null ? (p - 1 + images.length) % images.length : null);
            else if (e.key === "Escape") setSelectedIndex(null);
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [selectedIndex]);

    const rows = [
        images.filter((_, i) => i % 2 === 0).map((image, i) => ({ image, index: i * 2 })),
        images.filter((_, i) => i % 2 === 1).map((image, i) => ({ image, index: i * 2 + 1 })),
    ];

    return (
        <section id="instagram" className="scroll-mt-[88px] md:scroll-mt-28 py-16">
            <div className="max-w-3xl mx-auto text-center px-4 mb-10">
                <div className="flex items-center justify-center gap-3 mb-2">
                    <svg width="36" height="36" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                        <defs>
                            <linearGradient id="ig-grad" x1="0" y1="32" x2="32" y2="0" gradientUnits="userSpaceOnUse">
                                <stop offset="0%" stopColor="#f9ce34"/>
                                <stop offset="35%" stopColor="#ee2a7b"/>
                                <stop offset="100%" stopColor="#6228d7"/>
                            </linearGradient>
                        </defs>
                        <rect width="32" height="32" rx="8" fill="url(#ig-grad)"/>
                        <path fill="white" d="M22.3,8.4c-0.8,0-1.4,0.6-1.4,1.4c0,0.8,0.6,1.4,1.4,1.4c0.8,0,1.4-0.6,1.4-1.4C23.7,9,23.1,8.4,22.3,8.4z"/>
                        <path fill="white" d="M16,10.2c-3.3,0-5.9,2.7-5.9,5.9s2.7,5.9,5.9,5.9s5.9-2.7,5.9-5.9S19.3,10.2,16,10.2z M16,19.9c-2.1,0-3.8-1.7-3.8-3.8c0-2.1,1.7-3.8,3.8-3.8c2.1,0,3.8,1.7,3.8,3.8C19.8,18.2,18.1,19.9,16,19.9z"/>
                        <path fill="white" d="M20.8,4h-9.5C7.2,4,4,7.2,4,11.2v9.5c0,4,3.2,7.2,7.2,7.2h9.5c4,0,7.2-3.2,7.2-7.2v-9.5C28,7.2,24.8,4,20.8,4z M25.7,20.8c0,2.7-2.2,5-5,5h-9.5c-2.7,0-5-2.2-5-5v-9.5c0-2.7,2.2-5,5-5h9.5c2.7,0,5,2.2,5,5V20.8z"/>
                    </svg>
                    <h2 className="text-azul-oscuro text-4xl font-bold">Instagram</h2>
                </div>
                <p className="text-gris-claro">
                    {en ? "Follow us on" : "Síguenos en"}{" "}
                    <a
                        href="https://www.instagram.com/charterlobodemar/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-acento font-bold inline-block transition-transform duration-200 hover:-translate-y-0.5"
                    >
                        @charterlobodemar
                    </a>{" "}
                    {en ? "to discover our voyages, news and giveaways." : "para descubrir nuestras travesías, novedades y sorteos."}
                </p>
            </div>

            {/* Carousel: dos filas en sentidos opuestos, como las reseñas */}
            <style>{`
                @keyframes instagram-row-left { from { transform: translateX(0); } to { transform: translateX(-50%); } }
                @keyframes instagram-row-right { from { transform: translateX(-50%); } to { transform: translateX(0); } }
                .instagram-row { animation: instagram-row-left 70s linear infinite; }
                .instagram-row-reverse { animation: instagram-row-right 70s linear infinite; }
                .instagram-rows:hover .instagram-row,
                .instagram-rows:focus-within .instagram-row { animation-play-state: paused; }
                @media (prefers-reduced-motion: reduce) {
                    .instagram-row { animation: none; }
                }
            `}</style>
            <div className="instagram-rows relative space-y-2 overflow-hidden py-2">
                {rows.map((row, rowIndex) => (
                    <div key={rowIndex} className="overflow-hidden">
                        <div
                            className={`flex gap-6 py-5 px-3 ${rowIndex === 1 ? "instagram-row instagram-row-reverse" : "instagram-row"}`}
                            style={{ width: "max-content" }}
                        >
                            {[...row, ...row].map(({ image, index }, i) => (
                                <button
                                    key={`${index}-${i}`}
                                    type="button"
                                    aria-label={en ? `Enlarge Instagram photo ${index + 1}` : `Ampliar foto ${index + 1} de Instagram`}
                                    className="flex-shrink-0 cursor-pointer group transition-transform duration-300 hover:-translate-y-2 focus:outline-none focus-visible:ring-4 focus-visible:ring-acento/50 rounded-sm"
                                    style={{ transform: `rotate(${ROTATIONS[index % ROTATIONS.length]}deg)` }}
                                    onClick={() => setSelectedIndex(index)}
                                >
                                    <span className="block bg-white p-3 pb-8 shadow-[0_8px_30px_rgba(0,0,0,0.18)] rounded-sm w-44 md:w-52">
                                        <span className="block overflow-hidden w-full aspect-[3/4] bg-white">
                                            {image.src.endsWith(".png") ? (
                                                <Image
                                                    src={image.src}
                                                    alt={image.alt}
                                                    width={208}
                                                    height={208}
                                                    sizes="208px"
                                                    loading="lazy"
                                                    draggable={false}
                                                    className="w-full h-full object-contain"
                                                />
                                            ) : (
                                                <img
                                                    src={image.src}
                                                    alt={image.alt}
                                                    width={208}
                                                    height={208}
                                                    className="w-full h-full object-contain"
                                                    loading="lazy"
                                                    decoding="async"
                                                    draggable={false}
                                                />
                                            )}
                                        </span>
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {/* Lightbox */}
            {selectedIndex !== null && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
                    onClick={() => setSelectedIndex(null)}
                    style={{ touchAction: "none" }}
                >
                    <div
                        className="relative max-w-2xl w-full flex flex-col items-center"
                        onClick={e => e.stopPropagation()}
                        onTouchStart={onModalTouchStart}
                        onTouchEnd={onModalTouchEnd}
                    >
                        {/* Close */}
                        <button
                            onClick={() => setSelectedIndex(null)}
                            className="absolute -top-10 right-0 text-white/70 hover:text-white w-9 h-9 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors text-xl"
                            aria-label={en ? "Close" : "Cerrar"}
                        >
                            ✕
                        </button>

                        {/* Prev */}
                        <button
                            onClick={() => setSelectedIndex(prev => prev !== null ? (prev - 1 + images.length) % images.length : null)}
                            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 text-white/70 hover:text-white w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors text-3xl leading-none"
                            aria-label={en ? "Previous" : "Anterior"}
                        >
                            ‹
                        </button>

                        {/* Image */}
                        {images[selectedIndex].src.endsWith(".png") ? (
                            <Image
                                src={images[selectedIndex].src}
                                alt={images[selectedIndex].alt}
                                width={1024}
                                height={1024}
                                sizes="(max-width: 768px) 100vw, 672px"
                                className="w-full h-auto max-h-[80vh] object-contain rounded-2xl shadow-2xl"
                            />
                        ) : (
                            <img
                                src={images[selectedIndex].src}
                                alt={images[selectedIndex].alt}
                                width={1024}
                                height={1024}
                                decoding="async"
                                className="w-full h-auto max-h-[80vh] object-contain rounded-2xl shadow-2xl"
                            />
                        )}

                        {/* Next */}
                        <button
                            onClick={() => setSelectedIndex(prev => prev !== null ? (prev + 1) % images.length : null)}
                            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 text-white/70 hover:text-white w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors text-3xl leading-none"
                            aria-label={en ? "Next" : "Siguiente"}
                        >
                            ›
                        </button>

                        {/* Dots */}
                        <div className="flex justify-center gap-1.5 mt-4">
                            {images.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setSelectedIndex(i)}
                                    className={`rounded-full transition-all duration-200 ${i === selectedIndex ? "w-4 h-2 bg-white" : "w-2 h-2 bg-white/40 hover:bg-white/70"}`}
                                    aria-label={en ? `Go to photo ${i + 1}` : `Ir a foto ${i + 1}`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            )}

            <div className="text-center mt-10">
                <a
                    href="https://www.instagram.com/charterlobodemar/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-azul text-white font-semibold px-6 py-3 rounded-full hover:bg-azul-oscuro transition-colors duration-300"
                >
                    {en ? "Follow us on Instagram" : "Síguenos en Instagram"}
                    <span>→</span>
                </a>
            </div>
        </section>
    );
}

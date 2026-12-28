'use client';

import { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const imagesEs = [
    { src: "/home/info/patron.png",   alt: "Baño desde el velero Katmandú en La Manga del Mar Menor" },
    { src: "/home/info/barco.png",    alt: "Puesta de sol desde el velero Katmandú en La Manga" },
    { src: "/home/info/clientes.png", alt: "Grupo disfrutando a bordo del velero Katmandú" },
];

const imagesEn = [
    { src: "/home/info/patron.png",   alt: "Swimming from the Katmandú sailboat in La Manga del Mar Menor" },
    { src: "/home/info/barco.png",    alt: "Sunset from the Katmandú sailboat in La Manga" },
    { src: "/home/info/clientes.png", alt: "A group enjoying themselves aboard the Katmandú sailboat" },
];

const statsEs = [
    { value: "+10",   label: "Años de experiencia del patrón" },
    { value: "+100", label: "Clientes satisfechos" },
    { value: "100%", label: "Reseñas de 5 estrellas" },
];

const statsEn = [
    { value: "+10",   label: "Years of skipper experience" },
    { value: "+100", label: "Happy clients" },
    { value: "100%", label: "5-star reviews" },
];

export default function InfoSection({ lang = "es" }: { lang?: "es" | "en" }) {
    const en = lang === "en";
    const images = en ? imagesEn : imagesEs;
    const stats = en ? statsEn : statsEs;
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
    const [mobileIndex, setMobileIndex] = useState(0);
    const swipeStartX = useRef(0);
    const hasSwiped = useRef(false);

    // Mobile carousel swipe
    const onTouchStart = (e: React.TouchEvent) => {
        swipeStartX.current = e.touches[0].clientX;
        hasSwiped.current = false;
    };

    const onTouchEnd = (e: React.TouchEvent) => {
        const dx = swipeStartX.current - e.changedTouches[0].clientX;
        if (Math.abs(dx) > 40) {
            hasSwiped.current = true;
            setMobileIndex(prev =>
                dx > 0 ? Math.min(prev + 1, images.length - 1) : Math.max(prev - 1, 0)
            );
        }
    };

    // Modal swipe
    const modalSwipeX = useRef(0);
    const onModalTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
        modalSwipeX.current = e.touches[0].clientX;
        e.stopPropagation();
    };
    const onModalTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
        const dx = modalSwipeX.current - e.changedTouches[0].clientX;
        if (Math.abs(dx) > 50) {
            setSelectedIndex(prev => prev !== null
                ? dx > 0 ? (prev + 1) % images.length : (prev - 1 + images.length) % images.length
                : null
            );
        }
        e.stopPropagation();
    };

    // Keyboard navigation for modal
    useEffect(() => {
        if (selectedIndex === null) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'ArrowRight') setSelectedIndex(p => p !== null ? (p + 1) % images.length : null);
            else if (e.key === 'ArrowLeft') setSelectedIndex(p => p !== null ? (p - 1 + images.length) % images.length : null);
            else if (e.key === 'Escape') setSelectedIndex(null);
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [selectedIndex]);

    const selected = selectedIndex !== null ? images[selectedIndex] : null;

    return (
        <section id="info" className="scroll-mt-[88px] md:scroll-mt-28 pt-16 pb-4 px-4">
            <div className="max-w-6xl mx-auto">

                <div className="flex flex-col md:flex-row md:justify-center md:gap-2 gap-12">

                    {/* Mobile: swipe carousel */}
                    <div className="order-2 md:order-none md:hidden -mx-4">
                        <div
                            className="overflow-hidden"
                            style={{ width: '100vw', touchAction: 'pan-y' }}
                            onTouchStart={onTouchStart}
                            onTouchEnd={onTouchEnd}
                        >
                            <div
                                className="flex transition-transform duration-300 ease-in-out"
                                style={{ transform: `translateX(-${mobileIndex * 100}vw)` }}
                            >
                                {images.map((img, i) => (
                                    <div
                                        key={i}
                                        className="flex-shrink-0 px-4"
                                        style={{ width: '100vw' }}
                                        onClick={() => { if (!hasSwiped.current) setSelectedIndex(i); }}
                                    >
                                        <div className="relative aspect-[9/7] rounded-2xl overflow-hidden">
                                            <Image src={img.src} alt={img.alt} fill sizes="100vw" loading="lazy" className="object-cover rounded-2xl" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Dots */}
                        <div className="flex justify-center gap-2 mt-3">
                            {images.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setMobileIndex(i)}
                                    className={`rounded-full transition-all duration-200 ${i === mobileIndex ? 'w-4 h-2 bg-azul-oscuro' : 'w-2 h-2 bg-azul-oscuro/30'}`}
                                    aria-label={`${en ? 'Photo' : 'Foto'} ${i + 1}`}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Desktop: vertical stack */}
                    <div className="hidden md:flex flex-col gap-3 w-64 flex-shrink-0">
                        {images.map((img) => (
                            <div key={img.alt} className="relative flex-1 min-h-0 rounded-2xl overflow-hidden">
                                <Image src={img.src} alt={img.alt} fill sizes="256px" loading="lazy" className="object-cover" />
                            </div>
                        ))}
                    </div>

                    {/* Text */}
                    <div className="order-1 md:order-none flex flex-col gap-6 md:max-w-lg">
                        <div className="pl-14">
                            <p className="text-acento font-semibold text-sm uppercase tracking-wider mb-2">Charter Lobo de Mar</p>
                            {en ? (
                                <>
                                    <h2 className="text-azul-oscuro text-xl md:text-4xl font-bold leading-tight mb-4">Private sailboat with skipper<br />in La Manga</h2>
                                    <p className="text-gris-claro font-semibold mb-3">Private trips from Puerto Tomás Maestre.</p>
                                    <p className="text-gris-claro">Aboard Katmandú you can sail, swim and enjoy paddle boarding and snorkelling without sharing the boat with other clients.</p>
                                    <p className="text-gris-claro mt-3">Your skipper, with over 10 years of experience, takes care of the sailing, and looks after you in English. See the <Link href="/en/sailboat-charter-skipper-la-manga" className="font-bold text-azul underline underline-offset-4">skippered charter</Link>, the <Link href="/en/charter-prices-la-manga" className="font-bold text-azul underline underline-offset-4">price of each trip</Link> or the <Link href="/en/sunset-sailing-la-manga" className="font-bold text-azul underline underline-offset-4">sunset sailing</Link> experience.</p>
                                </>
                            ) : (
                                <>
                                    <h2 className="text-azul-oscuro text-xl md:text-4xl font-bold leading-tight mb-4">Velero privado con patrón<br />en La Manga</h2>
                                    <p className="text-gris-claro font-semibold mb-3">Salidas privadas desde Puerto Tomás Maestre.</p>
                                    <p className="text-gris-claro">A bordo del Katmandú puedes navegar, bañarte y disfrutar de paddle surf y snorkel sin compartir el velero con otros clientes.</p>
                                    <p className="text-gris-claro mt-3">El patrón, con más de 10 años de experiencia, se encarga de la navegación. Consulta el <Link href="/charter-velero-con-patron" className="font-bold text-azul underline underline-offset-4">charter con patrón</Link>, los <Link href="/precios-charter" className="font-bold text-azul underline underline-offset-4">precios de cada salida</Link> o la experiencia del <Link href="/atardecer-velero-la-manga" className="font-bold text-azul underline underline-offset-4">atardecer en velero</Link>.</p>
                                </>
                            )}
                        </div>

                        <div className="flex flex-col gap-5 mt-2">
                            <div className="flex gap-4 items-start">
                                <div className="w-10 h-10 rounded-xl bg-azul-claro-fondo flex items-center justify-center flex-shrink-0 text-azul-oscuro">
                                    <svg width="20" height="20" viewBox="0 0 24 27" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <circle cx="12" cy="5" r="3"/>
                                        <line x1="12" y1="8" x2="12" y2="22"/>
                                        <path d="M5 15H2a10 10 0 0 0 20 0h-3"/>
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-bold text-gris-oscuro mb-1">{en ? "A private trip aboard Katmandú" : "Salida privada en el Katmandú"}</h3>
                                    <p className="text-gris-claro text-sm">{en ? "The sailboat is just for your group, skipper included, departing from km 13 of La Manga del Mar Menor." : "El velero es solo para tu grupo, con patrón incluido y salida desde el km 13 de La Manga del Mar Menor."}</p>
                                </div>
                            </div>

                            <div className="flex gap-4 items-start">
                                <div className="w-10 h-10 rounded-xl bg-azul-claro-fondo flex items-center justify-center flex-shrink-0 text-azul-oscuro">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/>
                                        <path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/>
                                        <path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/>
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-bold text-gris-oscuro mb-1">{en ? "Water activities" : "Actividades acuáticas"}</h3>
                                    <p className="text-gris-claro text-sm">{en ? "As well as sailing, enjoy paddle boarding, the floating mat, snorkelling and swimming while at anchor." : "Además de navegar, disfruta de paddle surf, colchoneta, snorkel y baños durante el fondeo."}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-6 border-t border-azul-claro/40 mt-16 pt-12">
                    {stats.map((stat) => (
                        <div key={stat.label} className="text-center">
                            <p className="text-4xl md:text-5xl font-bold text-acento">{stat.value}</p>
                            <p className="text-gris-claro text-sm mt-2">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Modal */}
            {selected && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
                    onClick={() => setSelectedIndex(null)}
                    style={{ touchAction: 'none' }}
                >
                    <div
                        className="relative max-w-2xl w-full"
                        onClick={e => e.stopPropagation()}
                        onTouchStart={onModalTouchStart}
                        onTouchEnd={onModalTouchEnd}
                    >
                        <button
                            onClick={() => setSelectedIndex(null)}
                            className="absolute -top-10 right-0 text-white/70 hover:text-white w-8 h-8 flex items-center justify-center text-lg transition-colors"
                            aria-label={en ? "Close" : "Cerrar"}
                        >✕</button>

                        <button
                            onClick={() => setSelectedIndex(p => p !== null ? (p - 1 + images.length) % images.length : null)}
                            className="absolute left-2 top-1/2 -translate-y-1/2 z-10 text-white/70 hover:text-white w-10 h-10 flex items-center justify-center rounded-full bg-black/30 hover:bg-black/50 transition-colors text-3xl leading-none"
                            aria-label={en ? "Previous" : "Anterior"}
                        >‹</button>

                        <button
                            onClick={() => setSelectedIndex(p => p !== null ? (p + 1) % images.length : null)}
                            className="absolute right-2 top-1/2 -translate-y-1/2 z-10 text-white/70 hover:text-white w-10 h-10 flex items-center justify-center rounded-full bg-black/30 hover:bg-black/50 transition-colors text-3xl leading-none"
                            aria-label={en ? "Next" : "Siguiente"}
                        >›</button>

                        <Image
                            src={selected.src}
                            alt={selected.alt}
                            width={1800}
                            height={1400}
                            sizes="(max-width: 768px) 100vw, 672px"
                            className="w-full h-auto rounded-2xl object-cover"
                        />

                        <p className="text-white/60 text-sm text-center mt-3">{selected.alt}</p>

                        <div className="flex justify-center gap-2 mt-4">
                            {images.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setSelectedIndex(i)}
                                    className={`rounded-full transition-all duration-200 ${i === selectedIndex ? 'w-4 h-2 bg-white' : 'w-2 h-2 bg-white/40 hover:bg-white/60'}`}
                                    aria-label={`${en ? 'Photo' : 'Foto'} ${i + 1}`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}

"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { whatsappUrl, whatsappUrlEn } from "@/lib/contact";
import { isEnglishPath } from "@/lib/i18n";

export default function WhatsAppButton() {
    const [visible, setVisible] = useState(false);
    const pathname = usePathname();
    const en = isEnglishPath(pathname);

    useEffect(() => {
        const hero = document.getElementById("inicio");
        if (!hero) {
            requestAnimationFrame(() => setVisible(true));
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => setVisible(!entry.isIntersecting),
            { threshold: 0 }
        );

        observer.observe(hero);
        return () => observer.disconnect();
    }, [pathname]);

    return (
        <a
            href={en ? whatsappUrlEn() : whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer" aria-label={en ? "Check availability on WhatsApp" : "Consultar disponibilidad por WhatsApp"}
            className={`fixed bottom-6 right-6 z-40 shadow-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-azul-claro w-14 h-14 rounded-full flex items-center justify-center bg-verde-whatsapp hover:scale-110 transition-all duration-500 ${visible ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        >
            <img src="/whatsapp-logo.svg" alt="" aria-hidden="true" width={32} height={32} className="w-8 h-8 brightness-0 invert" />
        </a>
    );
}

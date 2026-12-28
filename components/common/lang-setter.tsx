"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { isEnglishPath } from "@/lib/i18n";

/**
 * El layout raíz fija lang="es" en el HTML inicial; este componente ajusta
 * el atributo lang del documento según la ruta (/en → "en") tras la hidratación.
 */
export default function LangSetter() {
    const pathname = usePathname();

    useEffect(() => {
        document.documentElement.lang = isEnglishPath(pathname) ? "en" : "es";
    }, [pathname]);

    return null;
}

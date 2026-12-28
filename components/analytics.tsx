"use client";

import { useEffect, useState } from "react";
import Script from "next/script";

const GA_MEASUREMENT_ID = "G-2V8T4GZ3K9";

export default function GoogleAnalytics() {
    const [enabled, setEnabled] = useState(false);

    useEffect(() => {
        const check = () => setEnabled(localStorage.getItem("cookie-consent") === "accepted");
        check();
        window.addEventListener("cookie-consent-changed", check);
        return () => window.removeEventListener("cookie-consent-changed", check);
    }, []);

    if (!enabled) return null;

    return (
        <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} strategy="afterInteractive" />
            <Script id="ga4-init" strategy="afterInteractive">
                {`
                    window.dataLayer = window.dataLayer || [];
                    function gtag(){dataLayer.push(arguments);}
                    gtag('js', new Date());
                    gtag('config', '${GA_MEASUREMENT_ID}', { anonymize_ip: true });
                `}
            </Script>
        </>
    );
}

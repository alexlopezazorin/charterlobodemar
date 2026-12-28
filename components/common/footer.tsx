'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import FacebookIcon from '@/public/facebook-logo.svg'
import InstagramIcon from '@/public/instagram-logo.svg'
import MailIcon from '@/public/mail-icon.svg'
import WhatsappIcon from '@/public/whatsapp-logo.svg'
import { PHONE_DISPLAY, PHONE_TEL, whatsappUrl, whatsappUrlEn } from "@/lib/contact";
import { englishPathFor, isEnglishPath, spanishPathFor } from "@/lib/i18n";
import { FlagES, FlagGB } from "@/components/common/flags";

export default function Footer() {
    const pathname = usePathname()
    const en = isEnglishPath(pathname)

    const tripsLinks = en
        ? [
            { href: '/en/sailboat-charter-skipper-la-manga', label: 'Skippered sailboat charter in La Manga' },
            { href: '/en/sunset-sailing-la-manga', label: 'Sunset sailing in La Manga' },
            { href: '/en/contact', label: 'Book your sailing trip' },
            { href: '/en/faq', label: 'Frequently asked questions' },
            { href: '/en/charter-prices-la-manga', label: 'Charter prices in La Manga' },
            { href: '/en/private-sailboat-charter-la-manga', label: 'Private sailboat charter in La Manga' },
            { href: '/la-manga', label: 'What to see in La Manga from the sea (in Spanish)' },
            { href: '/fondear-lamanga', label: 'Anchoring guide for La Manga (in Spanish)' },
            { href: '/escapada-velero-cerca-cartagena-san-javier-murcia', label: 'Sailing escape near Cartagena, San Javier and Murcia (in Spanish)' },
        ]
        : [
            { href: '/charter-velero-con-patron', label: 'Alquiler de velero con patrón en La Manga' },
            { href: '/atardecer-velero-la-manga', label: 'Atardecer en velero en La Manga' },
            { href: '/contacto', label: 'Reserva tu salida en velero' },
            { href: '/preguntas-frecuentes', label: 'Preguntas Frecuentes' },
            { href: '/precios-charter', label: 'Precios del charter en La Manga' },
            { href: '/snorkel-velero-lamanga', label: 'Snorkel en velero en La Manga' },
            { href: '/la-manga', label: 'Qué ver en La Manga desde el mar' },
            { href: '/fondear-lamanga', label: 'Guía de fondeo en La Manga' },
            { href: '/escapada-velero-cerca-cartagena-san-javier-murcia', label: 'Escapada en velero cerca de Cartagena, San Javier y Murcia' },
            { href: '/en/private-sailboat-charter-la-manga', label: 'Private sailboat charter in La Manga (English)', hrefLang: 'en' },
        ]

    return (
        <footer className="bg-azul-oscuro">

            <div className="bg-azul-oscuro grid grid-cols-1 md:grid-cols-3 px-[10%] gap-x-[10%] gap-y-6 py-6 pb-10 md:pb-6">

                <div className="flex flex-col gap-2 font-medium text-white text-sm items-center md:items-start">
                    <h2 className="text-[22px] text-center md:text-left">{en ? 'CONTACT' : 'CONTACTO'}</h2>
                    <a href={en ? whatsappUrlEn() : whatsappUrl()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 w-fit hover:-translate-y-0.5 transition-transform"><WhatsappIcon className="h-6 w-6 shrink-0"/><p>WhatsApp {PHONE_DISPLAY}</p></a>
                    <a href={PHONE_TEL} className="flex items-center gap-2 w-fit hover:-translate-y-0.5 transition-transform"><span aria-hidden="true">☎</span><p>{en ? 'Call' : 'Llamar'} {PHONE_DISPLAY}</p></a>
                    <a href="mailto:lobodemarcharter@gmail.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 w-fit hover:-translate-y-0.5 transition-transform"><MailIcon className="h-6 w-6 shrink-0" /><p>lobodemarcharter@gmail.com</p></a>
                    <a href="https://www.facebook.com/profile.php?id=61571894465835" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 w-fit hover:-translate-y-0.5 transition-transform"><FacebookIcon className="h-6 w-6 shrink-0"/><p>Charter Lobo de Mar</p></a>
                    <a href="https://www.instagram.com/charterlobodemar/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 w-fit hover:-translate-y-0.5 transition-transform"><InstagramIcon className="h-7 w-7 shrink-0"/><p>charterlobodemar</p></a>
                    <div className="flex items-center gap-2 pt-3" aria-label={en ? 'Language' : 'Idioma'}>
                        <Link href={spanishPathFor(pathname)} hrefLang="es" title="Español" aria-label="Versión en español" className={`flex items-center gap-2 text-xs font-bold transition-all ${!en ? '' : 'opacity-70 hover:opacity-100'}`}><FlagES className="w-6 h-4" /> Español</Link>
                        <Link href={englishPathFor(pathname)} hrefLang="en" title="English" aria-label="English version" className={`flex items-center gap-2 text-xs font-bold transition-all ${en ? '' : 'opacity-70 hover:opacity-100'}`}><FlagGB className="w-6 h-4" /> English</Link>
                    </div>
                </div>

                <div className="flex flex-col gap-2 font-medium text-white text-sm items-center md:items-start">
                    <h2 className="text-[22px] text-center md:text-left">{en ? 'PRIVACY' : 'PRIVACIDAD'}</h2>
                    <a href="/legal/terminos-y-condiciones" className="w-fit hover:-translate-y-0.5 transition-transform">{en ? 'Terms and Conditions of Service (in Spanish)' : 'Términos y Condiciones del Servicio'}</a>
                    <a href="/legal/aviso-legal" className="w-fit hover:-translate-y-0.5 transition-transform">{en ? 'Legal Notice (in Spanish)' : 'Aviso Legal'}</a>
                    <a href="/legal/politica-de-privacidad" className="w-fit hover:-translate-y-0.5 transition-transform">{en ? 'Privacy Policy (in Spanish)' : 'Política de Privacidad'}</a>

                    <div className="hidden md:block h-10"></div>

                    <h2 className="text-[22px] text-center md:text-left">{en ? 'SAILING TRIPS' : 'SALIDAS EN VELERO'}</h2>
                    {tripsLinks.map((link) => (
                        <a key={link.href + link.label} href={link.href} hrefLang={'hrefLang' in link ? link.hrefLang : undefined} className="w-fit hover:-translate-y-0.5 transition-transform">{link.label}</a>
                    ))}

                    <div className="hidden md:block h-10"></div>
                </div>

                <div className="flex flex-col gap-2 font-medium text-white text-sm items-center md:items-start">
                    <h2 className="hidden md:block text-[22px] md:text-left">{en ? 'LOCATION' : 'UBICACIÓN'}</h2>
                    <iframe
                        src="https://www.google.com/maps?q=Puerto+Tom%C3%A1s+Maestre+La+Manga+Murcia&output=embed"
                        title={en ? 'Map of Puerto Tomás Maestre, La Manga del Mar Menor' : 'Mapa de Puerto Tomás Maestre, La Manga del Mar Menor'}
                        className="w-full h-52 rounded"
                        loading="lazy"
                        allowFullScreen
                        referrerPolicy="no-referrer-when-downgrade"
                    />
                    <p className="text-white text-sm text-center">Puerto Tomás Maestre, km 13 · 30380 La Manga del Mar Menor</p>
                    <p className="text-white text-sm text-center">© {new Date().getFullYear()} Lobo de Mar Charter</p>
                </div>

            </div>

            <div className="bg-azul-oscuro pl-4 pb-3 flex items-center gap-1">
                <span className="text-white text-xs">created by</span>
                <a href="mailto:alexlopezazorin@gmail.com" className="inline-block text-white text-xs hover:-translate-y-0.5 transition-transform">alexlopezazorin@gmail.com</a>
            </div>

        </footer>
    );
}

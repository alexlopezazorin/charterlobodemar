'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import FacebookIcon from '@/public/facebook-logo.svg'
import InstagramIcon from '@/public/instagram-logo.svg'
import { englishPathFor, isEnglishPath, spanishPathFor } from '@/lib/i18n'
import { FlagES, FlagGB } from '@/components/common/flags'

const NAV_ES = [
    { href: '/#inicio', label: 'Inicio' },
    { href: '/#info', label: 'Info' },
    { href: '/#tarifas', label: 'Tarifas' },
    { href: '/charter-velero-con-patron', label: 'Velero con patrón' },
    { href: '/atardecer-velero-la-manga', label: 'Atardecer' },
    { href: '/precios-charter', label: 'Precios' },
    { href: '/la-manga', label: 'La Manga' },
    { href: '/snorkel-velero-lamanga', label: 'Snorkel' },
    { href: '/preguntas-frecuentes', label: 'Preguntas frecuentes' },
    { href: '/contacto', label: 'Contacto' },
]

const NAV_ES_MOBILE = [
    { href: '/#inicio', label: 'Inicio' },
    { href: '/#info', label: 'Info' },
    { href: '/#tarifas', label: 'Tarifas' },
    { href: '/charter-velero-con-patron', label: 'Velero con patrón' },
    { href: '/atardecer-velero-la-manga', label: 'Atardecer en velero' },
    { href: '/la-manga', label: 'La Manga' },
    { href: '/precios-charter', label: 'Precios detallados' },
    { href: '/snorkel-velero-lamanga', label: 'Snorkel' },
    { href: '/preguntas-frecuentes', label: 'Preguntas frecuentes' },
    { href: '/contacto', label: 'Contacto' },
]

const NAV_EN = [
    { href: '/en#inicio', label: 'Home' },
    { href: '/en#info', label: 'Info' },
    { href: '/en#tarifas', label: 'Rates' },
    { href: '/en/sailboat-charter-skipper-la-manga', label: 'Sailboat with skipper' },
    { href: '/en/sunset-sailing-la-manga', label: 'Sunset sailing' },
    { href: '/en/charter-prices-la-manga', label: 'Prices' },
    { href: '/en/faq', label: 'FAQ' },
    { href: '/en/contact', label: 'Contact' },
]

const NAV_EN_MOBILE = NAV_EN

function LanguageSelector({ pathname, className = '' }: { pathname: string | null; className?: string }) {
    const en = isEnglishPath(pathname)
    return (
        <div className={`flex items-center gap-2 ${className}`} aria-label={en ? 'Language' : 'Idioma'}>
            <Link
                href={spanishPathFor(pathname)}
                hrefLang="es"
                title="Español"
                aria-label="Versión en español"
                aria-current={!en ? 'true' : undefined}
                className={`rounded-[3px] transition-all ${!en ? 'ring-2 ring-white scale-105' : 'opacity-70 hover:opacity-100'}`}
            >
                <FlagES />
            </Link>
            <Link
                href={englishPathFor(pathname)}
                hrefLang="en"
                title="English"
                aria-label="English version"
                aria-current={en ? 'true' : undefined}
                className={`rounded-[3px] transition-all ${en ? 'ring-2 ring-white scale-105' : 'opacity-70 hover:opacity-100'}`}
            >
                <FlagGB />
            </Link>
        </div>
    )
}

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false)
    const pathname = usePathname()
    const en = isEnglishPath(pathname)
    const isHome = pathname === '/' || pathname === '/en'
    const [pastHero, setPastHero] = useState(false)
    const [ready, setReady] = useState(false)
    const visible = !isHome || pastHero
    const nav = en ? NAV_EN : NAV_ES
    const navMobile = en ? NAV_EN_MOBILE : NAV_ES_MOBILE
    const homeHref = en ? '/en' : '/'

    useEffect(() => {
        if (!isHome) return

        const onScroll = () => {
            const hero = document.getElementById('inicio')
            if (!hero) return
            setPastHero(hero.getBoundingClientRect().bottom <= hero.offsetHeight * 0.75)
        }

        const frame = window.requestAnimationFrame(() => {
            setReady(true)
            onScroll()
        })
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => {
            window.cancelAnimationFrame(frame)
            window.removeEventListener('scroll', onScroll)
        }
    }, [isHome])

    return(
        <header className={`${isHome ? 'fixed' : 'sticky md:fixed'} top-0 left-0 w-full z-50 bg-azul-claro shadow-md ${isHome && ready ? 'transition-transform duration-300' : ''} ${visible ? 'translate-y-0' : '-translate-y-full'}`}>
            {/* Desktop */}
            <div className="hidden md:flex items-center justify-between px-8 py-4">

                <Link href={homeHref} aria-label={en ? 'Lobo de Mar Charter, home' : 'Lobo de Mar Charter, inicio'}><Image src="/logo.png" alt="Lobo de Mar Charter" width={80} height={80} priority className="h-20 w-auto" /></Link>

                <nav className="flex items-center gap-3 xl:gap-6 text-xs xl:text-sm font-medium text-white">
                    {nav.map((item) => (
                        <Link key={item.href} href={item.href} className="hover:text-gris-oscuro transition-colors">{item.label}</Link>
                    ))}
                </nav>

                <div className="flex items-center gap-4 text-azul-oscuro">
                    <LanguageSelector pathname={pathname} />
                    <a href="https://www.facebook.com/profile.php?id=61571894465835" target="_blank" rel="noopener noreferrer" aria-label={en ? 'Lobo de Mar Charter on Facebook' : 'Facebook de Lobo de Mar Charter'}><FacebookIcon className="h-6 w-6 hover:text-gris-oscuro transition-colors" /></a>
                    <a href="https://www.instagram.com/charterlobodemar/" target="_blank" rel="noopener noreferrer" aria-label={en ? 'Lobo de Mar Charter on Instagram' : 'Instagram de Lobo de Mar Charter'}><InstagramIcon className="h-7 w-7 hover:text-gris-oscuro transition-colors" /></a>
                </div>

            </div>

            {/* Barra móvil */}
            <div className="md:hidden flex items-center justify-between px-4 py-3">
                <button onClick={() => setMenuOpen(!menuOpen)} className="p-2 text-white text-2xl font-light w-10" aria-label={en ? 'Menu' : 'Menú'}>
                    {menuOpen ? '✕' : (
                        <>
                            <div className="w-6 h-0.5 bg-white mb-1.5"></div>
                            <div className="w-6 h-0.5 bg-white mb-1.5"></div>
                            <div className="w-6 h-0.5 bg-white"></div>
                        </>
                    )}
                </button>
                <Link href={homeHref} aria-label={en ? 'Lobo de Mar Charter, home' : 'Lobo de Mar Charter, inicio'}><Image src="/logo.png" alt="Lobo de Mar Charter" width={64} height={64} priority className="h-16 w-auto" /></Link>
                <LanguageSelector pathname={pathname} />
            </div>

            {/* Menú desplegable móvil */}
            {menuOpen && (
                <div className="md:hidden flex flex-col px-6 pb-4 text-white font-medium">
                    {navMobile.map((item) => (
                        <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)} className="py-3 border-b border-white/20">{item.label}</Link>
                    ))}
                    <div className="flex gap-4 pt-4 text-azul-oscuro">
                        <a href="https://www.facebook.com/profile.php?id=61571894465835" target="_blank" rel="noopener noreferrer" aria-label={en ? 'Lobo de Mar Charter on Facebook' : 'Facebook de Lobo de Mar Charter'}><FacebookIcon className="h-6 w-6" /></a>
                        <a href="https://www.instagram.com/charterlobodemar/" target="_blank" rel="noopener noreferrer" aria-label={en ? 'Lobo de Mar Charter on Instagram' : 'Instagram de Lobo de Mar Charter'}><InstagramIcon className="h-7 w-7" /></a>
                    </div>
                </div>
            )}

        </header>
    );
}

'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import FacebookIcon from '@/public/facebook-logo.svg'
import InstagramIcon from '@/public/instagram-logo.svg'

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false)
    const pathname = usePathname()
    const isHome = pathname === '/'
    const [pastHero, setPastHero] = useState(false)
    const [ready, setReady] = useState(false)
    const visible = !isHome || pastHero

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

                <Link href="/" aria-label="Lobo de Mar Charter, inicio"><Image src="/logo.png" alt="Lobo de Mar Charter" width={80} height={80} priority className="h-20 w-auto" /></Link>

                <nav className="flex items-center gap-3 xl:gap-6 text-xs xl:text-sm font-medium text-white">
                    <Link href="/#inicio" className="hover:text-gris-oscuro transition-colors">Inicio</Link>
                    <Link href="/#info" className="hover:text-gris-oscuro transition-colors">Info</Link>
                    <Link href="/#tarifas" className="hover:text-gris-oscuro transition-colors">Tarifas</Link>
                    <Link href="/charter-velero-con-patron" className="hover:text-gris-oscuro transition-colors">Velero con patrón</Link>
                    <Link href="/atardecer-velero-la-manga" className="hover:text-gris-oscuro transition-colors">Atardecer</Link>
                    <Link href="/precios-charter" className="hover:text-gris-oscuro transition-colors">Precios</Link>
                    <Link href="/la-manga" className="hover:text-gris-oscuro transition-colors">La Manga</Link>
                    <Link href="/snorkel-velero-lamanga" className="hover:text-gris-oscuro transition-colors">Snorkel</Link>
                    <Link href="/preguntas-frecuentes" className="hover:text-gris-oscuro transition-colors">Preguntas frecuentes</Link>
                    <Link href="/contacto" className="hover:text-gris-oscuro transition-colors">Contacto</Link>
                </nav>

                <div className="flex items-center gap-4 text-azul-oscuro">
                    <a href="https://www.facebook.com/profile.php?id=61571894465835" target="_blank" rel="noopener noreferrer" aria-label="Facebook de Lobo de Mar Charter"><FacebookIcon className="h-6 w-6 hover:text-gris-oscuro transition-colors" /></a>
                    <a href="https://www.instagram.com/charterlobodemar/" target="_blank" rel="noopener noreferrer" aria-label="Instagram de Lobo de Mar Charter"><InstagramIcon className="h-7 w-7 hover:text-gris-oscuro transition-colors" /></a>
                </div>

            </div>

            {/* Barra móvil */}
            <div className="md:hidden flex items-center justify-between px-4 py-3">
                <button onClick={() => setMenuOpen(!menuOpen)} className="p-2 text-white text-2xl font-light w-10">
                    {menuOpen ? '✕' : (
                        <>
                            <div className="w-6 h-0.5 bg-white mb-1.5"></div>
                            <div className="w-6 h-0.5 bg-white mb-1.5"></div>
                            <div className="w-6 h-0.5 bg-white"></div>
                        </>
                    )}
                </button>
                <Link href="/" aria-label="Lobo de Mar Charter, inicio"><Image src="/logo.png" alt="Lobo de Mar Charter" width={64} height={64} priority className="h-16 w-auto" /></Link>
                <div className="w-10"></div>
            </div>

            {/* Menú desplegable móvil */}
            {menuOpen && (
                <div className="md:hidden flex flex-col px-6 pb-4 text-white font-medium">
                    <Link href="/#inicio" onClick={() => setMenuOpen(false)} className="py-3 border-b border-white/20">Inicio</Link>
                    <Link href="/#info" onClick={() => setMenuOpen(false)} className="py-3 border-b border-white/20">Info</Link>
                    <Link href="/#tarifas" onClick={() => setMenuOpen(false)} className="py-3 border-b border-white/20">Tarifas</Link>
                    <Link href="/charter-velero-con-patron" onClick={() => setMenuOpen(false)} className="py-3 border-b border-white/20">Velero con patrón</Link>
                    <Link href="/atardecer-velero-la-manga" onClick={() => setMenuOpen(false)} className="py-3 border-b border-white/20">Atardecer en velero</Link>
                    <Link href="/la-manga" onClick={() => setMenuOpen(false)} className="py-3 border-b border-white/20">La Manga</Link>
                    <Link href="/precios-charter" onClick={() => setMenuOpen(false)} className="py-3 border-b border-white/20">Precios detallados</Link>
                    <Link href="/snorkel-velero-lamanga" onClick={() => setMenuOpen(false)} className="py-3 border-b border-white/20">Snorkel</Link>
                    <Link href="/preguntas-frecuentes" onClick={() => setMenuOpen(false)} className="py-3 border-b border-white/20">Preguntas frecuentes</Link>
                    <Link href="/contacto" onClick={() => setMenuOpen(false)} className="py-3 border-b border-white/20">Contacto</Link>
                    <div className="flex gap-4 pt-4 text-azul-oscuro">
                        <a href="https://www.facebook.com/profile.php?id=61571894465835" target="_blank" rel="noopener noreferrer" aria-label="Facebook de Lobo de Mar Charter"><FacebookIcon className="h-6 w-6" /></a>
                        <a href="https://www.instagram.com/charterlobodemar/" target="_blank" rel="noopener noreferrer" aria-label="Instagram de Lobo de Mar Charter"><InstagramIcon className="h-7 w-7" /></a>
                    </div>
                </div>
            )}

        </header>
    );
}

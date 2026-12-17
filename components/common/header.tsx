'use client'

import { useState } from 'react'
import Link from 'next/link'
import FacebookIcon from '@/public/facebook-logo.svg'
import InstagramIcon from '@/public/instagram-logo.svg'

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false)

    return(
        <header className="fixed top-0 left-0 w-full z-50 bg-azul-claro/95 backdrop-blur-md shadow-md">
            {/* Desktop */}
            <div className="hidden md:flex items-center justify-between px-8 py-4">

                <Link href="/"><img src="/logo.png" alt="Charter Lobo de Mar" className="h-20 w-auto" /></Link>

                <nav aria-label="Navegación principal" className="flex items-center gap-5 text-sm font-semibold text-azul-oscuro">
                    <Link href="/#inicio" className="hover:text-white hover:underline underline-offset-4 transition-colors">Inicio</Link>
                    <Link href="/#info" className="hover:text-white hover:underline underline-offset-4 transition-colors">Info</Link>
                    <Link href="/#tarifas" className="hover:text-white hover:underline underline-offset-4 transition-colors">Tarifas</Link>
                    <Link href="/#ficha-tecnica" className="hover:text-white hover:underline underline-offset-4 transition-colors">Ficha Técnica</Link>
                    <Link href="/la-manga" className="hover:text-white hover:underline underline-offset-4 transition-colors">La Manga del Mar Menor</Link>
                    <Link href="/snorkel-velero-lamanga" className="hover:text-white hover:underline underline-offset-4 transition-colors">Snorkel</Link>
                    <Link href="/preguntas-frecuentes" className="hover:text-white hover:underline underline-offset-4 transition-colors">Preguntas Frecuentes</Link>
                    <Link href="/contacto" className="hover:text-white hover:underline underline-offset-4 transition-colors">Contacto</Link>
                </nav>

                <div className="flex items-center gap-4 text-azul-oscuro">
                    <a href="https://www.facebook.com/profile.php?id=61571894465835" target="_blank" rel="noopener noreferrer" aria-label="Facebook de Charter Lobo de Mar"><FacebookIcon className="h-6 w-6 hover:text-white hover:underline underline-offset-4 transition-colors" /></a>
                    <a href="https://www.instagram.com/charterlobodemar/" target="_blank" rel="noopener noreferrer" aria-label="Instagram de Charter Lobo de Mar"><InstagramIcon className="h-7 w-7 hover:text-white hover:underline underline-offset-4 transition-colors" /></a>
                </div>

            </div>

            {/* Barra móvil */}
            <div className="md:hidden flex items-center justify-between px-4 py-3">
                <button onClick={() => setMenuOpen(!menuOpen)} className="p-2 text-azul-oscuro text-2xl font-light w-10" aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"} aria-expanded={menuOpen}>
                    {menuOpen ? '✕' : (
                        <>
                            <div className="w-6 h-0.5 bg-azul-oscuro mb-1.5"></div>
                            <div className="w-6 h-0.5 bg-azul-oscuro mb-1.5"></div>
                            <div className="w-6 h-0.5 bg-azul-oscuro"></div>
                        </>
                    )}
                </button>
                <Link href="/"><img src="/logo.png" alt="Charter Lobo de Mar" className="h-16 w-auto" /></Link>
                <div className="w-10"></div>
            </div>

            {/* Menú desplegable móvil */}
            {menuOpen && (
                <div className="md:hidden flex flex-col px-6 pb-4 text-azul-oscuro font-semibold">
                    <Link href="/#inicio" onClick={() => setMenuOpen(false)} className="py-3 border-b border-azul-oscuro/20">Inicio</Link>
                    <Link href="/#info" onClick={() => setMenuOpen(false)} className="py-3 border-b border-azul-oscuro/20">Info</Link>
                    <Link href="/#tarifas" onClick={() => setMenuOpen(false)} className="py-3 border-b border-azul-oscuro/20">Tarifas</Link>
                    <Link href="/#ficha-tecnica" onClick={() => setMenuOpen(false)} className="py-3 border-b border-azul-oscuro/20">Ficha Técnica</Link>
                    <Link href="/la-manga" onClick={() => setMenuOpen(false)} className="py-3 border-b border-azul-oscuro/20">La Manga del Mar Menor</Link>
                    <Link href="/precios-charter" onClick={() => setMenuOpen(false)} className="py-3 border-b border-azul-oscuro/20">Precios detallados</Link>
                    <Link href="/snorkel-velero-lamanga" onClick={() => setMenuOpen(false)} className="py-3 border-b border-azul-oscuro/20">Snorkel</Link>
                    <Link href="/preguntas-frecuentes" onClick={() => setMenuOpen(false)} className="py-3 border-b border-azul-oscuro/20">Preguntas Frecuentes</Link>
                    <Link href="/contacto" onClick={() => setMenuOpen(false)} className="py-3 border-b border-azul-oscuro/20">Contacto</Link>
                    <div className="flex gap-4 pt-4 text-azul-oscuro">
                        <a href="https://www.facebook.com/profile.php?id=61571894465835" target="_blank" rel="noopener noreferrer" aria-label="Facebook de Charter Lobo de Mar"><FacebookIcon className="h-6 w-6" /></a>
                        <a href="https://www.instagram.com/charterlobodemar/" target="_blank" rel="noopener noreferrer" aria-label="Instagram de Charter Lobo de Mar"><InstagramIcon className="h-7 w-7" /></a>
                    </div>
                </div>
            )}

        </header>
    );
}
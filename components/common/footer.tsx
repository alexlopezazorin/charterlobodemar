import FacebookIcon from '@/public/facebook-logo.svg'
import InstagramIcon from '@/public/instagram-logo.svg'
import MailIcon from '@/public/mail-icon.svg'
import WhatsappIcon from '@/public/whatsapp-logo.svg'
import { PHONE_DISPLAY, PHONE_TEL, whatsappUrl } from "@/lib/contact";

export default function Footer() {
    return (
        <footer className="bg-azul-oscuro">

            <div className="bg-azul-oscuro grid grid-cols-1 md:grid-cols-3 px-[10%] gap-x-[10%] gap-y-6 py-6 pb-10 md:pb-6">

                <div className="flex flex-col gap-2 font-medium text-white text-sm items-center md:items-start">
                    <h2 className="text-[22px] text-center md:text-left">CONTACTO</h2>
                    <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 w-fit hover:-translate-y-0.5 transition-transform"><WhatsappIcon className="h-6 w-6 shrink-0"/><p>WhatsApp {PHONE_DISPLAY}</p></a>
                    <a href={PHONE_TEL} className="flex items-center gap-2 w-fit hover:-translate-y-0.5 transition-transform"><span aria-hidden="true">☎</span><p>Llamar {PHONE_DISPLAY}</p></a>
                    <a href="mailto:lobodemarcharter@gmail.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 w-fit hover:-translate-y-0.5 transition-transform"><MailIcon className="h-6 w-6 shrink-0" /><p>lobodemarcharter@gmail.com</p></a>
                    <a href="https://www.facebook.com/profile.php?id=61571894465835" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 w-fit hover:-translate-y-0.5 transition-transform"><FacebookIcon className="h-6 w-6 shrink-0"/><p>Charter Lobo de Mar</p></a>
                    <a href="https://www.instagram.com/charterlobodemar/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 w-fit hover:-translate-y-0.5 transition-transform"><InstagramIcon className="h-7 w-7 shrink-0"/><p>charterlobodemar</p></a>
                </div>

                <div className="flex flex-col gap-2 font-medium text-white text-sm items-center md:items-start">
                    <h2 className="text-[22px] text-center md:text-left">PRIVACIDAD</h2>
                    <a href="/legal/terminos-y-condiciones" className="w-fit hover:-translate-y-0.5 transition-transform">Términos y Condiciones del Servicio</a>
                    <a href="/legal/aviso-legal" className="w-fit hover:-translate-y-0.5 transition-transform">Aviso Legal</a>
                    <a href="/legal/politica-de-privacidad" className="w-fit hover:-translate-y-0.5 transition-transform">Política de Privacidad</a>

                    <div className="hidden md:block h-10"></div>

                    <h2 className="text-[22px] text-center md:text-left">SALIDAS EN VELERO</h2>
                    <a href="/charter-velero-con-patron" className="w-fit hover:-translate-y-0.5 transition-transform">Alquiler de velero con patrón en La Manga</a>
                    <a href="/atardecer-velero-la-manga" className="w-fit hover:-translate-y-0.5 transition-transform">Atardecer en velero en La Manga</a>
                    <a href="/contacto" className="w-fit hover:-translate-y-0.5 transition-transform">Reserva tu salida en velero</a>
                    <a href="/preguntas-frecuentes" className="w-fit hover:-translate-y-0.5 transition-transform">Preguntas Frecuentes</a>
                    <a href="/precios-charter" className="w-fit hover:-translate-y-0.5 transition-transform">Precios del charter en La Manga</a>
                    <a href="/snorkel-velero-lamanga" className="w-fit hover:-translate-y-0.5 transition-transform">Snorkel en velero en La Manga</a>
                    <a href="/la-manga" className="w-fit hover:-translate-y-0.5 transition-transform">Qué ver en La Manga desde el mar</a>
                    <a href="/fondear-lamanga" className="w-fit hover:-translate-y-0.5 transition-transform">Guía de fondeo en La Manga</a>
                    <a href="/escapada-velero-cerca-cartagena-san-javier-murcia" className="w-fit hover:-translate-y-0.5 transition-transform">Escapada en velero cerca de Cartagena, San Javier y Murcia</a>
                    <a href="/en/private-sailboat-charter-la-manga" hrefLang="en" className="w-fit hover:-translate-y-0.5 transition-transform">Private sailboat charter in La Manga (English)</a>

                    <div className="hidden md:block h-10"></div>
                </div>

                <div className="flex flex-col gap-2 font-medium text-white text-sm items-center md:items-start">
                    <h2 className="hidden md:block text-[22px] md:text-left">UBICACIÓN</h2>
                    <iframe
                        src="https://www.google.com/maps?q=Puerto+Tom%C3%A1s+Maestre+La+Manga+Murcia&output=embed"
                        title="Mapa de Puerto Tomás Maestre, La Manga del Mar Menor"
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
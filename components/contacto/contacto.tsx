"use client";

import { useState } from "react";
import Link from "next/link";
import { PHONE_DISPLAY, PHONE_TEL, whatsappUrl, whatsappUrlEn } from "@/lib/contact";

// Los valores de las opciones se mantienen en español porque la API
// /api/contacto los valida contra esa lista; solo cambia el texto visible.
const tripOptions = [
    { value: "Atardecer Lobo de Mar Premium (3 horas)", labelEs: "Atardecer Lobo de Mar Premium (3 horas)", labelEn: "Atardecer Lobo de Mar Premium (3 hours)" },
    { value: "Escapada Katmandú (4 horas)", labelEs: "Escapada Katmandú (4 horas)", labelEn: "Escapada Katmandú (4 hours)" },
    { value: "Travesía Lobo de Mar (6 horas)", labelEs: "Travesía Lobo de Mar (6 horas)", labelEn: "Travesía Lobo de Mar (6 hours)" },
    { value: "Gran Travesía Lobo de Mar (8 horas)", labelEs: "Gran Travesía Lobo de Mar (8 horas)", labelEn: "Gran Travesía Lobo de Mar (8 hours)" },
    { value: "Salida a medida", labelEs: "Salida a medida", labelEn: "Tailor-made trip" },
];

export default function Contacto({ lang = "es" }: { lang?: "es" | "en" }) {
    const en = lang === "en";
    const [enviado, setEnviado] = useState(false);
    const [enviando, setEnviando] = useState(false);
    const [error, setError] = useState(false);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setEnviando(true);
        setError(false);
        const form = e.currentTarget;
        const data = new FormData(form);

        try {
            const res = await fetch("/api/contacto", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    nombre: data.get("nombre"),
                    email: data.get("email"),
                    telefono: data.get("telefono"),
                    fecha: data.get("fecha"),
                    tipoSalida: data.get("tipoSalida"),
                    personas: data.get("personas"),
                    mensaje: data.get("mensaje"),
                }),
            });
            if (!res.ok) throw new Error();
            form.reset();
            setEnviado(true);
            setTimeout(() => setEnviado(false), 7000);
        } catch {
            setError(true);
        } finally {
            setEnviando(false);
        }
    }

    const inputClass = "border border-gray-200 rounded-xl px-4 py-3 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4381d1] focus:border-transparent transition bg-gray-50";

    return (
        <>
        <section className="min-h-screen bg-gradient-to-b from-azul-claro-fondo to-white py-16 px-4">
            <div className="max-w-2xl mx-auto">

                {/* Encabezado */}
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-bold text-azul-oscuro mb-3">{en ? "Book your sailing trip" : "Reserva tu salida en velero"}</h1>
                    <p className="text-gris-claro text-base leading-relaxed">
                        {en ? (
                            <>Fill in the form or contact us on WhatsApp at{" "}
                                <a
                                    href={whatsappUrlEn()}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-semibold text-[#4381d1] hover:underline"
                                >
                                    WhatsApp {PHONE_DISPLAY}
                                </a>{" "}
                                or call us on{" "}
                                <a href={PHONE_TEL} className="font-semibold text-[#4381d1] hover:underline">{PHONE_DISPLAY}</a>{" "}
                                to check availability and get the booking details. We are happy to help you in English.</>
                        ) : (
                            <>Rellena el formulario o contacta por WhatsApp al{" "}
                                <a
                                    href={whatsappUrl()}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-semibold text-[#4381d1] hover:underline"
                                >
                                    WhatsApp {PHONE_DISPLAY}
                                </a>{" "}
                                o llámanos al{" "}
                                <a href={PHONE_TEL} className="font-semibold text-[#4381d1] hover:underline">{PHONE_DISPLAY}</a>{" "}
                                para consultar disponibilidad e indicaciones para la reserva.</>
                        )}
                    </p>
                </div>

                {/* Tarjeta del formulario */}
                <div className="bg-white rounded-2xl shadow-lg p-8">
                    <form onSubmit={handleSubmit} className="flex flex-col gap-6">

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="nombre" className="text-sm font-semibold text-gray-700"> {en ? "Name" : "Nombre"}* </label>
                            <input
                                id="nombre" name="nombre"
                                type="text"
                                placeholder={en ? "Your full name" : "Tu nombre completo"} autoComplete="name" maxLength={100}
                                required
                                className={inputClass}
                            />
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="email" className="text-sm font-semibold text-gray-700"> {en ? "Email" : "Correo electrónico"}* </label>
                            <input
                                id="email" name="email"
                                type="email"
                                placeholder={en ? "youremail@gmail.com" : "tucorreo@gmail.com"} autoComplete="email" maxLength={254}
                                required
                                className={inputClass}
                            />
                        </div>


                        <div className="grid gap-6 sm:grid-cols-2">
                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="telefono" className="text-sm font-semibold text-gray-700">{en ? "Phone" : "Teléfono"}*</label>
                                <input id="telefono" name="telefono" type="tel" placeholder="+34 600 000 000" autoComplete="tel" required maxLength={30} className={inputClass} />
                            </div>
                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="fecha" className="text-sm font-semibold text-gray-700">{en ? "Preferred date" : "Fecha deseada"}*</label>
                                <input id="fecha" name="fecha" type="date" required className={inputClass} />
                            </div>
                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="tipoSalida" className="text-sm font-semibold text-gray-700">{en ? "Type of trip" : "Tipo de salida"}*</label>
                                <select id="tipoSalida" name="tipoSalida" required defaultValue="" className={inputClass}>
                                    <option value="" disabled>{en ? "Choose a trip" : "Selecciona una salida"}</option>
                                    {tripOptions.map((option) => (
                                        <option key={option.value} value={option.value}>{en ? option.labelEn : option.labelEs}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="personas" className="text-sm font-semibold text-gray-700">{en ? "Number of people" : "Número de personas"}*</label>
                                <input id="personas" name="personas" type="number" min={1} inputMode="numeric" placeholder={en ? "How many of you are there?" : "¿Cuántos sois?"} required className={inputClass} />
                            </div>
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="mensaje" className="text-sm font-semibold text-gray-700"> {en ? "Message or question" : "Mensaje o consulta"} </label>
                            <textarea
                                id="mensaje" name="mensaje"
                                placeholder={en ? "Tell us any extra detail" : "Cuéntanos cualquier detalle adicional"} maxLength={2000}
                                rows={5}
                                className="border border-gray-200 rounded-xl px-4 py-3 text-gray-800 placeholder-gray-400 resize-none focus:outline-none focus:ring-2 focus:ring-[#4381d1] focus:border-transparent transition bg-gray-50"
                            />
                        </div>

                        <label className="flex items-start gap-3 cursor-pointer">
                            <input
                                name="privacidad"
                                type="checkbox"
                                required
                                className="mt-0.5 w-4 h-4 accent-[#4381d1] flex-shrink-0 cursor-pointer"
                            />
                            <span className="text-sm text-gris-claro leading-relaxed">
                                {en ? "I have read and accept the" : "He leído y acepto la"}{" "}
                                <Link
                                    href="/legal/politica-de-privacidad"
                                    className="text-[#4381d1] underline hover:text-azul-oscuro transition-colors"
                                >
                                    {en ? "privacy policy" : "política de privacidad"}
                                </Link>
                            </span>
                        </label>

                        <button type="submit" disabled={enviando} className="mt-1 bg-[#f09a00] hover:bg-[#d88800] active:bg-[#c07a00] disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold py-3.5 px-6 rounded-xl transition-colors cursor-pointer text-base tracking-wide shadow-sm">
                            {enviando ? (en ? "Sending..." : "Enviando...") : (en ? "Send enquiry" : "Enviar consulta")}
                        </button>

                        {enviado && (
                            <div role="status" className="flex items-center gap-2 text-green-700 bg-green-50 border border-green-200 rounded-xl px-4 py-3 text-sm font-medium">
                                <span className="text-lg">✓</span> {en ? "Message sent! We will get back to you shortly." : "¡Mensaje enviado! Nos pondremos en contacto contigo pronto."}
                            </div>
                        )}

                        {error && (
                            <div role="alert" className="flex items-center gap-2 text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm font-medium">
                                <span className="text-lg">✕</span> {en ? "Something went wrong. Please try again or contact us on WhatsApp." : "Ha ocurrido un error. Por favor, inténtalo de nuevo o contacta por WhatsApp."}
                            </div>
                        )}

                    </form>
                </div>

            </div>
        </section>
        </>
    );
}

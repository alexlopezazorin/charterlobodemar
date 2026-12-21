"use client";

import { useState } from "react";
import Link from "next/link";
import { PHONE_DISPLAY, PHONE_TEL, whatsappUrl } from "@/lib/contact";

export default function Contacto() {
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

    return (
        <>
        <section className="min-h-screen bg-gradient-to-b from-azul-claro-fondo to-white py-16 px-4">
            <div className="max-w-2xl mx-auto">

                {/* Encabezado */}
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-bold text-azul-oscuro mb-3">Reserva tu salida en velero</h1>
                    <p className="text-gris-claro text-base leading-relaxed">
                        Rellena el formulario o contacta por WhatsApp al{" "}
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
                        para consultar disponibilidad e indicaciones para la reserva.
                    </p>
                </div>

                {/* Tarjeta del formulario */}
                <div className="bg-white rounded-2xl shadow-lg p-8">
                    <form onSubmit={handleSubmit} className="flex flex-col gap-6">

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="nombre" className="text-sm font-semibold text-gray-700"> Nombre* </label>
                            <input
                                id="nombre" name="nombre"
                                type="text"
                                placeholder="Tu nombre completo" autoComplete="name" maxLength={100}
                                required
                                className="border border-gray-200 rounded-xl px-4 py-3 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4381d1] focus:border-transparent transition bg-gray-50"
                            />
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="email" className="text-sm font-semibold text-gray-700"> Correo electrónico* </label>
                            <input
                                id="email" name="email"
                                type="email"
                                placeholder="tucorreo@gmail.com" autoComplete="email" maxLength={254}
                                required
                                className="border border-gray-200 rounded-xl px-4 py-3 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4381d1] focus:border-transparent transition bg-gray-50"
                            />
                        </div>


                        <div className="grid gap-6 sm:grid-cols-2">
                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="telefono" className="text-sm font-semibold text-gray-700">Teléfono*</label>
                                <input id="telefono" name="telefono" type="tel" placeholder="+34 600 000 000" autoComplete="tel" required maxLength={30} className="border border-gray-200 rounded-xl px-4 py-3 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4381d1] focus:border-transparent transition bg-gray-50" />
                            </div>
                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="fecha" className="text-sm font-semibold text-gray-700">Fecha deseada*</label>
                                <input id="fecha" name="fecha" type="date" required className="border border-gray-200 rounded-xl px-4 py-3 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4381d1] focus:border-transparent transition bg-gray-50" />
                            </div>
                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="tipoSalida" className="text-sm font-semibold text-gray-700">Tipo de salida*</label>
                                <select id="tipoSalida" name="tipoSalida" required defaultValue="" className="border border-gray-200 rounded-xl px-4 py-3 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4381d1] focus:border-transparent transition bg-gray-50">
                                    <option value="" disabled>Selecciona una salida</option>
                                    <option value="Atardecer Lobo de Mar Premium (3 horas)">Atardecer Lobo de Mar Premium (3 horas)</option>
                                    <option value="Escapada Katmandú (4 horas)">Escapada Katmandú (4 horas)</option>
                                    <option value="Travesía Lobo de Mar (6 horas)">Travesía Lobo de Mar (6 horas)</option>
                                    <option value="Gran Travesía Lobo de Mar (8 horas)">Gran Travesía Lobo de Mar (8 horas)</option>
                                    <option value="Salida a medida">Salida a medida</option>
                                </select>
                            </div>
                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="personas" className="text-sm font-semibold text-gray-700">Número de personas*</label>
                                <input id="personas" name="personas" type="number" min={1} inputMode="numeric" placeholder="¿Cuántos sois?" required className="border border-gray-200 rounded-xl px-4 py-3 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4381d1] focus:border-transparent transition bg-gray-50" />
                            </div>
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="mensaje" className="text-sm font-semibold text-gray-700"> Mensaje o consulta </label>
                            <textarea
                                id="mensaje" name="mensaje"
                                placeholder="Cuéntanos cualquier detalle adicional" maxLength={2000}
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
                                He leído y acepto la{" "}
                                <Link
                                    href="/legal/politica-de-privacidad"
                                    className="text-[#4381d1] underline hover:text-azul-oscuro transition-colors"
                                >
                                    política de privacidad
                                </Link>
                            </span>
                        </label>

                        <button type="submit" disabled={enviando} className="mt-1 bg-[#f09a00] hover:bg-[#d88800] active:bg-[#c07a00] disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold py-3.5 px-6 rounded-xl transition-colors cursor-pointer text-base tracking-wide shadow-sm">
                            {enviando ? "Enviando..." : "Enviar consulta"}
                        </button>

                        {enviado && (
                            <div role="status" className="flex items-center gap-2 text-green-700 bg-green-50 border border-green-200 rounded-xl px-4 py-3 text-sm font-medium">
                                <span className="text-lg">✓</span> ¡Mensaje enviado! Nos pondremos en contacto contigo pronto.
                            </div>
                        )}

                        {error && (
                            <div role="alert" className="flex items-center gap-2 text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm font-medium">
                                <span className="text-lg">✕</span> Ha ocurrido un error. Por favor, inténtalo de nuevo o contacta por WhatsApp.
                            </div>
                        )}

                    </form>
                </div>

            </div>
        </section>
        </>
    );
}

import Link from "next/link";
import { whatsappUrl } from "@/lib/contact";
export default function PreciosPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-azul-claro-fondo to-white">
      <section className="pt-16 pb-12 px-4 md:px-8 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-azul-oscuro mb-4">
          Precios de alquiler de velero en La Manga
        </h1>

        <p className="text-xl text-gris-claro mb-8 leading-relaxed">
          Consulta el <strong>precio total de cada salida privada</strong> en el velero Katmandú con patrón, desde Puerto Tomás Maestre. Hay experiencias de <strong>3 a 8 horas, desde 300 €</strong>, con baño, paddle surf y snorkel.
        </p>

        <h2 className="text-3xl font-bold text-azul-oscuro mb-4">Experiencias y tarifas por temporada</h2>
        <p className="text-gris-claro mb-8 bg-azul-claro/10 p-4 rounded-lg">
          <strong>Temporada baja:</strong> del 1 de septiembre al 31 de mayo · <strong>Temporada alta:</strong> del 1 de junio al 31 de agosto
        </p>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Atardecer Lobo de Mar Premium */}
          <div className="border-2 border-azul-claro/30 rounded-lg p-8 hover:shadow-xl transition servicio-card">
            <div className="mb-6">
              <h3 className="text-3xl font-bold text-azul mb-2">Atardecer Lobo de Mar Premium</h3>
              <p className="text-gris-claro text-lg">3 horas · Navegación, baño, puesta de sol y regreso disfrutando del skyline iluminado de La Manga.</p>
            </div>

            <div className="mb-6">
              <p className="text-5xl font-bold text-acento">340€ / 390€</p>
              <p className="text-gris-claro text-sm mt-2">Precio total · Baja / Alta</p>
            </div>

            <div className="mb-6 pb-6 border-b border-azul-claro/20">
              <p className="text-gris-claro font-semibold mb-3">Horario:</p>
              <p className="text-gris-claro">19:00-22:00</p>
            </div>

            <div className="mb-6">
              <p className="text-gris-claro font-semibold mb-3">Incluye:</p>
              <ul className="text-gris-claro space-y-2 text-sm">
                <li>✓ Velero Katmandú equipado</li>
                <li>✓ Patrón profesional (+10 años)</li>
                <li>✓ Combustible hasta 2 horas de navegación</li>
                <li>✓ Paddle surf, colchoneta y snorkel</li>
                <li>✓ Seguro de pasajeros y material de seguridad</li>
              </ul>
            </div>

            <div>
              <p className="text-gris-claro font-semibold mb-2">Ideal para:</p>
              <p className="text-gris-claro">Parejas y grupos que buscan la salida más especial del día</p>
            </div>
          </div>

          {/* Escapada Katmandú */}
          <div className="border-2 border-azul-claro/30 rounded-lg p-8 hover:shadow-xl transition servicio-card">
            <div className="mb-6">
              <h3 className="text-3xl font-bold text-azul mb-2">Escapada Katmandú</h3>
              <p className="text-gris-claro text-lg">4 horas · navegar, baño, paddle y snorkel</p>
            </div>

            <div className="mb-6">
              <p className="text-5xl font-bold text-acento">300€ / 350€</p>
              <p className="text-gris-claro text-sm mt-2">Precio total · Baja / Alta</p>
            </div>

            <div className="mb-6 pb-6 border-b border-azul-claro/20">
              <p className="text-gris-claro font-semibold mb-3">Horarios:</p>
              <p className="text-gris-claro">10:00-14:00</p>
            </div>

            <div className="mb-6">
              <p className="text-gris-claro font-semibold mb-3">Incluye:</p>
              <ul className="text-gris-claro space-y-2 text-sm">
                <li>✓ Velero Katmandú</li>
                <li>✓ Patrón profesional (+10 años)</li>
                <li>✓ Navegación y fondeo</li>
                <li>✓ Parada snorkel completa</li>
                <li>✓ Paddle surf, colchoneta y snorkel</li>
              </ul>
            </div>

            <div>
              <p className="text-gris-claro font-semibold mb-2">Ideal para:</p>
              <p className="text-gris-claro">Familias, primeros charters, experiencia equilibrada</p>
            </div>
          </div>

          {/* Travesía Lobo de Mar */}
          <div className="border-2 border-azul-claro/30 rounded-lg p-8 hover:shadow-xl transition servicio-card">
            <div className="mb-6">
              <h3 className="text-3xl font-bold text-azul mb-2">Travesía Lobo de Mar</h3>
              <p className="text-gris-claro text-lg">6 horas · un destino principal, sin prisas</p>
            </div>

            <div className="mb-6">
              <p className="text-5xl font-bold text-acento">390€ / 440€</p>
              <p className="text-gris-claro text-sm mt-2">Precio total · Baja / Alta</p>
            </div>

            <div className="mb-6 pb-6 border-b border-azul-claro/20">
              <p className="text-gris-claro font-semibold mb-3">Horario:</p>
              <p className="text-gris-claro">A convenir con el cliente</p>
            </div>

            <div className="mb-6">
              <p className="text-gris-claro font-semibold mb-3">Incluye:</p>
              <ul className="text-gris-claro space-y-2 text-sm">
                <li>✓ Velero y patrón profesional</li>
                <li>✓ Fondeo largo para baño y snorkel</li>
                <li>✓ Ruta según viento y mar</li>
                <li>✓ Paddle surf, colchoneta y snorkel</li>
                <li>✓ Puedes llevar comida y bebida</li>
              </ul>
            </div>

            <div>
              <p className="text-gris-claro font-semibold mb-2">Ideal para:</p>
              <p className="text-gris-claro">Quienes quieren más tiempo de navegación y fondeo</p>
            </div>
          </div>

          {/* Gran Travesía Lobo de Mar */}
          <div className="border-2 border-acento rounded-lg p-8 hover:shadow-xl transition servicio-card bg-acento/5">
            <div className="mb-6">
              <div className="inline-block bg-acento text-white px-3 py-1 rounded-full text-sm font-bold mb-3">
                MÁS POPULAR
              </div>
              <h3 className="text-3xl font-bold text-azul mb-2">Gran Travesía Lobo de Mar</h3>
              <p className="text-gris-claro text-lg">8 horas · la ruta más completa</p>
            </div>

            <div className="mb-6">
              <p className="text-5xl font-bold text-acento">480€ / 530€</p>
              <p className="text-gris-claro text-sm mt-2">Precio total · Baja / Alta</p>
            </div>

            <div className="mb-6 pb-6 border-b border-azul-claro/20">
              <p className="text-gris-claro font-semibold mb-3">Horario:</p>
              <p className="text-gris-claro">A convenir con el cliente</p>
            </div>

            <div className="mb-6">
              <p className="text-gris-claro font-semibold mb-3">Incluye:</p>
              <ul className="text-gris-claro space-y-2 text-sm">
                <li>✓ Velero Katmandú + patrón (+10 años)</li>
                <li>✓ Más tiempo de navegación y fondeos</li>
                <li>✓ Fondeos icónicos de La Manga</li>
                <li>✓ Experiencia completa del día</li>
                <li>✓ Navegación de largo recorrido</li>
              </ul>
            </div>

            <div>
              <p className="text-gris-claro font-semibold mb-2">Ideal para:</p>
              <p className="text-gris-claro">Quienes quieren dedicarle el día completo al mar</p>
            </div>
          </div>
        </div>

        <h2 className="text-3xl font-bold text-azul-oscuro mb-6 mt-12">Qué incluye el precio</h2>
        <div className="bg-green-50 border-2 border-green-300 rounded-lg p-8 mb-12">
          <ul className="grid gap-3 text-gris-claro sm:grid-cols-2">
            <li>✓ Alquiler del velero Katmandú</li>
            <li>✓ Patrón profesional con más de 10 años de experiencia</li>
            <li>✓ Seguro de pasajeros</li>
            <li>✓ Paddle surf y colchoneta</li>
            <li>✓ Material de snorkel</li>
            <li>✓ Material de seguridad</li>
            <li>✓ Combustible hasta 2 horas de navegación</li>
            <li>✓ Limpieza final</li>
          </ul>
          <p className="mt-5 text-gris-claro">
            Puedes llevar tu propia comida y bebida. Si buscas la salida de última hora de la tarde, mira la página del{" "}
            <Link href="/atardecer-velero-la-manga" className="font-bold text-azul underline underline-offset-4">
              atardecer en velero en La Manga
            </Link>
            .
          </p>
        </div>

        <h2 className="text-3xl font-bold text-azul-oscuro mb-6 mt-12">Preguntas sobre precios</h2>
        <div className="space-y-6 mb-12">
          <div className="border-b pb-6">
            <h3 className="text-lg font-bold text-azul-oscuro mb-3">¿Qué incluye el precio de la salida?</h3>
            <p className="text-gris-claro">
              El precio incluye el alquiler de la embarcación, patrón profesional, seguro de pasajeros, paddle surf y colchoneta, material de snorkel y de seguridad, combustible hasta 2 horas de navegación y limpieza final.
            </p>
          </div>
          <div className="border-b pb-6">
            <h3 className="text-lg font-bold text-azul-oscuro mb-3">¿Cuál es la política de cancelación?</h3>
            <p className="text-gris-claro">
              Se devuelve el 100 % de la señal si se cancela antes de 5 días de la salida, el 50 % si se cancela entre 4 y 2 días antes, y el 0 % si se cancela el día de antes o el mismo día de la salida.
            </p>
          </div>
          <div className="pb-6">
            <h3 className="text-lg font-bold text-azul-oscuro mb-3">¿Puedo llevar comida y bebida?</h3>
            <p className="text-gris-claro">Sí, puedes llevar tu propia comida y bebida a bordo.</p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-azul to-azul-claro p-8 rounded-lg text-white text-center">
          <h2 className="text-3xl font-bold mb-3">¿Listo para el alquiler de velero en La Manga?</h2>
          <p className="mb-6">Consulta disponibilidad para la fecha y la salida que prefieras.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={whatsappUrl()} className="bg-white text-azul font-bold py-3 px-8 rounded-lg hover:bg-azul-claro transition-colors cursor-pointer">
              WhatsApp: +34 637 715 281
            </a>
            <a href="mailto:lobodemarcharter@gmail.com" className="border-2 border-white text-white font-bold py-3 px-8 rounded-lg hover:bg-white/10 transition-colors cursor-pointer">
              Email: lobodemarcharter@gmail.com
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

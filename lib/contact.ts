export const PHONE_DISPLAY = "+34 637 715 281";
export const PHONE_TEL = "tel:+34637715281";

const WHATSAPP_NUMBER = "34637715281";

export const WHATSAPP_GENERAL_MESSAGE =
  "Hola, quiero consultar disponibilidad para una salida en velero. Fecha: ___. Tipo de salida: ___. Somos ___ personas.";

export function whatsappUrl(message: string = WHATSAPP_GENERAL_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function whatsappSalidaUrl(salida: string, temporada?: string) {
  const detalleTemporada = temporada ? ` (${temporada.toLowerCase()})` : "";
  return whatsappUrl(
    `Hola, quiero consultar disponibilidad para ${salida}${detalleTemporada}. Fecha: ___. Somos ___ personas.`,
  );
}

export const WHATSAPP_GENERAL_MESSAGE_EN =
  "Hello, I'd like to check availability for a sailing trip. Date: ___. Type of trip: ___. There are ___ of us.";

export function whatsappUrlEn(message: string = WHATSAPP_GENERAL_MESSAGE_EN) {
  return whatsappUrl(message);
}

export function whatsappSalidaUrlEn(trip: string, season?: "low" | "high") {
  const seasonDetail = season ? ` (${season} season)` : "";
  return whatsappUrl(
    `Hello, I'd like to check availability for ${trip}${seasonDetail}. Date: ___. There are ___ of us.`,
  );
}

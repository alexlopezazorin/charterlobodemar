export type Lang = "es" | "en";

/** Pares de rutas ES ↔ EN que tienen versión en ambos idiomas. */
export const ROUTE_PAIRS: Array<{ es: string; en: string }> = [
  { es: "/", en: "/en" },
  { es: "/charter-velero-con-patron", en: "/en/sailboat-charter-skipper-la-manga" },
  { es: "/precios-charter", en: "/en/charter-prices-la-manga" },
  { es: "/contacto", en: "/en/contact" },
  { es: "/preguntas-frecuentes", en: "/en/faq" },
  { es: "/atardecer-velero-la-manga", en: "/en/sunset-sailing-la-manga" },
  { es: "/charter-velero-con-patron", en: "/en/private-sailboat-charter-la-manga" },
];

export function isEnglishPath(pathname: string | null): boolean {
  return pathname === "/en" || (pathname?.startsWith("/en/") ?? false);
}

/** Ruta equivalente en inglés de una ruta española (o la home en inglés si no tiene par). */
export function englishPathFor(pathname: string | null): string {
  if (!pathname) return "/en";
  if (isEnglishPath(pathname)) return pathname;
  const pair = ROUTE_PAIRS.find((p) => p.es === pathname);
  return pair ? pair.en : "/en";
}

/** Ruta equivalente en español de una ruta inglesa (o la home si no tiene par). */
export function spanishPathFor(pathname: string | null): string {
  if (!pathname) return "/";
  if (!isEnglishPath(pathname)) return pathname;
  const pair = ROUTE_PAIRS.find((p) => p.en === pathname);
  return pair ? pair.es : "/";
}

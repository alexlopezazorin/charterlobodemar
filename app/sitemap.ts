import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

const LAST_UPDATED = new Date("2026-12-28T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "", priority: 1 },
    { path: "/charter-velero-con-patron", priority: 0.95 },
    { path: "/atardecer-velero-la-manga", priority: 0.95 },
    { path: "/precios-charter", priority: 0.95 },
    { path: "/escapada-velero-cerca-cartagena-san-javier-murcia", priority: 0.85 },
    { path: "/en", priority: 0.9 },
    { path: "/en/sailboat-charter-skipper-la-manga", priority: 0.9 },
    { path: "/en/sunset-sailing-la-manga", priority: 0.9 },
    { path: "/en/charter-prices-la-manga", priority: 0.9 },
    { path: "/en/private-sailboat-charter-la-manga", priority: 0.85 },
    { path: "/en/contact", priority: 0.85 },
    { path: "/en/faq", priority: 0.75 },
    { path: "/contacto", priority: 0.9 },
    { path: "/la-manga", priority: 0.85 },
    { path: "/snorkel-velero-lamanga", priority: 0.8 },
    { path: "/preguntas-frecuentes", priority: 0.8 },
    { path: "/fondear-lamanga", priority: 0.7 },
  ];

  return routes.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: LAST_UPDATED,
    priority: route.priority,
  }));
}

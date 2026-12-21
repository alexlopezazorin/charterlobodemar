import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

const LAST_UPDATED = new Date("2026-12-21T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "", priority: 1 },
    { path: "/charter-velero-con-patron", priority: 0.95 },
    { path: "/atardecer-velero-la-manga", priority: 0.95 },
    { path: "/precios-charter", priority: 0.95 },
    { path: "/escapada-velero-cerca-cartagena-san-javier-murcia", priority: 0.85 },
    { path: "/en/private-sailboat-charter-la-manga", priority: 0.85 },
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

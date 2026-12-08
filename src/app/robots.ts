import type { MetadataRoute } from "next";
import { urlSitio } from "@/lib/meta";

export const dynamic = "force-dynamic";

/// Robots para buscadores: todo lo público indexable (incluidas las imágenes
/// públicas servidas desde /api/imagenes), con el panel, el resto de la API
/// y las páginas de sesión fuera del alcance. Referencia al sitemap.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/api/imagenes/"],
        disallow: ["/panel", "/api", "/login"],
      },
    ],
    sitemap: `${urlSitio()}/sitemap.xml`,
  };
}
import type { Metadata } from "next";

/// Metadatos compartidos del sitio (SEO). Un solo lugar para el nombre, la
/// descripción y la URL base, así las páginas no repiten estos datos y el
/// sitemap/robots no se desincronizan del layout.

export const NOMBRE_SITIO = "CFL 401 Azul";

export const DEFAULT_TITLE = "CFL 401 Azul — Formación Profesional";

export const DESCRIPCION_SITIO =
  "Centro de Formación Laboral N° 401 de Azul (Buenos Aires). Cursos de formación profesional gratuitos y con validez oficial, noticias e inscripciones.";

/// Imagen Open Graph y Twitter Card por defecto para enlaces institucionales
/// o cuando un recurso (curso/noticia) no cuenta con imagen propia.
export const DEFAULT_OG_IMAGE = "/opengraph-image.png";

/// URL base del sitio para metadatos, sitemap y robots. En producción se define
/// `SITE_URL` (ej: https://cfl401.ejemplo.edu.ar). Si falta no se rompe, pero se
/// avisa por log: en producción el fallback a localhost haría que los metadatos
/// y el sitemap apunten a una dirección que no existe.
export function urlSitio(): string {
  const configurada = process.env.SITE_URL?.trim();
  if (!configurada) {
    if (process.env.NODE_ENV === "production") {
      console.warn(
        "[meta] Falta SITE_URL: el sitemap, robots y los metadatos usarán " +
          "http://localhost:4088. Definila con la URL pública del sitio."
      );
    }
    return "http://localhost:4088";
  }
  return configurada.replace(/\/+$/, "");
}

/// Convierte HTML del panel en una descripción de texto plano (una línea) para
/// los meta tags: los motores no muestran etiquetas, así que se las quita.
export function textoParaMeta(html: string | null | undefined): string {
  return (html ?? "")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 160);
}

/// Construye metadatos dinámicos (canonical, Open Graph y Twitter Cards) para
/// secciones públicas, evaluando `urlSitio()` en runtime.
export function metadataSeccion({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title,
      description,
      url: `${urlSitio()}${path}`,
      images: [
        {
          url: DEFAULT_OG_IMAGE,
          width: 1200,
          height: 630,
          alt: `${title} — ${NOMBRE_SITIO}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
  };
}
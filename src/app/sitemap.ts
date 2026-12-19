import type { MetadataRoute } from "next";
import { SITIO_URL } from "@/shared/config/sitio";
import { paginasProducto } from "@/shared/data/paginasProducto";

/**
 * El sitemap de un sitio de UNA sola ruta.
 *
 * Las anclas (#productos, #eventos…) NO van aqui: para un buscador
 * `/#productos` y `/` son la misma URL, asi que listarlas no agrega paginas,
 * solo repite la misma nueve veces. Existe igual porque sin sitemap Google
 * tarda mas en descubrir un dominio nuevo, y este dominio es nuevo.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITIO_URL,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    /* Las paginas de producto SI son URLs distintas, y son las que tienen que
       ganar "sangría" y "miguelito": van todas. */
    ...paginasProducto.map((p) => ({
      url: `${SITIO_URL}/${p.ruta}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}

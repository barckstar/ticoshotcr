import { z } from "zod";
import { ColorProducto } from "@/shared/types/producto";
import crudo from "./paginasProducto.json";

/**
 * Los productos que tienen PAGINA PROPIA (`/sangria`, `/miguelito`).
 *
 * Existen por SEO, no por navegacion. Google posiciona URLs, no secciones: con
 * todo en `/`, la portada intentaba ganar a la vez "licores artesanales",
 * "sangría" y "miguelito", y una sola pagina no gana tres busquedas distintas.
 * Cada producto con su URL lleva su propio titulo, su <h1> y su JSON-LD de
 * `Product`. El carrito y el checkout siguen siendo drawers.
 *
 * EL CHILIGUARO NO ESTA, Y A PROPOSITO. "Chiliguaro" es marca registrada de
 * otro (ver PENDIENTE.md) y el dueño decidio no empujar esa palabra hasta
 * resolver el nombre. Agregarlo aqui es una linea, pero es una decision legal,
 * no tecnica.
 *
 * La lista vive aqui, en `shared/`, porque la leen dos: la ruta de `app/` y
 * el catalogo, que enlaza cada tarjeta a su pagina.
 */
const PaginaSchema = z.object({
  /* El id del producto. Validado contra el enum: un producto mal escrito
     rompe el build y no deja una pagina huerfana. */
  producto: ColorProducto,
  /* El segmento de la URL. Sin tildes ni mayusculas: se escribe a mano en
     WhatsApp y una URL con "í" se rompe al copiarla. */
  ruta: z.string().regex(/^[a-z]+$/),
  h1: z.string().min(1),
  /* Lo que sale en la pestaña y como enlace azul en Google. Google corta cerca
     de los 60 caracteres, y la plantilla le agrega " | Ticoshot" (11). */
  tituloSeo: z.string().min(1).max(50),
  entradilla: z.string().min(1),
});

export type PaginaProducto = z.infer<typeof PaginaSchema>;

export const paginasProducto: PaginaProducto[] = z
  .array(PaginaSchema)
  .refine((l) => new Set(l.map((p) => p.ruta)).size === l.length, {
    message: "Hay rutas de producto repetidas en paginasProducto.json",
  })
  .parse(crudo);

/** La ruta de la pagina de un producto, o `null` si no tiene pagina. */
export function rutaDeProducto(id: string): string | null {
  const pagina = paginasProducto.find((p) => p.producto === id);
  return pagina ? `/${pagina.ruta}` : null;
}

/**
 * Que se ensena de una lista que mezcla contenido real y marcadores.
 *
 * MIENTRAS EL SITIO NO ESTA PUBLICADO, se ensena TODO: los marcadores son la
 * forma en que el propio sitio le recuerda al cliente lo que falta, y ahi
 * tienen que verse.
 *
 * AL PUBLICAR, los marcadores desaparecen solos. Un aviso de "no publicar asi"
 * o un "Por confirmar con el cliente" no tienen nada que hacer delante de un
 * comprador. Lo que NO se hace es rellenar el hueco: si no queda nada real, la
 * lista queda vacia y quien la pinta decide esconder la seccion entera.
 *
 * Asi, abrir el sitio es cambiar UNA bandera (`negocio.publicado`) y no
 * acordarse de limpiar tres archivos a mano.
 */
export function publicables<T>(
  items: readonly T[],
  publicado: boolean,
  esReal: (item: T) => boolean,
): T[] {
  return publicado ? items.filter(esReal) : [...items];
}

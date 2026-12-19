import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { productos, productoPorId } from "@/shared/data/productos";
import { paginasProducto, rutaDeProducto } from "@/shared/data/paginasProducto";
import { negocio, enlaceWhatsApp } from "@/shared/config/negocio";
import { formatoColones } from "@/shared/lib/formatoColones";
import {
  EtiquetaJsonLd,
  jsonLdMigas,
  jsonLdProducto,
} from "@/shared/lib/jsonLd";
import { Contenedor } from "@/shared/components/ui/Contenedor";
import { Tarjeta } from "@/shared/components/ui/Tarjeta";
import { BotonEnlace } from "@/shared/components/ui/Boton";
import { IconoFrio, IconoWhatsApp } from "@/shared/components/ui/Iconos";
import { Playa } from "@/shared/components/ui/UnionSeccion";
import { BotonAgregar } from "@/features/catalogo/components/BotonAgregar";
import { rituales } from "@/features/ritual/components/Ritual";
import { preguntas } from "@/features/faq/components/Faq";

/**
 * LA PAGINA DE UN PRODUCTO: /sangria, /miguelito.
 *
 * Existe para que Google tenga UNA URL por producto que posicionar (ver
 * `shared/data/paginasProducto.ts`). Por eso todo lo de aqui es de servidor y
 * va en el HTML: titulo, <h1>, texto, foto, precio y JSON-LD. Lo unico que
 * cruza al navegador es el boton de agregar, que abre el mismo carrito de la
 * portada — el carrito sigue siendo un drawer, no una pagina.
 *
 * NADA DE ESTE TEXTO ES NUEVO: sale del producto, del ritual, de las preguntas
 * frecuentes y de `negocio.ts`, que son datos confirmados por el cliente. Una
 * pagina de SEO es justo donde da la tentacion de rellenar con adjetivos; se
 * escribe solo lo que es verdad.
 *
 * Es un punto de composicion como `app/page.tsx`: aqui se juntan el catalogo,
 * el ritual y las preguntas, que son features distintas.
 */

// Solo las rutas de `paginasProducto.json`. Cualquier otra —/chiliguaro
// incluida— es un 404, no una pagina armada al vuelo.
export const dynamicParams = false;

export function generateStaticParams() {
  return paginasProducto.map((p) => ({ producto: p.ruta }));
}

function datosDe(ruta: string) {
  const pagina = paginasProducto.find((p) => p.ruta === ruta);
  const producto = pagina ? productoPorId(pagina.producto) : undefined;
  if (!pagina || !producto) notFound();
  return { pagina, producto };
}

export async function generateMetadata({
  params,
}: PageProps<"/[producto]">): Promise<Metadata> {
  const { producto: ruta } = await params;
  const { pagina, producto } = datosDe(ruta);

  const precio =
    producto.precio === null ? "" : ` ${formatoColones(producto.precio)}.`;
  const descripcion = `${pagina.h1} de ${negocio.nombre}: ${producto.resumen}${precio} Artesanal, de ${negocio.ciudad}, ${negocio.provincia}, desde el ${negocio.desde}. Pedí por WhatsApp.`;

  const imagen = producto.imagen?.vertical;

  return {
    title: pagina.tituloSeo,
    description: descripcion,
    alternates: { canonical: `/${pagina.ruta}` },
    openGraph: {
      type: "website",
      locale: "es_CR",
      siteName: negocio.nombre,
      title: `${pagina.h1} | ${negocio.nombre}`,
      description: descripcion,
      url: `/${pagina.ruta}`,
      ...(imagen
        ? {
            images: [
              {
                url: imagen.src,
                width: imagen.ancho,
                height: imagen.alto,
                alt: imagen.alt,
              },
            ],
          }
        : {}),
    },
  };
}

export default async function PaginaDeProducto({
  params,
}: PageProps<"/[producto]">) {
  const { producto: ruta } = await params;
  const { pagina, producto } = datosDe(ruta);

  const ritual = rituales.find((r) => r.producto === producto.id);

  /*
    Las preguntas que le tocan a ESTE producto: todas menos las que preguntan
    por otro ("¿Qué tan fuerte es el chiliguaro?" no va en la de sangría). Las
    generales —envío, edad, cuánto dura— se quedan: son las que decide quien
    esta a punto de comprar.
  */
  const otros = productos.filter((p) => p.id !== producto.id);
  const preguntasDelProducto = preguntas.filter(
    (q) =>
      !otros.some((o) =>
        q.pregunta.toLowerCase().includes(o.nombre.toLowerCase()),
      ),
  );

  const mensaje = `Hola ${negocio.nombre}, quiero pedir ${producto.nombre} (litro).`;

  return (
    <main className="pt-24 sm:pt-28">
      <EtiquetaJsonLd datos={jsonLdProducto(producto, `/${pagina.ruta}`)} />
      <EtiquetaJsonLd datos={jsonLdMigas(producto.nombre, `/${pagina.ruta}`)} />

      <Contenedor>
        {/* Las migas visibles: las mismas del JSON-LD, y la salida a la
            portada para quien llego directo desde Google. */}
        <nav aria-label="Migas de pan" className="text-sm text-texto-suave">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="underline-offset-4 hover:text-acento hover:underline">
                {negocio.nombre}
              </Link>
            </li>
            <li aria-hidden="true">›</li>
            <li aria-current="page" className="font-semibold text-texto">
              {producto.nombre}
            </li>
          </ol>
        </nav>

        <div className="mt-8 grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          {producto.imagen && (
            <div
              data-inclinar=""
              className="relative aspect-4/5 w-full overflow-hidden rounded-3xl shadow-[0_18px_48px_rgba(150,60,30,0.25)]"
            >
              <Image
                src={producto.imagen.vertical.src}
                alt={producto.imagen.vertical.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover"
                /* Es el LCP de esta pagina: se pide de entrada y con
                   prioridad alta (Modern Web Guidance: nunca `lazy` en el
                   elemento LCP). */
                loading="eager"
                fetchPriority="high"
              />
            </div>
          )}

          <div>
            <p className="font-display text-sm font-semibold uppercase tracking-widest text-acento">
              Licor artesanal · {negocio.ciudad}, {negocio.provincia}
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold uppercase tracking-tight text-texto sm:text-5xl">
              {pagina.h1}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-texto">
              {pagina.entradilla}
            </p>

            {producto.advertencia && (
              /* Fondo BLANCO, no el tinte rojo de la tarjeta del catalogo:
                 aqui va sobre el crema y el tinte quedaba en 4,15:1. Rojo
                 sobre blanco da 5,24:1. */
              <p className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-superficie px-3 py-1 text-xs font-semibold uppercase tracking-wide text-acento ring-1 ring-acento/40">
                <IconoFrio className="size-3.5" />
                {producto.advertencia}
              </p>
            )}

            <div className="mt-7">
              {producto.precio === null ? (
                <p className="font-display text-xl font-bold uppercase text-acento">
                  Consultar precio
                </p>
              ) : (
                <p className="font-display text-4xl font-bold tracking-tight text-acento">
                  {formatoColones(producto.precio)}
                  <span className="ml-1.5 text-base font-semibold text-texto-suave">
                    / litro
                  </span>
                </p>
              )}
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <BotonAgregar producto={producto} className="sm:flex-1" />
              <BotonEnlace
                href={enlaceWhatsApp(mensaje)}
                variante="contorno"
                tamano="lg"
                className="sm:flex-1"
              >
                <IconoWhatsApp className="size-5" />
                Pedir por WhatsApp
              </BotonEnlace>
            </div>

            <h2 className="mt-10 font-display text-2xl font-bold uppercase tracking-tight text-texto">
              Qué lleva
            </h2>
            <p className="mt-3 leading-relaxed text-texto">
              {producto.descripcion}
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {producto.notas.map((nota) => (
                <li
                  key={nota}
                  className="rounded-full bg-superficie px-3 py-1 text-xs font-semibold uppercase tracking-wide text-texto-suave ring-1 ring-borde"
                >
                  {nota}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {ritual && (
          <section aria-labelledby="como-se-toma" className="mt-20">
            <h2
              id="como-se-toma"
              className="font-display text-3xl font-bold uppercase tracking-tight text-texto"
            >
              Cómo se toma
            </h2>
            <Tarjeta className="mt-6 p-7">
              <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5 text-sm">
                <dt className="font-semibold text-texto-suave">Temperatura</dt>
                <dd className="text-texto">{ritual.temperatura}</dd>
                <dt className="font-semibold text-texto-suave">Vaso</dt>
                <dd className="text-texto">{ritual.vaso}</dd>
              </dl>
              <ol className="mt-5 list-decimal space-y-2 pl-5 text-texto">
                {ritual.pasos.map((paso) => (
                  <li key={paso}>{paso}</li>
                ))}
              </ol>
              <p className="mt-5 rounded-xl bg-acento/10 p-4 text-sm text-texto">
                {/* Marron y no rojo: el rojo sobre su propio tinte al 10% da 4,47:1,
                    medido con Lighthouse — por debajo del 4,5 de AA. */}
                <strong className="text-texto">El error más común: </strong>
                {ritual.error}
              </p>
            </Tarjeta>
          </section>
        )}

        <section aria-labelledby="preguntas-producto" className="mt-20">
          <h2
            id="preguntas-producto"
            className="font-display text-3xl font-bold uppercase tracking-tight text-texto"
          >
            Preguntas antes de pedir
          </h2>
          <div className="mt-6 space-y-3">
            {preguntasDelProducto.map((q) => (
              <details
                key={q.pregunta}
                className="rounded-2xl bg-superficie p-5 ring-1 ring-borde"
              >
                <summary className="cursor-pointer font-semibold text-texto">
                  {q.pregunta}
                </summary>
                <p className="mt-3 leading-relaxed text-texto">{q.respuesta}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Enlaces internos: llevan a Google (y a la persona) de un producto
            al otro. Si un producto no tiene pagina, va a su tarjeta en la
            portada. */}
        <section aria-labelledby="los-otros" className="mt-20 mb-20">
          <h2
            id="los-otros"
            className="font-display text-3xl font-bold uppercase tracking-tight text-texto"
          >
            Los otros dos
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {otros.map((o) => (
              <li key={o.id}>
                <Link
                  href={rutaDeProducto(o.id) ?? "/#productos"}
                  className="block rounded-2xl bg-superficie p-5 ring-1 ring-borde transition-colors hover:ring-acento"
                >
                  <span className="font-display text-xl font-bold uppercase text-texto">
                    {o.nombre}
                  </span>
                  <span className="mt-1 block text-sm text-texto-suave">
                    {o.resumen}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </Contenedor>

      <Playa a="acento" />
    </main>
  );
}

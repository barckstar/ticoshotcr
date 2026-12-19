"use client";

import { useEffect } from "react";

/**
 * Inclinacion 3D de las tarjetas siguiendo el cursor. Se monta UNA VEZ en el
 * layout, igual que ObservadorRevelado, y no pinta nada.
 *
 * Todo lo que hace es escribir cuatro variables CSS en la tarjeta que esta
 * bajo el cursor —el angulo en X y en Y y la posicion del brillo—; el giro lo
 * pinta CSS (`[data-inclinar]` en globals.css). Asi las tarjetas siguen siendo
 * de servidor: ninguna lleva "use client" ni un manejador propio.
 *
 * UN solo `pointermove` delegado en el documento, no uno por tarjeta: hay
 * decenas en la portada y casi nunca hay mas de una bajo el cursor.
 *
 * Solo con raton de verdad. En tactil no existe "pasar por encima": el giro
 * apareceria al tocar y se quedaria trabado hasta el siguiente toque.
 */

/** Grados maximos de giro. Mas que esto ya no se lee como profundidad sino
 *  como una tarjeta que se cae. */
const MAXIMO = 7;

const PUEDE = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

export function Inclinacion() {
  useEffect(() => {
    const consulta = window.matchMedia(PUEDE);
    let actual: HTMLElement | null = null;
    let ultimo: PointerEvent | null = null;
    let cuadro = 0;

    const soltar = () => {
      if (!actual) return;
      // Sin las variables vuelve al 0 de la regla CSS, con su transicion:
      // la tarjeta se endereza suave, no de golpe.
      for (const v of ["--inc-x", "--inc-y", "--brillo-x", "--brillo-y"]) {
        actual.style.removeProperty(v);
      }
      delete actual.dataset.inclinando;
      actual = null;
    };

    /*
      Se pinta en requestAnimationFrame y no en cada evento: un raton de
      1000 Hz dispara diez `pointermove` por fotograma, y nueve de esos
      calculos no los veria nadie.
    */
    const pintar = () => {
      cuadro = 0;
      if (!actual || !ultimo) return;
      const r = actual.getBoundingClientRect();
      const px = Math.min(Math.max((ultimo.clientX - r.left) / r.width, 0), 1);
      const py = Math.min(Math.max((ultimo.clientY - r.top) / r.height, 0), 1);
      actual.style.setProperty("--inc-x", `${((0.5 - py) * MAXIMO).toFixed(2)}deg`);
      actual.style.setProperty("--inc-y", `${((px - 0.5) * MAXIMO).toFixed(2)}deg`);
      actual.style.setProperty("--brillo-x", `${(px * 100).toFixed(1)}%`);
      actual.style.setProperty("--brillo-y", `${(py * 100).toFixed(1)}%`);
    };

    const mover = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !consulta.matches) {
        soltar();
        return;
      }
      const el =
        e.target instanceof Element
          ? e.target.closest<HTMLElement>("[data-inclinar]")
          : null;
      if (el !== actual) {
        soltar();
        actual = el;
        if (el) el.dataset.inclinando = "";
      }
      if (!actual) return;
      ultimo = e;
      if (!cuadro) cuadro = requestAnimationFrame(pintar);
    };

    document.addEventListener("pointermove", mover, { passive: true });
    // El cursor sale de la ventana sin pasar por otra cosa: sin esto la
    // ultima tarjeta se quedaria torcida.
    document.documentElement.addEventListener("pointerleave", soltar);
    // Al hacer scroll con la rueda el cursor no se mueve pero la tarjeta si:
    // el angulo ya no corresponde a nada.
    window.addEventListener("scroll", soltar, { passive: true });

    return () => {
      document.removeEventListener("pointermove", mover);
      document.documentElement.removeEventListener("pointerleave", soltar);
      window.removeEventListener("scroll", soltar);
      if (cuadro) cancelAnimationFrame(cuadro);
      soltar();
    };
  }, []);

  return null;
}

import { describe, expect, it } from "vitest";
import { publicables } from "./publicable";

const items = [
  { id: 1, real: true },
  { id: 2, real: false },
  { id: 3, real: true },
];
const esReal = (i: { real: boolean }) => i.real;

describe("publicables", () => {
  it("sin publicar ensena todo, marcadores incluidos", () => {
    expect(publicables(items, false, esReal)).toEqual(items);
  });

  it("publicado esconde los marcadores y respeta el orden", () => {
    expect(publicables(items, true, esReal).map((i) => i.id)).toEqual([1, 3]);
  });

  it("publicado y sin nada real devuelve vacio: no se rellena", () => {
    expect(publicables([{ real: false }], true, esReal)).toEqual([]);
  });

  it("no modifica la lista original", () => {
    const copia = [...items];
    publicables(items, true, esReal);
    expect(items).toEqual(copia);
  });
});

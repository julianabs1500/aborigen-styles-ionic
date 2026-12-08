import { describe, it, expect } from "vitest";
import { normalizeColor } from "./colors";

describe("normalizeColor", () => {
  it("convierte hex al color con nombre más cercano", () => {
    expect(normalizeColor("#000000")).toBe("Negro");
    expect(normalizeColor("#FFFFFF")).toBe("Blanco");
    expect(normalizeColor("#FF0000")).toBe("Rojo");
  });

  it("deja los nombres como están, con la primera letra en mayúscula", () => {
    expect(normalizeColor("verde")).toBe("Verde");
    expect(normalizeColor("AZUL")).toBe("Azul");
  });
});

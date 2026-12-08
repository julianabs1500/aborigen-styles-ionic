import { describe, it, expect } from "vitest";
import { buildHref, compareSizes, filterProducts, getFacets, parseFilters } from "./filters";
import { products } from "./products";

describe("parseFilters", () => {
  it("lee listas separadas por comas, números y orden", () => {
    const f = parseFilters({ marca: "Diesel,Vans", min: "50000", orden: "precio-asc", pagina: "3" });
    expect(f.brands).toEqual(["Diesel", "Vans"]);
    expect(f.min).toBe(50000);
    expect(f.sort).toBe("precio-asc");
    expect(f.page).toBe(3);
  });

  it("ignora valores inválidos", () => {
    const f = parseFilters({ min: "abc", orden: "raro", pagina: "-2" });
    expect(f.min).toBe(undefined);
    expect(f.sort).toBe("relevancia");
    expect(f.page).toBe(1);
  });
});

describe("filterProducts", () => {
  it("filtra por marca", () => {
    const brand = products[0].brand;
    const r = filterProducts(products, parseFilters({ marca: brand }));
    expect(r.length).toBeGreaterThan(0);
    expect(r.every((p) => p.brand === brand)).toBe(true);
  });

  it("filtra por rango de precio", () => {
    const r = filterProducts(products, parseFilters({ min: "100000", max: "200000" }));
    expect(r.every((p) => p.price >= 100000 && p.price <= 200000)).toBe(true);
  });

  it("combina filtros: todos deben cumplirse", () => {
    const base = products[0];
    const r = filterProducts(products, parseFilters({ marca: base.brand, categoria: base.category }));
    expect(r.every((p) => p.brand === base.brand && p.category === base.category)).toBe(true);
    expect(r.some((p) => p.id === base.id)).toBe(true);
  });

  it("busca por texto sin distinguir tildes ni mayúsculas", () => {
    const word = products[0].name.split(" ")[0].toUpperCase();
    const r = filterProducts(products, parseFilters({ q: word }));
    expect(r.some((p) => p.id === products[0].id)).toBe(true);
  });

  it("ordena por precio ascendente y descendente", () => {
    const asc = filterProducts(products, parseFilters({ orden: "precio-asc" }));
    const desc = filterProducts(products, parseFilters({ orden: "precio-desc" }));
    expect(asc[0].price).toBeLessThanOrEqual(asc[asc.length - 1].price);
    expect(desc[0].price).toBeGreaterThan(desc[desc.length - 1].price - 1);
  });
});

describe("getFacets", () => {
  it("el contador de un grupo no se ve afectado por su propio filtro", () => {
    const brand = products[0].brand;
    const withFilter = getFacets(products, parseFilters({ marca: brand }));
    const without = getFacets(products, parseFilters({}));
    expect(withFilter.marca).toEqual(without.marca);
  });
});

describe("compareSizes", () => {
  it("ordena letras por talla y números por valor", () => {
    expect(["L", "S", "XL", "M"].sort(compareSizes)).toEqual(["S", "M", "L", "XL"]);
    expect(["10", "9", "10,5", "8"].sort(compareSizes)).toEqual(["8", "9", "10", "10,5"]);
  });
});

describe("buildHref", () => {
  it("conserva los parámetros y reemplaza solo los indicados", () => {
    const href = buildHref("/productos", { marca: "Diesel", pagina: "2" }, { pagina: "3" });
    expect(href).toBe("/productos?marca=Diesel&pagina=3");
  });

  it("elimina un parámetro cuando el valor es undefined", () => {
    expect(buildHref("/productos", { pagina: "2" }, { pagina: undefined })).toBe("/productos");
  });
});

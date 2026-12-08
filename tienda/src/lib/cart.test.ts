import { describe, it, expect } from "vitest";
import { addItem, countItems, removeItem, setQuantity, subtotal, type CartItem } from "./cart";

const base: Omit<CartItem, "quantity"> = {
  skuId: "sku-1",
  productId: "p-1",
  slug: "camiseta",
  name: "Camiseta",
  brand: "Diesel",
  image: "/img.jpg",
  size: "M",
  color: "Negro",
  price: 100000,
  maxStock: 3,
};

describe("carrito", () => {
  it("agrega un producto nuevo", () => {
    const items = addItem([], base);
    expect(items).toHaveLength(1);
    expect(items[0].quantity).toBe(1);
  });

  it("al agregar el mismo SKU suma la cantidad en vez de duplicar la línea", () => {
    const items = addItem(addItem([], base), base, 1);
    expect(items).toHaveLength(1);
    expect(items[0].quantity).toBe(2);
  });

  it("no supera el stock disponible", () => {
    const items = addItem(addItem([], base, 2), base, 5);
    expect(items[0].quantity).toBe(3);
  });

  it("diferencia tallas distintas del mismo producto", () => {
    const items = addItem(addItem([], base), { ...base, skuId: "sku-2", size: "L" });
    expect(items).toHaveLength(2);
  });

  it("setQuantity con 0 o menos elimina la línea", () => {
    const items = setQuantity(addItem([], base), "sku-1", 0);
    expect(items).toHaveLength(0);
  });

  it("setQuantity respeta el stock", () => {
    const items = setQuantity(addItem([], base), "sku-1", 99);
    expect(items[0].quantity).toBe(3);
  });

  it("removeItem quita solo el SKU indicado", () => {
    const items = addItem(addItem([], base), { ...base, skuId: "sku-2" });
    expect(removeItem(items, "sku-1")).toHaveLength(1);
  });

  it("calcula unidades y subtotal", () => {
    const items = addItem(addItem([], base, 2), { ...base, skuId: "sku-2", price: 50000 });
    expect(countItems(items)).toBe(3);
    expect(subtotal(items)).toBe(250000);
  });
});

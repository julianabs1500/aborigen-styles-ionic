"use client";

import { useState } from "react";
import { useCart } from "@/store/cart-store";
import type { Product } from "@/lib/types";
import { compareSizes } from "@/app/lib/filters";

export function AddToCart({ product }: { product: Product }) {
  const add = useCart((s) => s.add);
  const [color, setColor] = useState<string | null>(product.colors[0] ?? null);
  const [size, setSize] = useState<string | null>(null);

  const skusOfColor = product.skus.filter((s) => !color || s.color === color);

  // talla -> ¿hay stock en esa talla para el color elegido?
  const sizeOptions = new Map<string, boolean>();
  for (const s of skusOfColor) {
    if (s.size) sizeOptions.set(s.size, (sizeOptions.get(s.size) ?? false) || s.available);
  }
  const sizes = [...sizeOptions].sort(([a], [b]) => compareSizes(a, b));
  const needsSize = sizes.length > 0;

  const sku = needsSize
    ? skusOfColor.find((s) => s.available && s.size === size)
    : skusOfColor.find((s) => s.available);

  const pickColor = (c: string) => {
    setColor(c);
    setSize(null); // la talla elegida puede no existir en el otro color
  };

  const handleAdd = () => {
    if (!sku) return;
    add({
      skuId: sku.id,
      productId: product.id,
      slug: product.slug,
      name: product.name,
      brand: product.brand,
      image: product.images[0] ?? "",
      size: sku.size,
      color: sku.color,
      price: sku.price,
      maxStock: sku.stock,
    });
  };

  return (
    <div className="space-y-5">
      {product.colors.length > 0 && (
        <fieldset>
          <legend className="mb-2 text-sm font-semibold">Color: <span className="font-normal">{color}</span></legend>
          <div className="flex flex-wrap gap-2">
            {product.colors.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => pickColor(c)}
                aria-pressed={c === color}
                className={`rounded border px-3 py-1.5 text-sm ${c === color ? "border-black bg-black text-white" : "border-neutral-300 hover:border-black"}`}
              >
                {c}
              </button>
            ))}
          </div>
        </fieldset>
      )}

      {needsSize && (
        <fieldset>
          <legend className="mb-2 text-sm font-semibold">Talla</legend>
          <div className="flex flex-wrap gap-2">
            {sizes.map(([s, available]) => (
              <button
                key={s}
                type="button"
                disabled={!available}
                onClick={() => setSize(s)}
                aria-pressed={s === size}
                className={`min-w-12 rounded border px-3 py-1.5 text-sm disabled:cursor-not-allowed disabled:text-neutral-300 disabled:line-through ${
                  s === size ? "border-black bg-black text-white" : "border-neutral-300 enabled:hover:border-black"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </fieldset>
      )}

      <button
        type="button"
        disabled={!sku}
        onClick={handleAdd}
        className="w-full bg-black px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
      >
        {sku ? "Agregar al carrito" : needsSize ? "Elige una talla" : "No disponible"}
      </button>
    </div>
  );
}

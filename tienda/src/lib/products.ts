import raw from "@/data/products.json";
import type { Product } from "./types";
import { normalizeColor } from "./colors";

// "10.5" y "10,5" aparecen mezclados en los datos: se unifican a coma.
const normalizeSize = (s: string) => (/^\d+\.\d+$/.test(s) ? s.replace(".", ",") : s);
const uniq = <T,>(arr: T[]) => [...new Set(arr)];

export const products: Product[] = (raw as unknown as Product[]).map((p) => ({
  ...p,
  colors: uniq(p.colors.map(normalizeColor)),
  sizes: uniq(p.sizes.map(normalizeSize)),
  skus: p.skus.map((s) => ({
    ...s,
    color: s.color ? normalizeColor(s.color) : null,
    size: s.size ? normalizeSize(s.size) : null,
  })),
}));

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

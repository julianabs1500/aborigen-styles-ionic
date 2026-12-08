// Lógica pura del carrito (sin React ni Zustand) para poder testearla fácilmente.

export type CartItem = {
  skuId: string;
  productId: string;
  slug: string;
  name: string;
  brand: string;
  image: string;
  size: string | null;
  color: string | null;
  price: number;
  quantity: number;
  maxStock: number;
};

export function addItem(items: CartItem[], item: Omit<CartItem, "quantity">, qty = 1): CartItem[] {
  const found = items.find((x) => x.skuId === item.skuId);
  if (!found) return [...items, { ...item, quantity: Math.min(qty, item.maxStock) }];
  return items.map((x) =>
    x.skuId === item.skuId ? { ...x, quantity: Math.min(x.quantity + qty, x.maxStock) } : x,
  );
}

export function setQuantity(items: CartItem[], skuId: string, qty: number): CartItem[] {
  if (qty <= 0) return items.filter((x) => x.skuId !== skuId);
  return items.map((x) => (x.skuId === skuId ? { ...x, quantity: Math.min(qty, x.maxStock) } : x));
}

export const removeItem = (items: CartItem[], skuId: string) => items.filter((x) => x.skuId !== skuId);
export const countItems = (items: CartItem[]) => items.reduce((n, x) => n + x.quantity, 0);
export const subtotal = (items: CartItem[]) => items.reduce((n, x) => n + x.price * x.quantity, 0);

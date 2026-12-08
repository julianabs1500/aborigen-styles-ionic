import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { addItem, setQuantity, removeItem, type CartItem } from "@/lib/cart";

type State = {
  items: CartItem[];
  isOpen: boolean;
  add: (item: Omit<CartItem, "quantity">, qty?: number) => void;
  setQty: (skuId: string, qty: number) => void;
  remove: (skuId: string) => void;
  clear: () => void;
  open: () => void;
  close: () => void;
};

export const useCart = create<State>()(
  persist(
    (set) => ({
      items: [],
      isOpen: false,
      add: (item, qty = 1) => set((s) => ({ items: addItem(s.items, item, qty), isOpen: true })),
      setQty: (skuId, qty) => set((s) => ({ items: setQuantity(s.items, skuId, qty) })),
      remove: (skuId) => set((s) => ({ items: removeItem(s.items, skuId) })),
      clear: () => set({ items: [] }),
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
    }),
    {
      name: "cart-v1",
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ items: s.items }),
      skipHydration: true, // se rehidrata en el cliente con <CartHydrator />, evita errores de hidratación
    },
  ),
);

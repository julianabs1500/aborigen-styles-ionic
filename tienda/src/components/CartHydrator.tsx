"use client";

import { useEffect } from "react";
import { useCart } from "@/store/cart-store";

// El store usa skipHydration: aquí se carga el carrito guardado en localStorage, una sola vez en el cliente.
export function CartHydrator() {
  useEffect(() => {
    useCart.persist.rehydrate();
  }, []);
  return null;
}

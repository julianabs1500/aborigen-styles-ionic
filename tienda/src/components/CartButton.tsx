"use client";

import { useCart } from "@/store/cart-store";
import { countItems } from "@/lib/cart";

export function CartButton() {
  const open = useCart((s) => s.open);
  const count = useCart((s) => countItems(s.items));

  return (
    <button
      type="button"
      onClick={open}
      aria-label={`Abrir carrito (${count} productos)`}
      className="relative rounded-full p-2 hover:bg-neutral-100"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M3 4h2l2.4 11h10.2L20 7H6.2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="9" cy="19.5" r="1.4" />
        <circle cx="17" cy="19.5" r="1.4" />
      </svg>
      {count > 0 && (
        <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-black px-1 text-xs font-semibold text-white">
          {count}
        </span>
      )}
    </button>
  );
}

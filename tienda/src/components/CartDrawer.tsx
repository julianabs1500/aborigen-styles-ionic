"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/store/cart-store";
import { countItems, subtotal } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { IMAGES_UNOPTIMIZED } from "@/lib/images";

export function CartDrawer() {
  const { items, isOpen, close, setQty, remove } = useCart();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, close]);

  return (
    <>
      <div
        onClick={close}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity ${isOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Carrito de compras"
        aria-hidden={!isOpen}
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-white shadow-xl transition-transform duration-300 ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between border-b border-neutral-200 p-4">
          <h2 className="text-lg font-semibold">Carrito ({countItems(items)})</h2>
          <button type="button" onClick={close} aria-label="Cerrar carrito" className="rounded p-1 text-2xl leading-none hover:bg-neutral-100">
            ×
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
            <p className="text-neutral-500">Tu carrito está vacío.</p>
            <Link href="/productos" onClick={close} className="underline">Ver productos</Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-neutral-100 overflow-y-auto p-4">
              {items.map((item) => (
                <li key={item.skuId} className="flex gap-3 py-4">
                  <div className="relative h-24 w-20 shrink-0 bg-neutral-100">
                    {item.image && (
                      <Image src={item.image} alt={item.name} fill sizes="80px" unoptimized={IMAGES_UNOPTIMIZED} className="object-cover" />
                    )}
                  </div>
                  <div className="flex flex-1 flex-col text-sm">
                    <Link href={`/producto/${item.slug}`} onClick={close} className="line-clamp-2 font-medium hover:underline">
                      {item.name}
                    </Link>
                    <span className="text-neutral-500">
                      {[item.color, item.size && `Talla ${item.size}`].filter(Boolean).join(" · ")}
                    </span>
                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center rounded border border-neutral-300">
                        <button type="button" aria-label="Quitar una unidad" onClick={() => setQty(item.skuId, item.quantity - 1)} className="px-2 py-1">−</button>
                        <span className="min-w-6 text-center">{item.quantity}</span>
                        <button
                          type="button"
                          aria-label="Agregar una unidad"
                          disabled={item.quantity >= item.maxStock}
                          onClick={() => setQty(item.skuId, item.quantity + 1)}
                          className="px-2 py-1 disabled:text-neutral-300"
                        >
                          +
                        </button>
                      </div>
                      <span className="font-semibold">{formatPrice(item.price * item.quantity)}</span>
                    </div>
                    <button type="button" onClick={() => remove(item.skuId)} className="mt-1 self-start text-xs text-neutral-500 underline">
                      Eliminar
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="space-y-3 border-t border-neutral-200 p-4">
              <div className="flex justify-between font-semibold">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal(items))}</span>
              </div>
              <Link
                href="/checkout"
                onClick={close}
                className="block bg-black px-6 py-3 text-center text-sm font-semibold uppercase tracking-wide text-white"
              >
                Finalizar compra
              </Link>
            </div>
          </>
        )}
      </aside>
    </>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/store/cart-store";
import { countItems, subtotal } from "@/lib/cart";
import { formatPrice } from "@/lib/format";

// Checkout simulado: valida el formulario, vacía el carrito y muestra una confirmación. No envía datos a ningún sitio.
export default function CheckoutPage() {
  const { items, clear } = useCart();
  const [order, setOrder] = useState<string | null>(null);

  if (order) {
    return (
      <main className="mx-auto max-w-lg px-4 py-16 text-center">
        <h1 className="text-2xl font-semibold">¡Gracias por tu compra!</h1>
        <p className="mt-2 text-neutral-600">Tu pedido <strong>{order}</strong> fue registrado (simulación).</p>
        <Link href="/productos" className="mt-6 inline-block underline">Seguir comprando</Link>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="mx-auto max-w-lg px-4 py-16 text-center">
        <p className="text-neutral-600">Tu carrito está vacío.</p>
        <Link href="/productos" className="mt-4 inline-block underline">Ver productos</Link>
      </main>
    );
  }

  return (
    <main className="mx-auto grid max-w-screen-lg gap-10 px-4 py-8 md:grid-cols-2">
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          setOrder(`#${Math.floor(100000 + Math.random() * 900000)}`);
          clear();
        }}
      >
        <h1 className="text-2xl font-semibold">Datos de envío</h1>
        {[
          { name: "nombre", label: "Nombre completo", type: "text", autoComplete: "name" },
          { name: "correo", label: "Correo electrónico", type: "email", autoComplete: "email" },
          { name: "direccion", label: "Dirección", type: "text", autoComplete: "street-address" },
          { name: "ciudad", label: "Ciudad", type: "text", autoComplete: "address-level2" },
        ].map((f) => (
          <label key={f.name} className="block text-sm">
            <span className="mb-1 block font-medium">{f.label}</span>
            <input
              required
              name={f.name}
              type={f.type}
              autoComplete={f.autoComplete}
              className="w-full rounded border border-neutral-300 px-3 py-2"
            />
          </label>
        ))}
        <button type="submit" className="w-full bg-black px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white">
          Confirmar pedido
        </button>
      </form>

      <section aria-label="Resumen del pedido">
        <h2 className="mb-4 text-lg font-semibold">Resumen ({countItems(items)} productos)</h2>
        <ul className="divide-y divide-neutral-100 text-sm">
          {items.map((i) => (
            <li key={i.skuId} className="flex justify-between gap-4 py-3">
              <span>
                {i.quantity} × {i.name}
                <span className="block text-neutral-500">
                  {[i.color, i.size && `Talla ${i.size}`].filter(Boolean).join(" · ")}
                </span>
              </span>
              <span>{formatPrice(i.price * i.quantity)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 flex justify-between border-t border-neutral-200 pt-4 font-semibold">
          <span>Total</span>
          <span>{formatPrice(subtotal(items))}</span>
        </p>
      </section>
    </main>
  );
}

import Link from "next/link";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";

export default function Home() {
  const featured = [...products].sort((a, b) => b.discount - a.discount).slice(0, 8);

  return (
    <main className="mx-auto max-w-screen-2xl px-4">
      <section className="py-16 text-center">
        <h1 className="text-5xl font-black tracking-tight md:text-7xl">BLACK DAYS</h1>
        <p className="mt-4 text-neutral-600">Ropa, calzado y accesorios de marca con descuento.</p>
        <Link
          href="/productos"
          className="mt-8 inline-block bg-black px-8 py-3 text-sm font-semibold uppercase tracking-wide text-white"
        >
          Ver todos los productos
        </Link>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold">Mayores descuentos</h2>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </main>
  );
}

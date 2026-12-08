import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "@/lib/products";
import { formatPrice } from "@/lib/format";
import { IMAGES_UNOPTIMIZED } from "@/lib/images";
import { AddToCart } from "@/components/AddToCart";

export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const product = getProduct((await params).slug);
  return { title: product ? `${product.name} | Tienda` : "Producto no encontrado" };
}

export default async function ProductoPage({ params }: { params: Promise<{ slug: string }> }) {
  const product = getProduct((await params).slug);
  if (!product) notFound();

  return (
    <main className="mx-auto max-w-screen-xl px-4 py-6">
      <nav aria-label="Ruta de navegación" className="mb-4 text-sm text-neutral-500">
        <Link href="/" className="hover:underline">Inicio</Link> /{" "}
        <Link href="/productos" className="hover:underline">Productos</Link> /{" "}
        <Link href={`/productos?categoria=${encodeURIComponent(product.category)}`} className="hover:underline">
          {product.category}
        </Link>
      </nav>

      <div className="grid gap-8 md:grid-cols-[1.4fr_1fr]">
        <div className="grid grid-cols-2 gap-2">
          {product.images.slice(0, 4).map((src, i) => (
            <div key={src} className="relative aspect-[3/4] bg-neutral-100">
              <Image
                src={src}
                alt={`${product.name} – imagen ${i + 1}`}
                fill
                priority={i === 0}
                sizes="(min-width: 768px) 35vw, 50vw"
                unoptimized={IMAGES_UNOPTIMIZED}
                className="object-cover"
              />
            </div>
          ))}
        </div>

        <div className="space-y-5 md:sticky md:top-28 md:self-start">
          <div>
            <p className="text-sm uppercase tracking-wide text-neutral-500">{product.brand}</p>
            <h1 className="text-2xl font-semibold">{product.name}</h1>
          </div>

          <p className="text-xl">
            {product.discount > 0 && (
              <span className="mr-3 text-neutral-400 line-through">{formatPrice(product.listPrice)}</span>
            )}
            <span className="font-semibold">{formatPrice(product.price)}</span>
            {product.discount > 0 && (
              <span className="ml-3 bg-black px-2 py-1 align-middle text-xs font-semibold text-white">
                -{product.discount}%
              </span>
            )}
          </p>

          <AddToCart product={product} />

          {product.description && (
            <div>
              <h2 className="mb-1 text-sm font-semibold">Descripción</h2>
              <p className="text-sm leading-relaxed text-neutral-700">{product.description}</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

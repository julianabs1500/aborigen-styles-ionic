import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/types";
import { formatPrice } from "@/lib/format";
import { IMAGES_UNOPTIMIZED } from "@/lib/images";

export function ProductCard({ product }: { product: Product }) {
  const [main, hover] = product.images;

  return (
    <Link href={`/producto/${product.slug}`} className="group block">
      <div className="relative aspect-[3/4] overflow-hidden bg-neutral-100">
        {main ? (
          <>
            <Image
              src={main}
              alt={product.name}
              fill
              sizes="(min-width: 1024px) 22vw, 50vw"
              unoptimized={IMAGES_UNOPTIMIZED}
              className={`object-cover transition-opacity duration-300 ${hover ? "group-hover:opacity-0" : ""}`}
            />
            {hover && (
              <Image
                src={hover}
                alt=""
                fill
                sizes="(min-width: 1024px) 22vw, 50vw"
                unoptimized={IMAGES_UNOPTIMIZED}
                className="object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
            )}
          </>
        ) : null}
        {product.discount > 0 && (
          <span className="absolute left-2 top-2 bg-black px-2 py-1 text-xs font-semibold text-white">
            {product.discount}%
          </span>
        )}
      </div>
      <div className="mt-2 space-y-0.5">
        <p className="text-xs uppercase tracking-wide text-neutral-500">{product.brand}</p>
        <h3 className="line-clamp-2 text-sm">{product.name}</h3>
        <p className="text-sm">
          {product.discount > 0 && (
            <span className="mr-2 text-neutral-400 line-through">{formatPrice(product.listPrice)}</span>
          )}
          <span className="font-semibold">{formatPrice(product.price)}</span>
        </p>
      </div>
    </Link>
  );
}

import { Suspense } from "react";
import type { Metadata } from "next";
import { products } from "@/lib/products";
import { filterProducts, getFacets, parseFilters, type Params } from "@/app/lib/filters";
import { FilterSidebar } from "@/components/FilterSidebar";
import { Pagination } from "@/components/Pagination";
import { ProductCard } from "@/components/ProductCard";

const PAGE_SIZE = 24;

export const metadata: Metadata = { title: "Productos | Tienda" };

export default async function ProductosPage({ searchParams }: { searchParams: Promise<Params> }) {
  const params = await searchParams;
  const filters = parseFilters(params);

  const result = filterProducts(products, filters);
  const totalPages = Math.max(1, Math.ceil(result.length / PAGE_SIZE));
  const page = Math.min(filters.page, totalPages);
  const pageItems = result.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <main className="mx-auto grid max-w-screen-2xl gap-8 px-4 py-6 md:grid-cols-[260px_1fr]">
      <Suspense fallback={<div className="h-10" />}>
        <FilterSidebar facets={getFacets(products, filters)} total={result.length} />
      </Suspense>

      <section>
        <p className="mb-4 text-sm text-neutral-600">
          {result.length} {result.length === 1 ? "producto" : "productos"}
          {filters.q && <> para “{filters.q}”</>}
        </p>

        {pageItems.length === 0 ? (
          <p className="py-16 text-center text-neutral-500">No hay productos con esos filtros.</p>
        ) : (
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {pageItems.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}

        <Pagination page={page} totalPages={totalPages} params={params} />
      </section>
    </main>
  );
}

import Link from "next/link";
import { buildHref, type Params } from "@/app/lib/filters";

export function Pagination({ page, totalPages, params }: { page: number; totalPages: number; params: Params }) {
  if (totalPages <= 1) return null;

  const href = (n: number) => buildHref("/productos", params, { pagina: n > 1 ? String(n) : undefined });
  const linkClass = "rounded border border-neutral-300 px-4 py-2 text-sm hover:border-black";
  const disabledClass = "rounded border border-neutral-200 px-4 py-2 text-sm text-neutral-300";

  return (
    <nav aria-label="Paginación" className="mt-8 flex items-center justify-center gap-4">
      {page > 1 ? <Link href={href(page - 1)} className={linkClass}>Anterior</Link> : <span className={disabledClass}>Anterior</span>}
      <span className="text-sm">Página {page} de {totalPages}</span>
      {page < totalPages ? <Link href={href(page + 1)} className={linkClass}>Siguiente</Link> : <span className={disabledClass}>Siguiente</span>}
    </nav>
  );
}

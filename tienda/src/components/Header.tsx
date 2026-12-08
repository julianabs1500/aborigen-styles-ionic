import Link from "next/link";
import { CartButton } from "./CartButton";

// Header provisional. Cuando tengas los estilos reales (estilos-seccion.mjs) se reemplaza por el definitivo.
export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-neutral-200 bg-white">
      <div className="bg-black py-1.5 text-center text-xs font-medium tracking-wide text-white">
        BLACK DAYS · Envíos gratis a partir de $350.000
      </div>
      <div className="mx-auto flex max-w-screen-2xl items-center gap-4 px-4 py-3">
        <Link href="/" className="text-2xl font-black tracking-tight">
          PILATOS
        </Link>
        <nav className="hidden gap-6 text-sm font-medium md:flex">
          <Link href="/productos" className="hover:underline">Todos los productos</Link>
          <Link href="/productos?orden=descuento" className="hover:underline">Ofertas</Link>
        </nav>
        <form action="/productos" className="ml-auto flex-1 md:max-w-md">
          <input
            type="search"
            name="q"
            placeholder="Buscar"
            aria-label="Buscar productos"
            className="w-full rounded-full border border-neutral-300 px-4 py-2 text-sm outline-none focus:border-black"
          />
        </form>
        <CartButton />
      </div>
    </header>
  );
}

"use client";

import { useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { FacetOption } from "@/app/lib/filters";

type Facets = Record<"marca" | "categoria" | "talla" | "color", FacetOption[]>;

const LABELS: Record<keyof Facets, string> = {
  marca: "Marca",
  categoria: "Categoría",
  talla: "Talla",
  color: "Color",
};

const SORTS = [
  { value: "relevancia", label: "Relevancia" },
  { value: "precio-asc", label: "Precio: menor a mayor" },
  { value: "precio-desc", label: "Precio: mayor a menor" },
  { value: "descuento", label: "Mayor descuento" },
];

export function FilterSidebar({ facets, total }: { facets: Facets; total: number }) {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  const [open, setOpen] = useState(false); // solo afecta a móvil

  // Cualquier cambio de filtro modifica la URL; la página (servidor) vuelve a filtrar.
  const update = (mutate: (p: URLSearchParams) => void) => {
    const params = new URLSearchParams(sp.toString());
    mutate(params);
    params.delete("pagina");
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const selected = (key: string) => (sp.get(key) ?? "").split(",").filter(Boolean);

  const toggle = (key: string, value: string) =>
    update((p) => {
      const cur = selected(key);
      const next = cur.includes(value) ? cur.filter((v) => v !== value) : [...cur, value];
      if (next.length) p.set(key, next.join(","));
      else p.delete(key);
    });

  const setOrDelete = (key: string, value: string) =>
    update((p) => {
      if (value) p.set(key, value);
      else p.delete(key);
    });

  const hasFilters = ["q", "marca", "categoria", "talla", "color", "min", "max", "orden"].some((k) => sp.has(k));

  return (
    <aside className="md:sticky md:top-28 md:self-start">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="mb-3 w-full rounded border border-neutral-300 px-4 py-2 text-sm font-medium md:hidden"
        aria-expanded={open}
      >
        {open ? "Ocultar filtros" : "Filtros y orden"} · {total} resultados
      </button>

      <div className={`${open ? "block" : "hidden"} space-y-6 md:block`}>
        <label className="block text-sm">
          <span className="mb-1 block font-semibold">Ordenar por</span>
          <select
            value={sp.get("orden") ?? "relevancia"}
            onChange={(e) => setOrDelete("orden", e.target.value === "relevancia" ? "" : e.target.value)}
            className="w-full rounded border border-neutral-300 px-2 py-2"
          >
            {SORTS.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
        </label>

        <fieldset>
          <legend className="mb-2 text-sm font-semibold">Precio (COP)</legend>
          <div className="flex gap-2">
            {(["min", "max"] as const).map((key) => (
              <input
                key={`${key}-${sp.get(key) ?? ""}`} // se reinicia cuando cambia la URL (p. ej. al limpiar)
                type="number"
                min={0}
                inputMode="numeric"
                placeholder={key === "min" ? "Mínimo" : "Máximo"}
                defaultValue={sp.get(key) ?? ""}
                onBlur={(e) => setOrDelete(key, e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
                className="w-full rounded border border-neutral-300 px-2 py-2 text-sm"
              />
            ))}
          </div>
        </fieldset>

        {(Object.keys(facets) as (keyof Facets)[]).map((key) => (
          <fieldset key={key}>
            <legend className="mb-2 text-sm font-semibold">{LABELS[key]}</legend>
            <div className={key === "talla" || key === "color" ? "flex flex-wrap gap-2" : "max-h-56 space-y-1 overflow-y-auto"}>
              {facets[key].map(({ value, count }) => {
                const on = selected(key).includes(value);
                return key === "talla" || key === "color" ? (
                  <button
                    key={value}
                    type="button"
                    onClick={() => toggle(key, value)}
                    aria-pressed={on}
                    className={`rounded border px-3 py-1 text-sm ${on ? "border-black bg-black text-white" : "border-neutral-300 hover:border-black"}`}
                  >
                    {value}
                  </button>
                ) : (
                  <label key={value} className="flex cursor-pointer items-center gap-2 text-sm">
                    <input type="checkbox" checked={on} onChange={() => toggle(key, value)} />
                    <span>{value}</span>
                    <span className="text-neutral-400">({count})</span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        ))}

        {hasFilters && (
          <button
            type="button"
            onClick={() => router.replace(pathname, { scroll: false })}
            className="text-sm underline"
          >
            Limpiar filtros
          </button>
        )}
      </div>
    </aside>
  );
}

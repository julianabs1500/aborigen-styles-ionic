// Los colores de la tienda original vienen mezclados: unos como nombre ("Verde") y otros como hex ("#FF0000").
// Se normalizan al color con nombre más cercano para poder filtrar por ellos.

const PALETTE: Record<string, [number, number, number]> = {
  Negro: [0, 0, 0],
  Blanco: [255, 255, 255],
  Gris: [128, 128, 128],
  Rojo: [200, 30, 30],
  Azul: [30, 60, 200],
  Verde: [40, 150, 60],
  Amarillo: [240, 210, 40],
  Naranja: [240, 130, 30],
  Rosado: [240, 130, 180],
  Morado: [130, 60, 170],
  Café: [110, 70, 40],
  Beige: [225, 205, 170],
};

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();

export function normalizeColor(c: string): string {
  const m = /^#([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return cap(c.trim());

  const n = parseInt(m[1], 16);
  const rgb = [(n >> 16) & 255, (n >> 8) & 255, n & 255];

  let best = "Gris";
  let bestDist = Infinity;
  for (const [name, p] of Object.entries(PALETTE)) {
    const d = p.reduce((acc, v, i) => acc + (v - rgb[i]) ** 2, 0);
    if (d < bestDist) {
      bestDist = d;
      best = name;
    }
  }
  return best;
}

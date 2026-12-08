// Pon NEXT_PUBLIC_IMAGES_UNOPTIMIZED=1 en .env.local para que el navegador pida las imágenes
// directamente al CDN de origen, sin pasar por el optimizador de Next.
export const IMAGES_UNOPTIMIZED = process.env.NEXT_PUBLIC_IMAGES_UNOPTIMIZED === "1";

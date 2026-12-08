import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { CartDrawer } from "@/components/CartDrawer";
import { CartHydrator } from "@/components/CartHydrator";

export const metadata: Metadata = {
  title: "Tienda | Pilatos",
  description: "Tienda online con catálogo, filtros y carrito.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-white text-neutral-900 antialiased">
        <CartHydrator />
        <Header />
        {children}
        <CartDrawer />
        <footer className="mt-16 border-t border-neutral-200 py-8 text-center text-xs text-neutral-500">
          Proyecto de prueba técnica · Catálogo de ejemplo
        </footer>
      </body>
    </html>
  );
}

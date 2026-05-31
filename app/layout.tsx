import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hogar Libre | Casas con INFONAVIT",
  description: "Asesoria inmobiliaria para comprar casa con INFONAVIT o vender tu propiedad."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}

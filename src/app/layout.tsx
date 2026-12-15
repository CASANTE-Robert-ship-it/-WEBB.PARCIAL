
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WEBB.PARCIAL | Digital Experiences",
  description:
    "Proyecto integrador de Programación Web I. Desarrollo web, diseño moderno, tecnología e innovación.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}

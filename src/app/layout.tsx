import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Legends Garage | Colecciona. Restaura. Compite.",
  description: "Descubre autos legendarios, construye tu colección y vive la cultura del motor en Legends Garage.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body>{children}</body></html>;
}

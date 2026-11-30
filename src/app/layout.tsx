import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mathéo Maroille, CV",
  description:
    "CV en ligne d'un étudiant en BUT Informatique, site statique léger.",
};

export const viewport: Viewport = {
  themeColor: "#06070b",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}

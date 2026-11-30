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
      <head>
        <link
          rel="stylesheet"
          href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/print.css`}
          media="print"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

// Favicon integre dans la page (data URI) : aucune requete reseau supplementaire
const icone =
  "data:image/svg+xml," +
  encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' rx='14' fill='#06070b'/><circle cx='32' cy='32' r='20' fill='none' stroke='#ff8a1f' stroke-width='6'/><circle cx='32' cy='32' r='13'/></svg>",
  );

export const metadata: Metadata = {
  icons: { icon: icone },
  title: "Mathéo Maroille, CV",
  description:
    "CV en ligne de Mathéo Maroille, étudiant en BUT Informatique à l'IUT de Lens : expériences, projets et technologies.",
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

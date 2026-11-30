// Après `next build`, retire le JavaScript de Next.js du site exporté.
// Le CV est entièrement statique : navigation par ancres, boutons <details>,
// animations CSS. Aucune hydratation React n'est nécessaire, donc aucun
// script n'a besoin d'être téléchargé ni exécuté. Seul le petit script marqué
// data-garder (mesures de la page) est conservé.
import { readdir, readFile, writeFile, rm } from "node:fs/promises";
import { join } from "node:path";

const dossier = "out";

async function* parcourir(d) {
  for (const e of await readdir(d, { withFileTypes: true })) {
    const chemin = join(d, e.name);
    if (e.isDirectory()) yield* parcourir(chemin);
    else yield chemin;
  }
}

let pages = 0;
let scripts = 0;

for await (const f of parcourir(dossier)) {
  if (f.endsWith(".html")) {
    const source = await readFile(f, "utf8");
    const nettoye = source
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, (s) => {
        // On ne garde que les balises <script> portant data-garder
        if (/^<script\b[^>]*data-garder/.test(s)) return s;
        scripts += 1;
        return "";
      })
      .replace(/<link\b[^>]*(?:rel="modulepreload"|as="script")[^>]*>/g, "")
      .replace(/<link\b[^>]*rel="preload"[^>]*media="print"[^>]*>/g, "");
    await writeFile(f, nettoye);
    pages += 1;
  } else if (
    (f.endsWith(".js") || f.endsWith(".map")) &&
    f.includes(`${join("out", "_next")}`)
  ) {
    // Seuls les fichiers générés par Next.js sont supprimés, pas public/
    await rm(f);
  }
}

console.log(`purge-js : ${scripts} scripts retirés dans ${pages} pages`);

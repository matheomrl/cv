# CV en ligne (Next.js)

Projet du cours « L'écologie et l'IT ». Site de type CV réalisé avec Next.js et exporté en statique.

Site en ligne : https://matheomrl.github.io/cv/

## Prérequis

- Node.js 20 ou plus
- npm

## Commandes

```bash
npm install
npm run dev      # développement sur http://localhost:3000
npm run build    # export statique dans le dossier out/
npm run lint
```

`npm run build` lance aussi `scripts/purge-js.mjs`, qui retire du site exporté le JavaScript de Next.js, inutile pour une page entièrement statique. Pour mesurer la vraie version (Lighthouse, EcoIndex), servez le dossier `out/` plutôt que `npm run dev` :

```bash
python -m http.server 4173 --directory out
```

## Structure

```
src/
  app/            pages et layout (App Router)
  components/     composants réutilisables
  data/cv.ts      contenu du CV
public/           mesure.js (mesures de la page) et print.css (impression)
scripts/          purge-js.mjs
.github/workflows/deploy.yml   déploiement GitHub Pages
```

## Déploiement sur GitHub Pages

1. Pousser le projet sur la branche `main` d'un dépôt GitHub.
2. Dans Settings > Pages, choisir « GitHub Actions » comme source.
3. Chaque push sur `main` lance le build et publie le dossier `out/`.

Le chemin de base (`/nom-du-depot`) est injecté par le workflow via `NEXT_PUBLIC_BASE_PATH`.

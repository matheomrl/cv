# CV en ligne (NextJS)

Projet du cours "L'ecologie et l'IT". Site de type CV realise avec NextJS, exporte en statique.

## Livrables

- Site CV deploye en ligne (GitHub Pages)
- Memoire d'une page maximum : `docs/memoire.md`

## Prerequis

- Node.js 20 ou plus
- npm

## Commandes

```bash
npm install
npm run dev      # developpement sur http://localhost:3000
npm run build    # export statique dans le dossier out/
npm run lint
```

## Structure

```
src/
  app/            pages et layout (App Router)
  components/     composants reutilisables
  data/cv.ts      contenu du CV (a personnaliser)
docs/memoire.md   trame du memoire
.github/workflows/deploy.yml   deploiement GitHub Pages
```

## Deploiement sur GitHub Pages

1. Creer un depot GitHub et y pousser le projet (branche `main`).
2. Dans Settings > Pages, choisir "GitHub Actions" comme source.
3. Chaque push sur `main` lance le build et publie le dossier `out/`.

Le chemin de base (`/nom-du-depot`) est injecte automatiquement par le workflow via `NEXT_PUBLIC_BASE_PATH`.

## A faire

- Personnaliser `src/data/cv.ts`
- Suivre le tutoriel "Learn NextJS" : https://nextjs.org/learn
- Rediger le memoire

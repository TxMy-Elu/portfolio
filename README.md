# Portfolio de Tom Doguet

Site personnel : [www.tom-doguet.app](https://www.tom-doguet.app)

## Lancer le projet

Il faut Node 26 et pnpm.

```bash
pnpm install
pnpm dev
```

Le site s'ouvre sur [http://localhost:3000](http://localhost:3000).

| Commande | Rôle |
|---|---|
| `pnpm dev` | Lancer le site en développement |
| `pnpm build` puis `pnpm start` | Construire et lancer la version de production |
| `pnpm typecheck` | Vérifier les types |

## Où modifier quoi

| Fichier | Contenu |
|---|---|
| `lib/content.ts` | Tous les textes : expériences, formations, projets, compétences, liens |
| `components/site/` | Les sections de la page |
| `app/globals.css` | Les couleurs et les styles communs |
| `app/cv/` | Le CV, imprimable en PDF |
| `lib/matchday.ts` | Les notes des équipes et les formules reprises de matchday-ai |
| `lib/relief.ts` | Le relief 3D des scores, chargé seulement quand la section approche |
| `public/scene/` | Le décor de l'accueil : étoiles, ville et personnage |

## Technique

Next.js, React, TypeScript, Tailwind CSS et three.js. Hébergé sur Vercel.

## Crédits

- Ville de Metz dessinée à partir des données [© OpenStreetMap](https://www.openstreetmap.org/copyright), sous licence ODbL
- Prédictions issues de [matchday-ai](https://github.com/TxMy-Elu/matchday-ai)
- Police [Gabarito](https://fonts.google.com/specimen/Gabarito)

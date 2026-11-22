# Nomad Padel Camp

Site vitrine et back-office du projet client Nomad Padel Camp, développé par VersaTech.

## Périmètre

Quatre pages publiques :

- `/` accueil ;
- `/concept` ;
- `/programme` ;
- `/contact`.

Le back-office Payload est servi sur `/admin`. Aucune réservation, aucun paiement et aucun
compte visiteur. Les contenus, dates et tarifs ne sont publics qu’après validation.

Sans base PostgreSQL joignable, le contenu public retombe sur les textes par défaut prévus par
le chantier Payload. Ce repli concerne le comportement cible après fusion de ce chantier.

## Stack

- Next.js 16 (App Router) et TypeScript ;
- Tailwind CSS ;
- Payload CMS 3.91.0 intégré ;
- PostgreSQL ;
- npm et Node.js `>=20.9.0 <25` (`engines` de `package.json`).

La compilation de production utilise `output: 'standalone'` dans `next.config.ts`.

## Démarrage local

1. Copier `.env.example` vers `.env` et renseigner les valeurs sur la machine, jamais dans Git.
2. Si Docker est disponible, démarrer PostgreSQL avec `docker compose up -d`.
3. Installer les dépendances avec `npm install`.
4. Lancer `npm run dev`.
5. Ouvrir `/admin` pour créer le premier compte administrateur.

Le mot de passe PostgreSQL versionné dans `docker-compose.yml` ne sert qu’en local. Ne pas le
réutiliser sur un serveur. Aucun secret n’est documenté ici.

## Commandes

Scripts de `package.json` :

- `npm run dev` : serveur de développement ;
- `npm run lint` : ESLint ;
- `npm run build` : compilation de production ;
- `npm run start` : lancement de cette compilation (`next start`, pas le `server.js` standalone) ;
- `npm run test:int` : tests Vitest ;
- `npm run test:e2e` : tests Playwright ;
- `npm test` : enchaîne `test:int` puis `test:e2e` ;
- `npm run payload` : CLI Payload (`npm run payload migrate` pour les migrations) ;
- `npm run generate:types` et `npm run generate:importmap` : génération Payload.

Il n’y a pas de script `typecheck`. Le contrôle de types utilisé pour cette livraison est
`npx tsc --noEmit`.

L’image Docker de production démarre avec `node server.js` dans la sortie standalone. Voir
`docs/PREPRODUCTION.md`. Ce document ne met rien en ligne.

## Documentation

- `docs/RECETTE.md` : protocole à exécuter après fusion ;
- `docs/NOTE-LOIC.md` : prise en main du back-office ;
- `docs/PREPRODUCTION.md` : cadrage OVH/Caddy, non appliqué ;
- `docs/ASSETS.md` : charte, typographies et fichiers présents.

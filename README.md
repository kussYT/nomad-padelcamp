# Nomad Padel Camp

Site vitrine et back-office du projet client Nomad Padel Camp, développé par VersaTech.

## Périmètre de la V1

- trois pages publiques : Accueil, Programme et Contact ;
- back-office Payload pour les stages et les médias ;
- aucune réservation, aucun paiement et aucun compte client ;
- contenus, dates et tarifs publiés uniquement après validation du client.

## Stack

- Next.js App Router et TypeScript ;
- Tailwind CSS ;
- Payload CMS intégré ;
- PostgreSQL ;
- npm et Node.js `>=20.9 <25`.

Payload est volontairement épinglé en `3.91.0` avec Next.js `16.4.6`. Ce couple est compatible
avec la version de Node installée sur le poste au démarrage du projet. Une montée de version devra
être testée dans une branche dédiée.

## Démarrage local

1. Copier `.env.example` vers `.env`.
2. Remplacer `PAYLOAD_SECRET` par une valeur longue et aléatoire.
3. Démarrer PostgreSQL et créer la base `nomad_padelcamp`.
4. Installer les dépendances avec `npm install`.
5. Lancer `npm run dev`.
6. Ouvrir `/admin` pour créer le premier compte administrateur.

Ne jamais versionner `.env`, les sauvegardes de base, les exports OVH ou une clé SSH.

## Commandes

- `npm run dev` : développement local ;
- `npm run lint` : contrôle du code ;
- `npm run generate:types` : régénération des types Payload ;
- `npm run build` : compilation de production ;
- `npm run start` : lancement de la compilation de production.

## Structure utile

- `src/app/(frontend)` : site public ;
- `src/app/(payload)` : routes techniques Payload ;
- `src/collections` : modèles du back-office ;
- `src/components` : composants partagés ;
- `docs` : décisions, assets attendus et préparation de la préproduction.

## État des assets

Les cinq JPEG reçus par WhatsApp sont des références de logo sur fonds colorés. Ils ne sont pas
utilisés comme assets définitifs. Attendre la charte officielle et les exports vectoriels ou PNG
transparents avant l’intégration de production.

## Déploiement

La préproduction OVH/Caddy n’est pas activée. Le plan sans effet de bord se trouve dans
`docs/PREPRODUCTION.md`. Aucun nom d’hôte, DNS ou service existant n’a été modifié.

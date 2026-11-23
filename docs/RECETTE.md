# Recette après fusion

Protocole pour le pilote, à exécuter après la fusion des chantiers pages, Payload et formulaire.
Les cases ne sont pas cochées : rien dans ce document n’est un compte-rendu de tests déjà passés.
Utiliser uniquement des données fictives. Ne pas saisir de secret réel, ni un mot de passe OVH,
ni un numéro de téléphone non validé.

Cette branche documente l’état cible. Plusieurs contrôles ci-dessous dépendent de code qui n’est
pas encore dans `feat/recette-livraison`.

## Préparer

- [ ] Copier `.env.example` vers `.env` local, avec des valeurs fictives.
- [ ] Démarrer PostgreSQL dédié à l’essai (`docker compose up -d` si Docker est là).
- [ ] `npm install`
- [ ] `npm run dev`

## Pages

Contrôler `/`, `/concept`, `/programme` et `/contact` :

- [ ] largeur mobile, environ 390 px ;
- [ ] tablette, environ 768 px ;
- [ ] bureau, environ 1280 px.

## Clavier

- [ ] Le menu mobile s’ouvre, se ferme et se parcourt au clavier.
- [ ] Le focus reste visible sur les liens, boutons et champs.
- [ ] Le formulaire de contact se remplit et s’envoie sans souris.

## Médias statiques

- [ ] Le logo du header (`public/nomad/logo.webp`) est chargé.
- [ ] Le hero (`public/nomad/hero.webp`) est chargé.

## Stages

- [ ] Un stage au statut publié est visible sur le site public.
- [ ] Un brouillon est absent du site public.
- [ ] Le même brouillon est absent de `GET /api/stages` appelé sans session.

## Contenu Payload

- [ ] Un texte modifié dans Payload est visible sur le site sans redéploiement.

## Formulaire

- [ ] Envoi valide : message de succès, demande enregistrée.
- [ ] Envoi invalide : erreurs de validation, rien d’enregistré comme demande complète.
- [ ] Opt-in coché : la valeur est enregistrée.
- [ ] Opt-in décoché : la valeur est enregistrée comme refus.
- [ ] Sur Nos stages, « Tenez-moi au courant » préremplit la destination depuis sa carte.
- [ ] Une alerte validée apparaît dans Messages avec le motif « Alerte destination » et la destination choisie. La demande ne crée pas d’abonnement aux actualités.

## Échec SMTP

- [ ] Avec un SMTP injoignable ou refusé, la demande est quand même présente dans Payload.
- [ ] Son champ `notificationStatut` vaut `echec`.

## Accès anonyme

Sans session, refuser l’accès à :

- [ ] Messages ;
- [ ] inscriptions ;
- [ ] export CSV ;
- [ ] collection users.

## Commandes

Scripts réels de `package.json` :

- [ ] `npm run lint`
- [ ] `npm run build`
- [ ] `npm run test:int`
- [ ] `npm run test:e2e`
- [ ] `npm test`

`package.json` n’a pas de script de types. Le contrôle équivalent est :

- [ ] `npx tsc --noEmit`

`npm run start` sert la compilation `next start`. L’image standalone, elle, se lance avec
`node server.js`. Ne pas laisser un serveur ouvert à la fin de la recette.

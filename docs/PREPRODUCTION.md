# Préproduction OVH et Caddy

Ce document est un cadrage. Il n’a pas été appliqué. Installer l’application sur le VPS exige
une autorisation explicite, distincte de ce fichier. Aucun service, aucun DNS, aucun certificat
et aucun fichier Caddy n’ont été modifiés.

## Service applicatif

Prévoir une unité systemd dédiée, ou un équivalent dédié, sous un utilisateur non root.

Repères, à adapter après audit du port et des chemins. Ne pas coller ce bloc sur le serveur
sans autorisation :

```
[Service]
User=nomad
Group=nomad
WorkingDirectory=/opt/nomad-padelcamp
EnvironmentFile=/etc/nomad-padelcamp.env
ExecStart=/usr/bin/node server.js
Restart=on-failure
NoNewPrivileges=true
```

`server.js` est celui de la sortie `output: 'standalone'`. Le processus écoute `PORT` (3000 dans
l’image) et doit lier `HOSTNAME=0.0.0.0` dans le conteneur. Derrière Caddy, ne pas exposer ce
port sur l’interface publique.

L’image est décrite par le `Dockerfile` : `npm ci` puis `npm run build`, puis copie de
`.next/standalone`, de `.next/static` et de `public`. Le gestionnaire du dépôt est npm
(`package-lock.json`). Yarn et pnpm ne font plus partie du Dockerfile.

`NEXT_PUBLIC_SITE_URL` est préfixée `NEXT_PUBLIC_` : Next la fige dans le bundle au moment de
`npm run build`. L’origine de préproduction doit donc être connue à la construction de l’image.

`npm run build` dans ce worktree s’est arrêté avant toute connexion à PostgreSQL et avant la
copie standalone. Next.js 16.4.6 (Turbopack) a répondu :

```
Error: Could not find the Next.js package (next/package.json)
Resolved from: C:\Users\Marius\Projects\nomad-padelcamp-recette\src\app
Filesystem root used for resolution: C:\Users\Marius\Projects\nomad-padelcamp-recette
```

`node_modules` y est une jonction vers le dépôt principal, donc hors de `turbopack.root`.
Turbopack ne compile pas ces fichiers. L’image, elle, fait `npm ci` dans `/app` et n’utilise
pas cette jonction. Cette image n’a pas été construite.

## Base PostgreSQL

Utiliser une base et un rôle dédiés à cette préproduction. Ne pas réutiliser la base de
développement, ni le mot de passe local.

`docker-compose.yml` versionne encore `POSTGRES_PASSWORD: postgres` pour le Postgres de
développement, et `.env.example` reprend cette URL locale. Ce mot de passe n’a pas été retiré :
le remplacer par une variable vide casserait `docker compose up` alors que l’exemple d’URL
contient encore la même valeur. Ce secret local ne doit jamais être repris sur le VPS.

## Sauvegardes

Avant chaque déploiement :

- [ ] sauvegarde de la base dédiée (`pg_dump`), restaurée au moins une fois en essai ;
- [ ] copie du répertoire persistant des médias Payload.

Les médias ne sont pas dans l’image. Payload écrit par défaut dans `media`, monté sur
`/app/media` dans le conteneur, writable par l’uid 1001 (`nextjs`). Un volume Docker ou un
répertoire hôte survit au remplacement de l’image.

## Migrations

Cette branche ne contient pas encore de répertoire `src/migrations`. La commande réelle, une
fois les migrations fournies par le chantier Payload, est :

```
npm run payload migrate
```

L’exécuter contre la base de préproduction avant le redémarrage applicatif. Le `CMD` de
l’image (`node server.js`) ne migre pas. Lancer la commande depuis un contexte qui possède la
CLI Payload et les fichiers de migration, avec le même `DATABASE_URL`, puis redémarrer le
service sur la nouvelle image.

## Admin et GraphQL

L’admin reste derrière la même application, sur `/admin`. Le compte initial s’appuie sur
`ADMIN_EMAIL` et `ADMIN_PASSWORD`, présents seulement dans l’environnement du serveur.
`ADMIN_PASSWORD` est vide dans `.env.example`.

Payload 3 désactive le playground GraphQL en production par défaut
(`graphQL.disablePlaygroundInProduction`, défaut `true`), ainsi que l’introspection
(`disableIntrospectionInProduction`, défaut `true`). Garder `NODE_ENV=production` et ne pas
forcer ces options à `false`. La route source `api/graphql-playground` existe encore dans
l’arbre ; le défaut Payload doit rester en vigueur.

## Indexation et accès

- [ ] `NOMAD_NOINDEX=true` sur le service de préproduction.
- [ ] Authentification basic Caddy : à décider, pas activée.

Esquisse non appliquée, sans nom d’hôte réel :

```
# À écrire seulement après autorisation et audit.
# NOM_D_HOTE_A_RENSEIGNER {
#   header X-Robots-Tag "noindex, nofollow"
#   reverse_proxy 127.0.0.1:PORT_A_RENSEIGNER
# }
```

Valider avec `caddy validate` avant un rechargement. Ne pas redémarrer Caddy brutalement et ne
pas modifier les autres blocs.

## Retour arrière

1. Arrêter le service applicatif.
2. Revenir à l’image ou au commit précédent.
3. Restaurer la sauvegarde de base et la copie des médias prises avant le déploiement.
4. Redémarrer l’unité précédente et vérifier `/` et `/admin`.

Si la nouvelle migration est incompatible avec l’ancien code, la restauration de la base fait
partie du retour arrière. Ne pas se contenter de changer l’image.

## À renseigner après audit

Aucune valeur ci-dessous n’est inventée. Cases vides tant que l’audit n’a pas eu lieu.

DNS :

- [ ] nom d’hôte de préproduction ;
- [ ] enregistrement à créer ou modifier ;
- [ ] TTL constaté.

Certificats :

- [ ] émetteur (Caddy automatique ou certificat déjà en place) ;
- [ ] nom couvert ;
- [ ] date de renouvellement connue.

SMTP :

- [ ] hôte ;
- [ ] port ;
- [ ] compte d’envoi ;
- [ ] expéditeur (`SMTP_FROM`) ;
- [ ] destinataire des demandes (`NOMAD_NOTIFY_EMAIL`, sinon `NOMAD_CONTACT_EMAIL`).

Des captures « Ajouter un compte » existent pour `contact@nomad-padelcamp.com` et
`loic@nomad-padelcamp.com`. Elles ne prouvent pas que les boîtes reçoivent. Une note locale
contient la typo `noamd`. Le téléphone de signature n’est pas validé pour le site : ne pas le
publier.

## Variables d’environnement

Noms seulement. Les secrets restent vides dans Git et se renseignent dans
`/etc/nomad-padelcamp.env` ou l’équivalent, hors dépôt.

| Nom | Rôle |
| --- | --- |
| `DATABASE_URL` | base dédiée de préproduction |
| `PAYLOAD_SECRET` | secret long, généré sur le serveur |
| `NEXT_PUBLIC_SITE_URL` | origine, figée au build |
| `NOMAD_CONTACT_EMAIL` | adresse affichée, repli des notifications |
| `NOMAD_WHATSAPP_NUMBER` | chiffres seuls, seulement si le numéro est validé |
| `NOMAD_NOTIFY_EMAIL` | destinataire des demandes |
| `SMTP_HOST` | hôte SMTP |
| `SMTP_PORT` | port SMTP |
| `SMTP_USER` | identifiant d’envoi |
| `SMTP_PASS` | mot de passe SMTP |
| `SMTP_FROM` | expéditeur |
| `NOMAD_NOINDEX` | `true` en préproduction |
| `ADMIN_EMAIL` | compte Loïc |
| `ADMIN_PASSWORD` | mot de passe de ce compte |

## Ce qui reste interdit sans autorisation

- appliquer l’unité systemd ou démarrer l’image sur le VPS ;
- créer la base de préproduction sur le serveur ;
- éditer Caddy, les DNS ou les certificats ;
- envoyer un message réel par le SMTP OVH.

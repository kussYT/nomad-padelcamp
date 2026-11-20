# Préproduction OVH/Caddy

Ce document est un plan. Il ne doit pas être appliqué avant l’audit du VPS, des DNS et des
services existants.

## Contrôles préalables

1. Inventorier les services, ports, unités systemd, conteneurs et fichiers Caddy déjà présents.
2. Vérifier les ressources disponibles : CPU, mémoire, disque et version de Node/PostgreSQL.
3. Choisir un port local libre pour l’application.
4. Vérifier qu’un nom d’hôte de préproduction est réellement disponible dans la zone DNS.
5. Créer un utilisateur et un répertoire dédiés à l’application, sans réutiliser les secrets d’un
   autre projet.
6. Préparer une base et un rôle PostgreSQL dédiés avec sauvegarde testée.

## Variables attendues sur le serveur

- `DATABASE_URL` : connexion PostgreSQL dédiée ;
- `PAYLOAD_SECRET` : secret unique généré sur le serveur ;
- `NEXT_PUBLIC_SITE_URL` : origine de préproduction validée.

Les valeurs réelles ne doivent pas être inscrites dans Git ni copiées dans ce document.

## Reverse proxy à préparer

Créer un bloc Caddy séparé uniquement après validation du nom d’hôte et du port. Le bloc devra :

- pointer vers l’adresse locale de l’application ;
- ajouter `X-Robots-Tag: noindex, nofollow` ;
- protéger la préproduction par authentification ;
- conserver les autres blocs et imports Caddy inchangés ;
- être validé avec `caddy validate` avant rechargement ;
- être rechargé, jamais redémarré brutalement.

## Déploiement applicatif envisagé

- compilation reproductible avec `npm ci` puis `npm run build` ;
- service systemd dédié avec redémarrage contrôlé ;
- migrations Payload exécutées explicitement ;
- médias persistants hors du répertoire de release ;
- journalisation et procédure de retour arrière documentées ;
- test des pages publiques, de `/admin`, du formulaire et des en-têtes `noindex`.

## Hors périmètre de cette préparation

- aucune modification DNS ;
- aucune édition de Caddy ;
- aucune création de base sur le VPS ;
- aucun nom d’hôte inventé ;
- aucune mise en ligne publique.

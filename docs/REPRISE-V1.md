# Reprise et mise en ligne de la V1 Nomad Padel Camp

## Contenu à conserver

La préproduction du 30 novembre 2026 contient une fiche Équipe publiée nommée « Loïc », avec le rôle « Directeur et accompagnateur », une biographie saisie dans Payload et la photo qu’il a transmise. Conserver cette fiche, son contenu éditorial et son média. Pour la V1, Loïc est le seul profil de l’équipe. Préférer un recadrage d’affichage au buste si utile. Conserver le média source.

Payload en préproduction est la source des textes et médias saisis par Loïc, y compris les brouillons. Avant toute migration, sauvegarder ensemble la base PostgreSQL et le dossier des médias Payload. Vérifier une restauration dans un environnement isolé et relever le nombre de fiches, leurs statuts et leurs médias. Reconcilier les éventuelles modifications faites après la sauvegarde avant la bascule. Éviter toute réinitialisation ou écriture globale de contenu par des données de démonstration.

Le relevé authentifié du 30 novembre ne contient aucune destination ni aucun stage dans les collections dédiées. Les cartes et fiches alors visibles sur la vitrine provenaient des données de secours et de démonstration du code.

## Préparer la V1

1. Créer dans Payload France, Espagne, Maroc et Portugal avec les médias validés par Loïc. Vérifier « À venir » et le formulaire d’alerte présélectionné. Désactiver les stages et profils de démonstration sur la version publique.
2. Préparer la capacité par stage dans Payload. Utiliser les places confirmées pour le décompte. Afficher le nombre restant de cinq à une et « Complet » à zéro. Conserver des libellés clairs entre demande et réservation confirmée.
3. Intégrer les informations juridiques confirmées de l’éditeur et de l’hébergeur, la notice de données personnelles et les coordonnées Nomad validées. Vérifier le formulaire, ses notifications et le parcours d’alerte séparé de l’inscription aux actualités.
4. Déployer une recette isolée avec le contenu actuel sauvegardé, puis vérifier les quatre pages, les images et les liens sur mobile et ordinateur. Vérifier le compte de Loïc et sa capacité à modifier une fiche sans altérer le reste.
5. Après validation de Loïc, migrer le contenu et les médias vers l’environnement de production, vérifier HTTPS, et préparer le retour vers la page d’attente en cas d’incident. Basculer le domaine principal et son www vers la V1. Conserver les entrées de messagerie et l’aperçu privé.

## Newsletter et données personnelles

- Renseigner les variables `NOMAD_LEGAL_*` et `NOMAD_PRIVACY_*` avec Loïc. Confirmer l’identité de l’éditeur, ses mentions d’immatriculation, l’hébergeur et le contact pour les droits. Documenter aussi la localisation, les éventuels transferts et les conditions de traitement du VPS, de la messagerie, des sauvegardes et de l’outil de campagne. Compléter la notice en fonction des prestataires retenus.
- Fixer et appliquer les durées pour les demandes sans suite et les alertes, puis renseigner les durées en mois. Réviser régulièrement les données dans Messages, Inscriptions, la boîte de notification et les copies d’export. Traiter les demandes de retrait, d’accès ou d’effacement également dans les outils tiers et définir la durée de rotation des sauvegardes.
- Après validation des mentions, configurer le SMTP, l’origine publique HTTPS et `NOMAD_NEWSLETTER_ENABLED=true`. Tester la confirmation, la désinscription, le SPF, le DKIM et le DMARC. Toute inscription publique récente demande une confirmation par e-mail. Vérifier les sources des anciens inscrits avant de les inclure dans une campagne.
- Depuis le tableau de bord Payload, télécharger les abonnements actifs juste avant chaque campagne. Le CSV contient l’adresse et son lien de désinscription individuel, et écarte les désinscriptions et les consentements de plus de trois ans. Inclure un lien fonctionnel dans chaque envoi et répercuter les désinscriptions de l’outil d’envoi dans Payload. Supprimer les copies de travail après utilisation. Payload ne réalise pas les envois groupés.
- Configurer des comptes nominatifs et limiter les accès aux personnes autorisées. Payload donne actuellement les mêmes droits à tous les comptes, y compris la gestion des utilisateurs et l’export. Vérifier l’absence de traceurs non essentiels sur l’hébergement final avant ouverture.
- Maintenir le serveur Next derrière un proxy qui contrôle `X-Forwarded-For`. Limiter la journalisation des paramètres d’URL des parcours de confirmation et de désinscription. Le limiteur des formulaires est local au processus Node.

Références CNIL

- [Information des personnes](https://www.cnil.fr/fr/informer-les-personnes)
- [Prospection par voie électronique](https://www.cnil.fr/fr/communication-electronique-quelles-regles)
- [Référentiel de gestion des activités commerciales](https://www.cnil.fr/sites/cnil/files/atoms/files/referentiel_traitements-donnees-caractere-personnel_gestion-activites-commerciales.pdf)
- [Cookies et traceurs](https://www.cnil.fr/fr/cookies-et-autres-traceurs/que-dit-la-loi)

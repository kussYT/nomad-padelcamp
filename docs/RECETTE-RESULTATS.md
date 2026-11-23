# Résultats exécutés après fusion

22 novembre 2026, dépôt principal, branche `feat/livraison-decembre-2026`.
Correctifs : `465d328` (`fix: serve published pages live and keep the hero title intact`).
Rien n’a été poussé, ni déployé. Le `.env` local n’a pas été modifié et n’est pas versionné.

## Commandes

| Commande | Code | Résultat |
| --- | --- | --- |
| `npx tsc --noEmit` | 0 | Aucune erreur, relancé après les correctifs. |
| `npm run lint` | 0 | 4 avertissements dans `src/migrations/20261122_192010_initial.ts` : arguments `payload` et `req` inutilisés dans `up` et `down`. Aucune erreur. |
| `npm run build` | 0 | Compilation réussie. `/`, `/concept`, `/programme`, `/contact`, `/confidentialite` et `/desinscription` sont dynamiques (`ƒ`). Seule `/_not-found` est statique. |
| `npm run test:int` | 1 | `password authentication failed for user "postgres"` (code `28P01`). La suite API est en échec, le test est ignoré. |
| `npx playwright test tests/e2e/frontend.e2e.spec.ts` | 1 | Chromium absent : `C:\Users\Marius\AppData\Local\ms-playwright\chromium-1243\chrome-win64\chrome.exe`. Navigateur non installé. |
| `npm run test:e2e` | non lancé | Même binaire Playwright manquant. Le spec admin crée en plus un utilisateur, donc il exige Postgres. |
| `npm test` | non lancé | Enchaîne `test:int` puis `test:e2e`, déjà bloqués. |

## Postgres

`127.0.0.1:5432` répond. Le processus à l’écoute est `wslrelay.exe`. Aucun service Windows dont le nom contient PostgreSQL. `docker` est absent du PATH. Le dossier `C:\Program Files\PostgreSQL\18` existe. Le `.env` déjà présent a une `DATABASE_URL` et un `PAYLOAD_SECRET` non vides. La connexion avec cette URL échoue : `28P01`, utilisateur `postgres`. Aucune URL n’a été inventée, aucun schéma poussé, aucune fiche créée.

## Parcours dans le navigateur

Un `next dev` tournait déjà (PID 27548, démarré à 20:26, `http://127.0.0.1:3000`, même dépôt). Il a servi les pages. Un second `npm run dev` s’est arrêté tout de suite : « Another next dev server is already running », code 1. Ce serveur préexistant n’a pas été arrêté.

Les pages publiques répondent `200` avec `Cache-Control: no-store`. Logo `GET /nomad/logo.webp` : `200`, `image/webp`, 41578 octets. Hero `GET /nomad/hero.webp` : `200`, `image/webp`, 300588 octets. Les deux images ont une largeur naturelle non nulle (logo 1126 px).

Bureau, largeur 1280 :

- `/` : titre « Soleil, Padel » puis « & Aventure » sur la ligne d’accent, sans répétition. Destinations France, Maroc, Espagne, Sénégal, « À venir ». Bouton « Parler de mon projet ».
- `/concept` : « Présentation à venir. » Aucun profil d’équipe.
- `/programme` : les quatre destinations « À venir », « Aucun stage n’est publié pour le moment. », lien « Parler de mon projet » vers `/contact?motif=sur-mesure`.
- `/contact?motif=sur-mesure` : motif « Sur mesure » présélectionné. Case « Je souhaite recevoir les actualités des stages. » non cochée (`checked` false).
- Envoi invalide (nom `A`, e-mail `pas-un-email`, message `court`) : alerte « Le formulaire contient des erreurs », erreurs sur le nom, l’e-mail et le message. Pas de phrase de confirmation.
- `/confidentialite` : « Texte à faire valider par VersaTech et Loïc avant mise en ligne. »

Mobile, largeur 390, sur `/`, `/concept`, `/programme` et `/contact` : `scrollWidth` égal à 390, pas de débordement horizontal. Le bouton Menu ouvre le panneau (libellé « Fermer », premier lien « Accueil » actif). Échap le referme et rend le focus au bouton Menu. Le bouton Fermer le referme aussi. La règle `.nav-toggle:focus, .site-nav a:focus` (contour 3 px) est bien dans la feuille chargée. Pendant ce contrôle, `document.hasFocus()` valait `false`, donc le contour n’a pas été peint à l’écran.

## Accès anonyme

`GET /api/messages`, `GET /api/inscriptions`, `GET /api/inscriptions-export` et `GET /api/stages` répondent `500` avec `{"message":"There was an error initializing Payload"}`. Ce n’est pas un tableau de demandes. Le refus `401` prévu quand Payload démarre n’a pas été observé : l’initialisation échoue avant le contrôle d’accès, à cause de Postgres.

## Scénarios non faits

- Créer et publier un stage marqué TEST, vérifier qu’il apparaît sans redémarrage, créer un brouillon et vérifier son absence du public et de `GET /api/stages`.
- Envoyer le formulaire en succès, avec et sans opt-in, et lire `notificationStatut` dans Payload.
- SMTP, boîtes mail, numéro de téléphone, VPS, DNS, Caddy.
- Installation du navigateur Playwright.

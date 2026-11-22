import type { SiteContent } from './site'

/**
 * Textes déjà visibles sur la vitrine, repris tels quels comme valeurs par défaut.
 *
 * Structure du hero : `accueil.titre` est la phrase complète
 * (« Soleil, Padel & Aventure »). `accueil.accent` est le fragment surligné
 * (« & Aventure ») lorsqu’il est contenu dans le titre.
 * La page d’accueil actuelle coupe la phrase après « Padel » ; le titre stocké
 * reste la phrase entière, sans saut de ligne.
 *
 * L’accueil n’a pas de titre ni de paragraphe au-dessus des trois cartes.
 * La présentation reprend donc le chapô du hero et la phrase de la page concept.
 * Les sections concept découpent cette même phrase, complétée par le texte des cartes.
 */
export const piliersParDefaut: SiteContent['accueil']['piliers'] = [
  {
    titre: 'Jouer',
    texte: 'Des sessions de padel encadrées dans un cadre dépaysant.',
  },
  {
    titre: 'Découvrir',
    texte: 'Une destination, sa culture et des moments hors des terrains.',
  },
  {
    titre: 'Partager',
    texte: 'Une expérience conviviale pensée pour le groupe.',
  },
]

export const contenuEditorialParDefaut: Omit<SiteContent, 'coordonnees'> = {
  accueil: {
    surtitre: 'Nomad Padel Camp',
    titre: 'Soleil, Padel & Aventure',
    accent: '& Aventure',
    chapo: 'Des évasions padel sous les palmiers.',
    libelleCta: 'Découvrir nos stages',
    presentationTitre: 'Jouer, découvrir, partager',
    presentationTexte:
      'Des évasions padel sous les palmiers. Nomad Padel Camp réunit le plaisir de jouer, la découverte d’une destination et les bons moments partagés en groupe.',
    piliers: piliersParDefaut.map((pilier) => ({ ...pilier })),
  },
  concept: {
    titre: 'Du padel, du soleil et l’envie de partir.',
    chapo:
      'Nomad Padel Camp réunit le plaisir de jouer, la découverte d’une destination et les bons moments partagés en groupe.',
    sections: [
      {
        titre: 'Le jeu',
        texte:
          'Le plaisir de jouer. Des sessions de padel encadrées dans un cadre dépaysant.',
      },
      {
        titre: 'Le voyage',
        texte:
          'La découverte d’une destination, sa culture et des moments hors des terrains.',
      },
      {
        titre: 'La convivialité',
        texte:
          'Les bons moments partagés en groupe. Une expérience conviviale pensée pour le groupe.',
      },
    ],
    equipeTitre: 'L’équipe Nomad',
    equipeVide: 'Présentation à venir.',
  },
  stages: {
    titre: 'Les prochains stages arrivent bientôt.',
    chapo:
      'Les destinations, dates, prestations et tarifs seront affichés ici dès leur validation par Nomad Padel Camp.',
    noteDepart: 'Premiers départs à partir de septembre 2027.',
    surMesureTitre: 'Stages sur mesure',
    surMesureTexte: 'Un projet de séjour en groupe ? Parlons de vos envies.',
    surMesureCta: 'Parler de mon projet',
  },
  contact: {
    titre: 'Parlons de votre prochain séjour.',
    chapo:
      'Le formulaire sera activé lorsque l’adresse professionnelle et le traitement des messages auront été validés.',
  },
  pied: {
    mention: 'Site en préparation — informations à valider avec le client.',
  },
}

export const destinationsDeSecours = [
  { nom: 'France', pays: 'France', accroche: 'À venir' },
  { nom: 'Maroc', pays: 'Maroc', accroche: 'À venir' },
  { nom: 'Espagne', pays: 'Espagne', accroche: 'À venir' },
  { nom: 'Sénégal', pays: 'Sénégal', accroche: 'À venir' },
] as const

function variableEnvironnement(nom: 'NOMAD_CONTACT_EMAIL' | 'NOMAD_WHATSAPP_NUMBER'): string {
  const valeur = process.env[nom]
  return typeof valeur === 'string' ? valeur.trim() : ''
}

/** Coordonnées vides, avec repli e-mail / WhatsApp depuis l’environnement. Jamais de numéro en dur. */
export function coordonneesParDefaut(): SiteContent['coordonnees'] {
  return {
    emailPublic: variableEnvironnement('NOMAD_CONTACT_EMAIL'),
    whatsapp: variableEnvironnement('NOMAD_WHATSAPP_NUMBER'),
    telephone: '',
    telephonePublie: false,
  }
}

export function siteContentParDefaut(): SiteContent {
  return {
    accueil: {
      ...contenuEditorialParDefaut.accueil,
      piliers: contenuEditorialParDefaut.accueil.piliers.map((pilier) => ({ ...pilier })),
    },
    concept: {
      ...contenuEditorialParDefaut.concept,
      sections: contenuEditorialParDefaut.concept.sections.map((section) => ({ ...section })),
    },
    stages: { ...contenuEditorialParDefaut.stages },
    contact: { ...contenuEditorialParDefaut.contact },
    pied: { ...contenuEditorialParDefaut.pied },
    coordonnees: coordonneesParDefaut(),
  }
}

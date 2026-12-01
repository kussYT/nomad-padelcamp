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
    titre: 'Stages encadrés',
    texte: 'Progressez avec un encadrement sur le terrain.',
  },
  {
    titre: 'Destinations ensoleillées',
    texte: 'Découvrez une destination entre deux matchs.',
  },
  {
    titre: 'Convivialité',
    texte: 'Jouez et partagez de bons moments en groupe.',
  },
]

export const contenuEditorialParDefaut: Omit<SiteContent, 'coordonnees'> = {
  accueil: {
    surtitre: 'Nomad Padel Camp',
    titre: 'Soleil, Padel & Aventure',
    accent: '& Aventure',
    chapo: 'Des évasions padel sous les palmiers.',
    libelleCta: 'Découvrir nos stages',
    photo: null,
    presentationPhoto: null,
    destinationsTitre: 'Nos prochaines destinations',
    destinationsCta: 'Voir les stages',
    presentationCta: 'Découvrir le concept',
    surMesurePhoto: null,
    surMesureTitre: '',
    surMesureTexte: '',
    surMesureCta: '',
    presentationTitre: 'L’expérience Nomad Padel Camp',
    presentationTexte:
      'Des évasions padel sous les palmiers. Nomad Padel Camp réunit le plaisir de jouer, la découverte d’une destination et les bons moments partagés en groupe.',
    piliers: piliersParDefaut.map((pilier) => ({ ...pilier })),
  },
  concept: {
    titre: 'Le concept',
    chapo:
      'On part pour jouer au padel. On revient avec de nouveaux réflexes, une destination dans la tête et des gens avec qui on a envie de rejouer.',
    photo: null,
    libelleCta: 'Découvrir nos stages',
    espritTitre: 'L’esprit Nomad',
    destinationsTitre: 'On joue où ?',
    destinationsCta: 'Voir les destinations',
    sections: [
      {
        titre: 'Sur le court',
        texte:
          'Des sessions encadrées pour prendre de meilleurs repères, essayer de nouveaux coups et les retrouver en match.',
      },
      {
        titre: 'Entre deux matchs',
        texte:
          'Du temps pour découvrir les environs et profiter du séjour une fois la raquette rangée.',
      },
      {
        titre: 'En groupe',
        texte:
          'On change de partenaire, on se retrouve après le jeu et on partage les bons moments du séjour.',
      },
    ],
    equipeTitre: 'L’équipe Nomad',
    equipeVide: 'Présentation à venir.',
  },
  stages: {
    titre: 'Nos stages',
    chapo:
      'Des stages de padel pour progresser, voyager et partager de bons moments sur le court.',
    photo: null,
    libelleCta: 'Découvrir nos destinations',
    destinationsTitre: 'Nos destinations',
    departsTitre: 'Prochains départs',
    noteDepart: 'Premiers départs à partir de septembre 2027.',
    surMesureTitre: 'Stages sur mesure',
    surMesureTexte: 'Un projet de séjour en groupe ? Parlons de vos envies.',
    surMesureCta: 'Demander un stage sur mesure',
  },
  contact: {
    titre: 'Nous contacter',
    chapo:
      'Écrivez-nous par le formulaire pour un stage, un départ ou un projet sur mesure.',
    photo: null,
    libelleCta: 'Écrire un message',
    formulaireTitre: 'Votre message',
    liensTitre: 'En direct',
  },
  pied: {
    mention: '',
  },
}

export const destinationsDeSecours = [
  { nom: 'France', pays: 'France', accroche: 'À venir' },
  { nom: 'Maroc', pays: 'Maroc', accroche: 'À venir' },
  { nom: 'Espagne', pays: 'Espagne', accroche: 'À venir' },
  { nom: 'Portugal', pays: 'Portugal', accroche: 'À venir' },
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
    instagram: '',
    facebook: '',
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

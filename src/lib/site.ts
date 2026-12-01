import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'
import { utilisateurApercu } from './apercu'

import { destinationsDeSecours, siteContentParDefaut } from './contenu-defaut'

export type SiteContent = {
  accueil: {
    surtitre: string
    titre: string
    accent: string
    chapo: string
    libelleCta: string
    photo: string | null
    presentationPhoto: string | null
    destinationsTitre: string
    destinationsCta: string
    presentationCta: string
    surMesurePhoto: string | null
    surMesureTitre: string
    surMesureTexte: string
    surMesureCta: string
    presentationTitre: string
    presentationTexte: string
    piliers: { titre: string; texte: string }[]
  }
  concept: {
    titre: string
    chapo: string
    photo: string | null
    libelleCta: string
    espritTitre: string
    destinationsTitre: string
    destinationsCta: string
    sections: { titre: string; texte: string }[]
    equipeTitre: string
    equipeVide: string
  }
  stages: {
    titre: string
    chapo: string
    photo: string | null
    libelleCta: string
    destinationsTitre: string
    departsTitre: string
    noteDepart: string
    surMesureTitre: string
    surMesureTexte: string
    surMesureCta: string
  }
  contact: {
    titre: string
    chapo: string
    photo: string | null
    libelleCta: string
    formulaireTitre: string
    liensTitre: string
  }
  pied: { mention: string }
  coordonnees: {
    emailPublic: string
    whatsapp: string
    instagram: string
    facebook: string
    telephone: string
    telephonePublie: boolean
  }
}

export type DestinationPublique = { nom: string; pays: string; accroche: string; region?: string | null; photoUrl?: string | null }

export type MembreEquipe = {
  nom: string
  role: string
  biographie: string
  photoUrl: string | null
  photoAlt: string
}

type LigneTexte = { titre: string; texte: string }

function estObjet(valeur: unknown): valeur is Record<string, unknown> {
  return typeof valeur === 'object' && valeur !== null && !Array.isArray(valeur)
}

function texte(valeur: unknown, defaut: string): string {
  if (typeof valeur !== 'string') return defaut
  const propre = valeur.trim()
  return propre.length > 0 ? propre : defaut
}

function chaine(valeur: unknown): string {
  return typeof valeur === 'string' ? valeur.trim() : ''
}

function lignes(valeur: unknown, defaut: LigneTexte[]): LigneTexte[] {
  if (!Array.isArray(valeur)) return defaut.map((ligne) => ({ ...ligne }))

  return valeur.flatMap((ligne) => {
    if (!estObjet(ligne)) return []
    const titre = chaine(ligne.titre)
    const corps = chaine(ligne.texte)
    if (!titre && !corps) return []
    return [{ titre, texte: corps }]
  })
}

function fusionCoordonnees(doc: unknown): SiteContent['coordonnees'] {
  const source = estObjet(doc) ? doc : {}
  const emailPublic = chaine(source.emailPublic)
  const whatsapp = chaine(source.whatsapp)

  return {
    emailPublic: emailPublic || chaine(process.env.NOMAD_CONTACT_EMAIL),
    whatsapp: whatsapp || chaine(process.env.NOMAD_WHATSAPP_NUMBER),
    instagram: chaine(source.instagram),
    facebook: chaine(source.facebook),
    telephone: chaine(source.telephone),
    telephonePublie: source.telephonePublie === true,
  }
}

function fusionSite(site: unknown, coordonnees: unknown): SiteContent {
  const defaut = siteContentParDefaut()
  const source = estObjet(site) ? site : {}
  const accueil = estObjet(source.accueil) ? source.accueil : {}
  const concept = estObjet(source.concept) ? source.concept : {}
  const stages = estObjet(source.stages) ? source.stages : {}
  const contact = estObjet(source.contact) ? source.contact : {}
  const pied = estObjet(source.pied) ? source.pied : {}

  return {
    accueil: {
      surtitre: texte(accueil.surtitre, defaut.accueil.surtitre),
      titre: texte(accueil.titre, defaut.accueil.titre),
      accent: texte(accueil.accent, defaut.accueil.accent),
      chapo: texte(accueil.chapo, defaut.accueil.chapo),
      libelleCta: texte(accueil.libelleCta, defaut.accueil.libelleCta),
      photo: imageEditoriale(accueil.photo),
      presentationPhoto: imageEditoriale(accueil.presentationPhoto),
      destinationsTitre: texte(accueil.destinationsTitre, defaut.accueil.destinationsTitre),
      destinationsCta: texte(accueil.destinationsCta, defaut.accueil.destinationsCta),
      presentationCta: texte(accueil.presentationCta, defaut.accueil.presentationCta),
      surMesurePhoto: imageEditoriale(accueil.surMesurePhoto),
      surMesureTitre: chaine(accueil.surMesureTitre),
      surMesureTexte: chaine(accueil.surMesureTexte),
      surMesureCta: chaine(accueil.surMesureCta),
      presentationTitre: texte(accueil.presentationTitre, defaut.accueil.presentationTitre),
      presentationTexte: texte(accueil.presentationTexte, defaut.accueil.presentationTexte),
      piliers: lignes(accueil.piliers, defaut.accueil.piliers),
    },
    concept: {
      titre: texte(concept.titre, defaut.concept.titre),
      chapo: texte(concept.chapo, defaut.concept.chapo),
      photo: imageEditoriale(concept.photo),
      libelleCta: texte(concept.libelleCta, defaut.concept.libelleCta),
      espritTitre: texte(concept.espritTitre, defaut.concept.espritTitre),
      destinationsTitre: texte(concept.destinationsTitre, defaut.concept.destinationsTitre),
      destinationsCta: texte(concept.destinationsCta, defaut.concept.destinationsCta),
      sections: lignes(concept.sections, defaut.concept.sections),
      equipeTitre: texte(concept.equipeTitre, defaut.concept.equipeTitre),
      equipeVide: texte(concept.equipeVide, defaut.concept.equipeVide),
    },
    stages: {
      titre: texte(stages.titre, defaut.stages.titre),
      chapo: texte(stages.chapo, defaut.stages.chapo),
      photo: imageEditoriale(stages.photo),
      libelleCta: texte(stages.libelleCta, defaut.stages.libelleCta),
      destinationsTitre: texte(stages.destinationsTitre, defaut.stages.destinationsTitre),
      departsTitre: texte(stages.departsTitre, defaut.stages.departsTitre),
      noteDepart: texte(stages.noteDepart, defaut.stages.noteDepart),
      surMesureTitre: texte(stages.surMesureTitre, defaut.stages.surMesureTitre),
      surMesureTexte: texte(stages.surMesureTexte, defaut.stages.surMesureTexte),
      surMesureCta: texte(stages.surMesureCta, defaut.stages.surMesureCta),
    },
    contact: {
      titre: texte(contact.titre, defaut.contact.titre),
      chapo: texte(contact.chapo, defaut.contact.chapo),
      photo: imageEditoriale(contact.photo),
      libelleCta: texte(contact.libelleCta, defaut.contact.libelleCta),
      formulaireTitre: texte(contact.formulaireTitre, defaut.contact.formulaireTitre),
      liensTitre: texte(contact.liensTitre, defaut.contact.liensTitre),
    },
    pied: {
      mention: texte(pied.mention, defaut.pied.mention),
    },
    coordonnees: fusionCoordonnees(coordonnees),
  }
}

function photoPublique(photo: unknown): { photoUrl: string | null; photoAlt: string } {
  if (!estObjet(photo)) {
    return { photoUrl: null, photoAlt: '' }
  }

  const url = photo.url
  return {
    photoUrl: typeof url === 'string' && url.length > 0 ? url : null,
    photoAlt: typeof photo.alt === 'string' ? photo.alt : '',
  }
}

function imageEditoriale(photo: unknown): string | null {
  const { photoUrl } = photoPublique(photo)
  return photoUrl?.startsWith('/api/media/file/') ? photoUrl : null
}

async function payloadPublic() {
  return getPayload({ config: configPromise })
}

/**
 * Version publiée du global `site` fusionnée avec les textes par défaut,
 * et coordonnées publiées (vides restent vides, hors repli e-mail / WhatsApp).
 * Ne jette pas : en cas d’échec, textes par défaut et coordonnées d’environnement.
 */
export const getSiteContent = cache(async (): Promise<SiteContent> => {
  try {
    const payload = await payloadPublic()
    const user = await utilisateurApercu()
    const [site, coordonnees] = await Promise.all([
      payload.findGlobal({
        slug: 'site',
        depth: 1,
        draft: Boolean(user),
        user,
        overrideAccess: false,
      }),
      payload.findGlobal({
        slug: 'coordonnees',
        depth: 0,
        draft: Boolean(user),
        user,
        overrideAccess: false,
      }),
    ])

    return fusionSite(site, coordonnees)
  } catch {
    return siteContentParDefaut()
  }
})

export async function getPublishedDestinations(apercu = false): Promise<DestinationPublique[]> {
  try {
    const payload = await payloadPublic()
    const user = apercu ? await utilisateurApercu() : null
    const resultat = await payload.find({
      collection: 'destinations',
      depth: 1,
      draft: Boolean(user),
      user,
      limit: 0,
      overrideAccess: false,
      pagination: false,
      sort: 'ordre',
      where: user ? undefined : {
        _status: {
          equals: 'published',
        },
      },
    })

    const publiees = resultat.docs.map((destination) => ({
      nom: destination.nom,
      pays: destination.pays,
      accroche: destination.accroche,
      region: destination.region,
      photoUrl: photoPublique(destination.image).photoUrl,
    }))

    return publiees.length > 0 ? publiees : destinationsDeSecours.map((destination) => ({ ...destination }))
  } catch {
    return destinationsDeSecours.map((destination) => ({ ...destination }))
  }
}

export async function getPublishedTeam(): Promise<MembreEquipe[]> {
  try {
    const payload = await payloadPublic()
    const user = await utilisateurApercu()
    const resultat = await payload.find({
      collection: 'equipe',
      depth: 1,
      draft: Boolean(user),
      user,
      limit: 0,
      overrideAccess: false,
      pagination: false,
      sort: 'ordre',
      where: user ? undefined : {
        _status: {
          equals: 'published',
        },
      },
    })

    return resultat.docs.map((membre) => {
      const photo = photoPublique(membre.photo)
      return {
        nom: membre.nom,
        role: membre.role,
        biographie: typeof membre.biographie === 'string' ? membre.biographie : '',
        photoUrl: photo.photoUrl,
        photoAlt: photo.photoAlt,
      }
    })
  } catch {
    return []
  }
}

import { createHmac, timingSafeEqual } from 'node:crypto'

import config from '@payload-config'
import { getPayload, type Payload } from 'payload'

import { emailValide } from '@/lib/contact-fields'

/**
 * Collection `inscriptions` livrée par un autre chantier :
 * email, statut (`inscrit` | `desinscrit`), dateConsentement, dateDesinscription, source.
 * Le cast reste limité à ces appels tant que les slugs ne sont pas dans payload-types.
 */
const SOURCE_FORMULAIRE = 'formulaire-contact'

type DocId = number | string

type InscriptionDoc = {
  id: DocId
  statut?: string | null
}

type InscriptionData = {
  email?: string
  statut: 'inscrit' | 'desinscrit'
  dateConsentement?: string | null
  dateDesinscription?: string | null
  source?: string | null
}

type InscriptionStore = {
  find: (args: {
    collection: 'inscriptions'
    where: { email: { equals: string } }
    limit: number
    depth: 0
    pagination: false
    overrideAccess: true
  }) => Promise<{ docs: InscriptionDoc[] }>
  create: (args: {
    collection: 'inscriptions'
    data: InscriptionData
    overrideAccess: true
  }) => Promise<unknown>
  update: (args: {
    collection: 'inscriptions'
    id: DocId
    data: InscriptionData
    overrideAccess: true
  }) => Promise<unknown>
}

function inscriptions(payload: Payload): InscriptionStore {
  return payload as unknown as InscriptionStore
}

export function normaliserEmail(email: string): string {
  return email.trim().toLowerCase()
}

function secretPayload(): string | null {
  const value = process.env.PAYLOAD_SECRET
  if (typeof value !== 'string') return null
  const trimmed = value.trim()
  return trimmed.length > 0 ? trimmed : null
}

/**
 * Jeton HMAC-SHA256, base64url, lié à l’e-mail normalisé.
 * Le secret manquant fait échouer la création : on ne publie pas un jeton falsifiable.
 */
export function creerJetonDesinscription(email: string): string {
  const key = secretPayload()
  if (!key) {
    throw new Error('PAYLOAD_SECRET manquant')
  }

  const normalized = normaliserEmail(email)
  if (!emailValide(normalized)) {
    throw new Error('E-mail invalide pour le jeton de désinscription')
  }

  const encoded = Buffer.from(normalized, 'utf8').toString('base64url')
  const mac = createHmac('sha256', key).update(normalized).digest('base64url')
  return `${encoded}.${mac}`
}

export function lireJetonDesinscription(token: string): string | null {
  const key = secretPayload()
  if (!key || typeof token !== 'string' || token.length < 10 || token.length > 512) return null

  const separator = token.indexOf('.')
  if (separator <= 0 || separator !== token.lastIndexOf('.')) return null

  const encoded = token.slice(0, separator)
  const mac = token.slice(separator + 1)
  if (!/^[A-Za-z0-9_-]+$/.test(encoded) || !/^[A-Za-z0-9_-]+$/.test(mac)) return null

  const email = Buffer.from(encoded, 'base64url').toString('utf8')
  if (Buffer.from(email, 'utf8').toString('base64url') !== encoded) return null
  if (!emailValide(email) || email !== normaliserEmail(email)) return null

  const expected = createHmac('sha256', key).update(email).digest('base64url')
  const actualBuf = Buffer.from(mac)
  const expectedBuf = Buffer.from(expected)
  if (actualBuf.length !== expectedBuf.length) return null
  if (!timingSafeEqual(actualBuf, expectedBuf)) return null
  return email
}

async function trouverParEmail(payload: Payload, email: string): Promise<InscriptionDoc[]> {
  const found = await inscriptions(payload).find({
    collection: 'inscriptions',
    where: { email: { equals: email } },
    limit: 20,
    depth: 0,
    pagination: false,
    overrideAccess: true,
  })
  return found.docs
}

/**
 * Upsert après un opt-in explicite.
 * Déjà inscrit : aucun doublon, la date de consentement n’est pas réécrite.
 * Désinscrit : retour à inscrit, nouvelle date, source formulaire, date de sortie vidée.
 * Ne pas appeler quand la case n’est pas cochée : on ne crée rien et on ne désinscrit personne.
 */
export async function enregistrerInscriptionMailing(
  payload: Payload,
  email: string,
): Promise<void> {
  const normalized = normaliserEmail(email)
  if (!emailValide(normalized)) {
    throw new Error('E-mail d’inscription invalide')
  }

  const docs = await trouverParEmail(payload, normalized)
  const now = new Date().toISOString()
  const store = inscriptions(payload)

  if (docs.length === 0) {
    await store.create({
      collection: 'inscriptions',
      overrideAccess: true,
      data: {
        email: normalized,
        statut: 'inscrit',
        dateConsentement: now,
        dateDesinscription: null,
        source: SOURCE_FORMULAIRE,
      },
    })
    return
  }

  for (const doc of docs) {
    if (doc.statut === 'inscrit') continue
    await store.update({
      collection: 'inscriptions',
      id: doc.id,
      overrideAccess: true,
      data: {
        statut: 'inscrit',
        dateConsentement: now,
        dateDesinscription: null,
        source: SOURCE_FORMULAIRE,
      },
    })
  }
}

export type DesinscriptionResultat = 'confirmee' | 'invalide' | 'indisponible'

/**
 * Vérifie le jeton avant tout accès Payload. overrideAccess n’est utilisé qu’ensuite,
 * pour cette adresse, sans listing.
 */
export async function appliquerDesinscription(token: string): Promise<DesinscriptionResultat> {
  const email = lireJetonDesinscription(token)
  if (!email) return 'invalide'

  try {
    const payload = await getPayload({ config })
    const docs = await trouverParEmail(payload, email)
    const now = new Date().toISOString()
    const store = inscriptions(payload)

    for (const doc of docs) {
      await store.update({
        collection: 'inscriptions',
        id: doc.id,
        overrideAccess: true,
        data: {
          statut: 'desinscrit',
          dateDesinscription: now,
        },
      })
    }

    return 'confirmee'
  } catch {
    return 'indisponible'
  }
}

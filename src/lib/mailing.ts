import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto'

import config from '@payload-config'
import { getPayload, type Payload } from 'payload'

import { smtpConfigure } from '@/email/smtp'
import { emailValide } from '@/lib/contact-fields'
import { jetonConfirmation, lireConfirmation, lireRetrait, type SourceNewsletter } from '@/lib/newsletter-tokens'
import { origineSite } from '@/lib/origine-site'
import { debutConsentementsActifs } from '@/lib/newsletter-regles'

const cleLimitation = randomBytes(32)
const dernierEnvoi = new Map<string, NodeJS.Timeout>()
const DELAI_RENVOI = 10 * 60 * 1000

export function normaliserEmail(email: string): string {
  return email.trim().toLowerCase()
}

export function newsletterDisponible(): boolean {
  return process.env.NOMAD_NEWSLETTER_ENABLED === 'true' && smtpConfigure() && Boolean(origineSite())
}

export function newsletterVisible(): boolean {
  return process.env.NOMAD_NOINDEX === 'true' || newsletterDisponible()
}

// Les liens déjà émis restent utilisables après le passage aux jetons opaques.
function lireAncienJeton(token: string): string | null {
  const key = process.env.PAYLOAD_SECRET?.trim()
  if (!key || !/^[A-Za-z0-9_-]{4,340}\.[A-Za-z0-9_-]{43}$/.test(token)) return null
  const [encoded, mac] = token.split('.')
  const email = Buffer.from(encoded, 'base64url').toString('utf8')
  if (!emailValide(email) || email !== normaliserEmail(email)
    || Buffer.from(email, 'utf8').toString('base64url') !== encoded) return null
  const expected = createHmac('sha256', key).update(email).digest('base64url')
  return timingSafeEqual(Buffer.from(mac), Buffer.from(expected)) ? email : null
}

export function lireJetonDesinscription(token: string): string | null {
  return lireRetrait(token) ?? lireAncienJeton(token)
}

async function trouverParEmail(payload: Payload, email: string) {
  const { docs } = await payload.find({
    collection: 'inscriptions',
    where: { email: { equals: email } },
    limit: 1,
    depth: 0,
    overrideAccess: true,
  })
  return docs[0]
}

export async function demanderConfirmationMailing(payload: Payload, email: string, source: SourceNewsletter): Promise<void> {
  const adresse = normaliserEmail(email)
  const origine = origineSite()
  if (!origine || !newsletterDisponible() || payload.email?.name === 'console' || !emailValide(adresse)) {
    throw new Error('Confirmation newsletter indisponible')
  }

  const existante = await trouverParEmail(payload, adresse)
  if (existante?.statut === 'inscrit' && existante.dateConsentement > debutConsentementsActifs()) return

  const cle = createHmac('sha256', cleLimitation).update(adresse).digest('base64url')
  if (dernierEnvoi.has(cle)) return
  if (dernierEnvoi.size >= 4096) throw new Error('File de confirmations saturée')
  const expiration = setTimeout(() => dernierEnvoi.delete(cle), DELAI_RENVOI).unref()
  dernierEnvoi.set(cle, expiration)

  const lien = new URL('/newsletter/confirmer', origine)
  lien.searchParams.set('token', jetonConfirmation(adresse, source))
  try {
    await payload.sendEmail({
      to: adresse,
      subject: 'Confirmez votre inscription aux actualités Nomad Padel Camp',
      text: [
        'Vous avez demandé à recevoir les actualités et les annonces de stages de Nomad Padel Camp.',
        'Ouvrez ce lien pour confirmer votre inscription dans les 24 heures.',
        lien.toString(),
        'Si vous n’êtes pas à l’origine de cette demande, vous pouvez ignorer ce message.',
      ].join('\n\n'),
    })
  } catch (error) {
    if (dernierEnvoi.get(cle) === expiration) {
      clearTimeout(expiration)
      dernierEnvoi.delete(cle)
    }
    throw error
  }
}

export type ResultatMailing = 'confirmee' | 'invalide' | 'indisponible'

export async function appliquerConfirmation(token: string): Promise<ResultatMailing> {
  const inscription = lireConfirmation(token)
  if (!inscription || !newsletterDisponible()) return 'invalide'

  try {
    const payload = await getPayload({ config })
    const { email, source, cree } = inscription
    const existante = await trouverParEmail(payload, email)
    if (existante?.dateDesinscription && Date.parse(existante.dateDesinscription) >= cree) return 'invalide'
    if (existante?.statut === 'inscrit' && existante.dateConsentement > debutConsentementsActifs()) return 'confirmee'

    const data = {
      email,
      source,
      statut: 'inscrit' as const,
      dateConsentement: new Date().toISOString(),
      dateDesinscription: null,
    }

    if (existante) {
      const { docs } = await payload.update({
        collection: 'inscriptions',
        where: {
          id: { equals: existante.id },
          or: [
            { dateDesinscription: { exists: false } },
            { dateDesinscription: { less_than: new Date(cree).toISOString() } },
          ],
        },
        data,
        overrideAccess: true,
      })
      return docs.length ? 'confirmee' : 'invalide'
    }

    try {
      await payload.create({ collection: 'inscriptions', data, overrideAccess: true })
    } catch (error) {
      // Deux validations rapprochées peuvent toutes les deux lire une liste vide.
      if ((await trouverParEmail(payload, email))?.statut !== 'inscrit') throw error
    }
    return 'confirmee'
  } catch {
    return 'indisponible'
  }
}

export async function appliquerDesinscription(token: string): Promise<ResultatMailing> {
  const email = lireJetonDesinscription(token)
  if (!email) return 'invalide'

  try {
    const payload = await getPayload({ config })
    await payload.update({
      collection: 'inscriptions',
      where: { email: { equals: email }, statut: { equals: 'inscrit' } },
      data: { statut: 'desinscrit', dateDesinscription: new Date().toISOString() },
      overrideAccess: true,
    })
    return 'confirmee'
  } catch {
    return 'indisponible'
  }
}

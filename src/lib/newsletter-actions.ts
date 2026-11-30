'use server'

import config from '@payload-config'
import { headers } from 'next/headers'
import { getPayload } from 'payload'

import { emailValide } from '@/lib/contact-fields'
import { clientDerriereProxy, limiteFormulaire } from '@/lib/form-rate-limit'
import {
  appliquerConfirmation, appliquerDesinscription, demanderConfirmationMailing, newsletterDisponible,
  normaliserEmail, type ResultatMailing,
} from '@/lib/mailing'

const autoriser = limiteFormulaire(5, 15 * 60 * 1000)

type Etat = { ok: true } | { ok: false; message: string; adresseInvalide?: boolean }

export async function inscrireNewsletter(_etat: Etat | null, data: FormData): Promise<Etat> {
  if (data.get('adresseWeb')) return { ok: true }
  const value = data.get('newsletterEmail')
  const email = typeof value === 'string' ? normaliserEmail(value) : ''
  if (!emailValide(email)) return { ok: false, message: 'Saisissez une adresse e-mail valide.', adresseInvalide: true }
  if (data.get('newsletterConsentement') !== 'oui') return { ok: false, message: 'Cochez la case pour confirmer votre choix.' }
  if (!newsletterDisponible()) return { ok: false, message: 'L’inscription est momentanément indisponible.' }

  if (!autoriser(clientDerriereProxy(await headers()))) {
    return { ok: false, message: 'Trop de tentatives. Réessayez dans quelques minutes.' }
  }
  try {
    const payload = await getPayload({ config })
    await demanderConfirmationMailing(payload, email, 'newsletter-v1')
    return { ok: true }
  } catch {
    return { ok: false, message: 'Le lien n’a pas pu être envoyé. Réessayez dans quelques minutes.' }
  }
}

export async function enregistrerConfirmation(_etat: ResultatMailing | null, data: FormData): Promise<ResultatMailing> {
  const token = data.get('token')
  return typeof token === 'string' ? appliquerConfirmation(token) : 'invalide'
}

export async function enregistrerDesinscription(_etat: ResultatMailing | null, data: FormData): Promise<ResultatMailing> {
  const token = data.get('token')
  return typeof token === 'string' ? appliquerDesinscription(token) : 'invalide'
}

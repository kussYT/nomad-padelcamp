'use server'

import config from '@payload-config'
import { headers } from 'next/headers'
import { getPayload, type Payload } from 'payload'

import { emailValide, isMotif, MOTIF_LABELS, type ContactFieldErrors, type Motif } from '@/lib/contact-fields'
import { optionsDestinations } from '@/lib/destination-interest'
import { clientDerriereProxy, limiteFormulaire } from '@/lib/form-rate-limit'
import {
  demanderConfirmationMailing,
  newsletterDisponible,
} from '@/lib/mailing'
import { getPublishedDestinations } from '@/lib/site'
import { getVisibleStages } from '@/lib/stages'

export type ContactResult =
  | { ok: true; notification: 'envoyee' | 'echec'; newsletter?: 'a-confirmer' | 'echec' }
  | {
      ok: false
      error: string
      fieldErrors?: ContactFieldErrors
    }

const TEXTE_ALERTE = 'Souhaite être prévenu par e-mail lors de l’annonce des dates pour cette destination.'

type ContactInput = {
  nom: string
  email: string
  motif: Motif
  destination: string | null
  message: string
  optInMailing: boolean
}

const autoriserSoumission = limiteFormulaire(5, 10 * 60 * 1000)

function lireTexte(value: FormDataEntryValue | null): string {
  return typeof value === 'string' ? value.trim() : ''
}

function lireOptIn(value: FormDataEntryValue | null): boolean {
  if (typeof value !== 'string') return false
  switch (value.trim().toLowerCase()) {
    case '1':
    case 'true':
    case 'on':
    case 'oui':
    case 'yes':
      return true
    default:
      return false
  }
}

function potDeMielRempli(value: FormDataEntryValue | null): boolean {
  if (value === null) return false
  if (typeof value === 'string') return value.trim().length > 0
  return true
}

function nomValide(nom: string): boolean {
  return nom.length >= 2 && nom.length <= 80 && !/[\u0000-\u001F\u007F]/.test(nom)
}

function messageValide(message: string): boolean {
  if (message.length < 10 || message.length > 4000) return false
  return !/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(message)
}

async function valider(formData: FormData): Promise<
  | { ok: true; data: ContactInput }
  | { ok: false; error: string; fieldErrors: ContactFieldErrors }
> {
  const nom = lireTexte(formData.get('nom'))
  const email = lireTexte(formData.get('email'))
  const motif = lireTexte(formData.get('motif'))
  const message = lireTexte(formData.get('message'))
  const valeurDestination = lireTexte(formData.get('destination'))
  const stageSlug = lireTexte(formData.get('stage'))
  const fieldErrors: ContactFieldErrors = {}

  if (!nomValide(nom)) fieldErrors.nom = 'Indiquez un nom entre 2 et 80 caractères.'
  if (!emailValide(email)) fieldErrors.email = 'Indiquez une adresse e-mail valide.'
  if (!isMotif(motif)) fieldErrors.motif = 'Choisissez un motif dans la liste.'
  if (motif !== 'destination' && !messageValide(message)) {
    fieldErrors.message = 'Écrivez un message entre 10 et 4000 caractères.'
  }

  let destination: string | null = null
  if (motif === 'destination') {
    const options = valeurDestination ? optionsDestinations(await getPublishedDestinations()) : []
    destination = options.find((option) => option.value === valeurDestination)?.label ?? null
    if (!destination) fieldErrors.destination = 'Choisissez une destination dans la liste.'
  }

  let messageStage: string | undefined
  if (stageSlug && motif === 'stage') {
    const stage = (await getVisibleStages()).stages.find((item) => item.slug === stageSlug)
    const nombre = Number(lireTexte(formData.get('participants')))
    if (!stage || stage.remainingPlaces === 0) {
      fieldErrors.participants = 'Ce stage ne prend plus de demandes.'
    } else if (!Number.isSafeInteger(nombre) || nombre < 1) {
      fieldErrors.participants = 'Indiquez un nombre entier de participants.'
    } else if (stage.remainingPlaces != null && nombre > stage.remainingPlaces) {
      fieldErrors.participants = 'Le nombre de participants dépasse les places disponibles.'
    } else {
      messageStage = 'Stage : ' + stage.title + ' (' + stage.slug + ')\nParticipants : ' + nombre + '\n\n' + message
    }
  }

  if (!isMotif(motif) || Object.keys(fieldErrors).length > 0) {
    return {
      ok: false,
      error: 'Le formulaire contient des erreurs. Merci de les corriger.',
      fieldErrors,
    }
  }

  return {
    ok: true,
    data: {
      nom,
      email,
      motif,
      destination,
      message: destination ? TEXTE_ALERTE : messageStage ?? message,
      optInMailing: motif !== 'destination' && newsletterDisponible() && lireOptIn(formData.get('optInMailing')),
    },
  }
}

function combinerNotes(parts: Array<string | null>): string | null {
  const text = parts.filter((part): part is string => Boolean(part)).join(' | ')
  if (!text) return null
  return text.slice(0, 500)
}

function destinataireNotification(): string | null {
  const notify = process.env.NOMAD_NOTIFY_EMAIL?.trim()
  if (notify) return notify
  const contact = process.env.NOMAD_CONTACT_EMAIL?.trim()
  return contact || null
}

function adaptateurEmailPret(payload: Payload): boolean {
  const email = payload.email
  if (!email?.sendEmail) return false
  // Payload installe l’adaptateur « console » quand aucun SMTP n’est configuré.
  if (!email.name || email.name === 'console') return false
  return true
}

function corpsNotification(input: ContactInput): string {
  const lines = [
    input.destination
      ? 'Nouvelle demande d’alerte destination Nomad Padel Camp.'
      : 'Nouveau message depuis le formulaire de contact Nomad Padel Camp.',
    '',
    `Nom : ${input.nom}`,
    `E-mail : ${input.email}`,
    `Motif : ${MOTIF_LABELS[input.motif]} (${input.motif})`,
    `Confirmation newsletter demandée : ${input.optInMailing ? 'oui' : 'non'}`,
    '',
    ...(input.destination ? ['Destination : ' + input.destination, ''] : []),
    'Message :',
    input.message,
  ]

  return lines.join('\n')
}

async function notifier(
  payload: Payload,
  input: ContactInput,
): Promise<{ statut: 'envoye' | 'echec'; erreur: string | null }> {
  const to = destinataireNotification()
  if (!to) {
    return {
      statut: 'echec',
      erreur: 'Aucun destinataire configuré (NOMAD_NOTIFY_EMAIL ou NOMAD_CONTACT_EMAIL).',
    }
  }

  if (!adaptateurEmailPret(payload)) {
    return {
      statut: 'echec',
      erreur: 'Adaptateur e-mail absent : la notification n’a pas été envoyée.',
    }
  }

  const subject = `Contact Nomad — ${MOTIF_LABELS[input.motif]} — ${input.nom.replace(/[\r\n]+/g, ' ')}`

  try {
    await payload.sendEmail({
      to,
      replyTo: input.email,
      subject,
      text: corpsNotification(input),
    })
    return { statut: 'envoye', erreur: null }
  } catch {
    return { statut: 'echec', erreur: 'Le serveur de messagerie a refusé la notification.' }
  }
}

export async function submitContact(formData: FormData): Promise<ContactResult> {
  if (potDeMielRempli(formData.get('siteWeb'))) {
    // Succès apparent, sans écriture ni e-mail.
    return { ok: true, notification: 'envoyee' }
  }

  const ip = clientDerriereProxy(await headers())
  // Hors pot de miel, chaque soumission compte, y compris une saisie ensuite refusée.
  if (!autoriserSoumission(ip)) {
    return {
      ok: false,
      error:
        'Trop de messages ont été envoyés depuis cette connexion. Merci de réessayer dans quelques minutes.',
    }
  }

  const parsed = await valider(formData)
  if (!parsed.ok) {
    return { ok: false, error: parsed.error, fieldErrors: parsed.fieldErrors }
  }

  const input = parsed.data

  let payload: Payload
  let messageId: number
  try {
    payload = await getPayload({ config })
    const created = await payload.create({
      collection: 'messages',
      overrideAccess: true,
      data: {
        nom: input.nom,
        email: input.email,
        motif: input.motif,
        destination: input.destination,
        message: input.message,
        optInMailing: input.optInMailing,
        notificationStatut: 'en_attente',
      },
    })
    messageId = created.id
  } catch {
    console.error('Enregistrement du message de contact impossible')
    return {
      ok: false,
      error: 'Votre message n’a pas pu être enregistré. Réessayez dans un instant.',
    }
  }

  let noteInscription: string | null = null
  if (input.optInMailing) {
    try {
      await demanderConfirmationMailing(payload, input.email, 'formulaire-contact-v1')
    } catch {
      noteInscription = 'Le lien de confirmation de la newsletter n’a pas été envoyé.'
      payload.logger.error('Inscription mailing non enregistrée après un message de contact')
    }
  }

  const notification = await notifier(payload, input)
  if (notification.statut === 'echec') {
    payload.logger.error('Notification de contact non envoyée')
  }

  try {
    await payload.update({
      collection: 'messages',
      id: messageId,
      overrideAccess: true,
      data: {
        notificationStatut: notification.statut,
        notificationErreur: combinerNotes([noteInscription, notification.erreur]),
      },
    })
  } catch {
    payload.logger.error('Statut de notification non mis à jour')
  }

  return {
    ok: true,
    notification: notification.statut === 'envoye' ? 'envoyee' : 'echec',
    newsletter: input.optInMailing ? noteInscription ? 'echec' : 'a-confirmer' : undefined,
  }
}

/** Signature attendue par useActionState dans la doc Next de ce dépôt (état précédent en premier argument). */
export async function submitContactAction(
  _previous: ContactResult | null,
  formData: FormData,
): Promise<ContactResult> {
  return submitContact(formData)
}

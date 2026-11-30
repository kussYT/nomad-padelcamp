import { createCipheriv, createDecipheriv, createHmac, randomBytes } from 'node:crypto'

import { emailValide } from '@/lib/contact-fields'

export type SourceNewsletter = 'newsletter-v1' | 'formulaire-contact-v1'
export const DUREE_CONFIRMATION_MS = 24 * 60 * 60 * 1000

type Usage = 'confirmation' | 'desinscription'

function cle(usage: Usage): Buffer {
  const secret = process.env.PAYLOAD_SECRET?.trim()
  if (!secret) throw new Error('PAYLOAD_SECRET manquant')
  return createHmac('sha256', secret).update('nomad/newsletter/v1/' + usage).digest()
}

function ecrire(usage: Usage, data: object): string {
  const nonce = randomBytes(12)
  const cipher = createCipheriv('aes-256-gcm', cle(usage), nonce)
  const encrypted = Buffer.concat([cipher.update(JSON.stringify(data), 'utf8'), cipher.final()])
  return Buffer.concat([nonce, cipher.getAuthTag(), encrypted]).toString('base64url')
}

function lire(usage: Usage, token: string): unknown {
  if (!/^[A-Za-z0-9_-]{38,600}$/.test(token)) return null
  try {
    const bytes = Buffer.from(token, 'base64url')
    if (bytes.toString('base64url') !== token) return null
    const decipher = createDecipheriv('aes-256-gcm', cle(usage), bytes.subarray(0, 12))
    decipher.setAuthTag(bytes.subarray(12, 28))
    return JSON.parse(Buffer.concat([decipher.update(bytes.subarray(28)), decipher.final()]).toString('utf8'))
  } catch {
    return null
  }
}

export function jetonConfirmation(email: string, source: SourceNewsletter): string {
  return ecrire('confirmation', { email, source, cree: Date.now() })
}

export function lireConfirmation(token: string) {
  const data = lire('confirmation', token) as { email?: unknown; source?: unknown; cree?: unknown } | null
  if (!data || typeof data.email !== 'string' || !emailValide(data.email)
    || (data.source !== 'newsletter-v1' && data.source !== 'formulaire-contact-v1')
    || typeof data.cree !== 'number' || data.cree > Date.now()
    || Date.now() - data.cree >= DUREE_CONFIRMATION_MS) return null
  return { email: data.email, source: data.source, cree: data.cree } as const
}

export function jetonRetrait(email: string): string {
  return ecrire('desinscription', { email })
}

export function lireRetrait(token: string): string | null {
  const data = lire('desinscription', token) as { email?: unknown } | null
  return typeof data?.email === 'string' && emailValide(data.email) ? data.email : null
}

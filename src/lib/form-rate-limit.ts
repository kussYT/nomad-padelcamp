import { createHmac, randomBytes } from 'node:crypto'

const key = randomBytes(32)

export function clientDerriereProxy(headers: Headers): string {
  return headers.get('x-forwarded-for')?.split(',').at(-1)?.trim() || 'inconnu'
}

export function limiteFormulaire(max: number, fenetreMs: number) {
  const soumissions = new Map<string, { dates: number[]; expiration: NodeJS.Timeout }>()
  return (adresse: string): boolean => {
    const now = Date.now()
    const hash = createHmac('sha256', key).update(adresse).digest('base64url')
    const precedent = soumissions.get(hash)
    const recentes = (precedent?.dates ?? []).filter((date) => now - date < fenetreMs)

    if (recentes.length >= max || (!precedent && soumissions.size >= 4096)) return false
    if (precedent) clearTimeout(precedent.expiration)
    soumissions.set(hash, {
      dates: [...recentes, now],
      expiration: setTimeout(() => soumissions.delete(hash), fenetreMs).unref(),
    })
    return true
  }
}

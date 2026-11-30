export const MOTIFS = ['information', 'stage', 'sur-mesure', 'autre', 'destination'] as const

export type Motif = (typeof MOTIFS)[number]

export const MOTIF_LABELS: Record<Motif, string> = {
  information: 'Renseignement',
  stage: 'Un stage',
  'sur-mesure': 'Sur mesure',
  autre: 'Autre',
  destination: 'Alerte destination',
}

export type ContactFieldErrors = Partial<Record<'nom' | 'email' | 'motif' | 'message' | 'destination' | 'participants', string>>

export function isMotif(value: string): value is Motif {
  return (MOTIFS as readonly string[]).includes(value)
}

/** Contrôle volontairement simple : une seule arobase, un domaine à point, pas d’espace. */
export function emailValide(value: string): boolean {
  if (value.length < 3 || value.length > 254) return false
  if (value.includes('..') || /\s/.test(value)) return false

  const at = value.indexOf('@')
  if (at <= 0 || at !== value.lastIndexOf('@')) return false

  const local = value.slice(0, at)
  const domain = value.slice(at + 1)
  if (local.length > 64 || domain.length > 253) return false
  if (local.startsWith('.') || local.endsWith('.')) return false
  if (!/^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+$/.test(local)) return false

  const labels = domain.split('.')
  if (labels.length < 2) return false

  for (const label of labels) {
    if (label.length < 1 || label.length > 63) return false
    if (!/^[A-Za-z0-9-]+$/.test(label)) return false
    if (label.startsWith('-') || label.endsWith('-')) return false
  }

  const tld = labels[labels.length - 1] ?? ''
  return /^[A-Za-z]{2,63}$/.test(tld)
}

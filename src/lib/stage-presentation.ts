import type { StagePublic } from '@/lib/stages'

const courts: Record<string, { src: string; region?: string }> = {
  france: { src: '/nomad/france-court-cassis.webp', region: 'Provence' },
  maroc: { src: '/nomad/maroc-court.webp', region: 'Région de Marrakech' },
  espagne: { src: '/nomad/espagne-court.webp', region: 'Costa del Sol' },
  portugal: { src: '/nomad/portugal-court.webp' },
  senegal: { src: '/nomad/senegal-court-saly.webp', region: 'Petite Côte' },
}

export function countryKey(country: string) {
  return country.trim().toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '')
}

export function countryCourt(country: string) {
  const key = countryKey(country)
  return Object.hasOwn(courts, key) ? courts[key] : undefined
}

export function stagePhoto(stage: StagePublic) {
  return stage.photo ?? { src: countryCourt(stage.country)?.src ?? '/nomad/stages-marbella.webp', alt: '' }
}

export function stageAvailability(remaining: number | undefined): string | null {
  if (remaining == null || remaining > 5) return null
  if (remaining === 0) return 'Complet'
  return remaining === 1 ? 'Il reste 1 place' : 'Il reste ' + remaining + ' places'
}

export function stageLink(slug: string) {
  return `/programme/${encodeURIComponent(slug)}#fiche-stage`
}

const dateFormat = new Intl.DateTimeFormat('fr-FR', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'Europe/Paris',
})

function stageDate(value: string | null) {
  if (!value) return null
  const date = new Date(/^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T12:00:00+01:00` : value)
  return Number.isNaN(date.getTime()) ? null : date
}

export function formatStageRange(start: string | null, end: string | null) {
  const debut = stageDate(start)
  const fin = stageDate(end)
  if (debut && fin && debut <= fin) return dateFormat.formatRange(debut, fin)
  const date = debut ?? fin
  return date ? dateFormat.format(date) : null
}

export function formatTarif(price: number, currency: string) {
  const code = currency.trim()
  if (/^[A-Za-z]{3}$/.test(code)) {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: code.toUpperCase(),
      maximumFractionDigits: Number.isInteger(price) ? 0 : 2,
    }).format(price)
  }
  const nombre = new Intl.NumberFormat('fr-FR').format(price)
  return code ? `${nombre} ${code}` : nombre
}

export function stageLocation(destination: string, country: string) {
  return [...new Set([destination, country].filter(Boolean))].join(' · ')
}

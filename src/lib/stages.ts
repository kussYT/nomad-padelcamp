import configPromise from '@payload-config'
import { getPayload } from 'payload'

export type StagePublic = {
  id: string
  title: string
  slug: string
  destination: string
  country: string
  startDate: string | null
  endDate: string | null
  summary: string
  programPreview: string
  included: string[]
  price: number | null
  currency: string
  priceNote: string | null
}

const APERCU_MAX = 200

function apercuProgramme(
  program:
    | {
        title?: string | null
      }[]
    | null
    | undefined,
): string {
  const titres = (program ?? [])
    .map((etape) => (typeof etape?.title === 'string' ? etape.title.trim() : ''))
    .filter((titre) => titre.length > 0)
  const joint = titres.join(' · ')
  if (joint.length <= APERCU_MAX) return joint
  return `${joint.slice(0, APERCU_MAX - 1).trimEnd()}…`
}

function prestations(
  included:
    | {
        item?: string | null
      }[]
    | null
    | undefined,
): string[] {
  return (included ?? [])
    .map((ligne) => (typeof ligne?.item === 'string' ? ligne.item.trim() : ''))
    .filter((item) => item.length > 0)
}

function dateOuNull(valeur: string | null | undefined): string | null {
  return typeof valeur === 'string' && valeur.length > 0 ? valeur : null
}

/**
 * Stages publiés, du plus proche au plus lointain.
 * Tableau vide s’il n’y a rien de publié ou si la base est injoignable.
 */
export async function getPublishedStages(): Promise<StagePublic[]> {
  try {
    const payload = await getPayload({ config: configPromise })
    const resultat = await payload.find({
      collection: 'stages',
      depth: 1,
      draft: false,
      limit: 0,
      overrideAccess: false,
      pagination: false,
      sort: 'startDate',
      where: {
        _status: {
          equals: 'published',
        },
      },
    })

    return resultat.docs.map((stage) => ({
      id: String(stage.id),
      title: stage.title,
      slug: stage.slug,
      destination: stage.destination,
      country: stage.country,
      startDate: dateOuNull(stage.startDate),
      endDate: dateOuNull(stage.endDate),
      summary: stage.summary,
      programPreview: apercuProgramme(stage.program),
      included: prestations(stage.included),
      price: typeof stage.price === 'number' ? stage.price : null,
      currency: stage.currency || 'EUR',
      priceNote:
        typeof stage.priceNote === 'string' && stage.priceNote.trim().length > 0
          ? stage.priceNote.trim()
          : null,
    }))
  } catch {
    return []
  }
}

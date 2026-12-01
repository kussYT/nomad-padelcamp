import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'

import type { Stage } from '@/payload-types'
import { utilisateurApercu } from '@/lib/apercu'

type StagePhoto = { src: string; alt: string }

export type StageProgramme = { label: string; title: string; details: string }

export type StagePublic = {
  id: string
  title: string
  slug: string
  destination: string
  country: string
  startDate: string | null
  endDate: string | null
  summary: string
  description: string
  program: StageProgramme[]
  included: string[]
  notIncluded?: string[]
  photo?: StagePhoto
  gallery?: StagePhoto[]
  remainingPlaces?: number
  price: number | null
  currency: string
  priceNote: string | null
}

function photoPublique(media: Stage['heroImage']): StagePhoto | undefined {
  if (!media || typeof media !== 'object' || !media.url?.startsWith('/api/media/file/')) return
  return { src: media.url, alt: media.alt || '' }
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
export async function getPublishedStages(apercu = false): Promise<StagePublic[]> {
  try {
    const payload = await getPayload({ config: configPromise })
    const user = apercu ? await utilisateurApercu() : null
    const resultat = await payload.find({
      collection: 'stages',
      depth: 1,
      draft: Boolean(user),
      user,
      limit: 0,
      overrideAccess: false,
      pagination: false,
      sort: 'startDate',
      where: user ? undefined : {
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
      description: stage.description || '',
      program: (stage.program ?? []).flatMap((etape) =>
        etape?.title ? [{ label: etape.label || '', title: etape.title, details: etape.details || '' }] : [],
      ),
      included: prestations(stage.included),
      notIncluded: prestations(stage.notIncluded),
      photo: photoPublique(stage.heroImage),
      gallery: (stage.gallery ?? []).flatMap((media) => {
        const photo = photoPublique(media)
        return photo ? [photo] : []
      }),
      remainingPlaces: stage.capacity == null ? undefined : Math.max(0, stage.capacity - (stage.confirmedPlaces ?? 0)),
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

export const getVisibleStages = cache(async (apercu = false) => {
  const published = await getPublishedStages(apercu)
  if (
    process.env.NOMAD_PREVIEW_DEMO_STAGES === 'true' &&
    (process.env.NODE_ENV === 'development' || process.env.NOMAD_NOINDEX === 'true') &&
    published.length === 0
  ) {
    const { stagesDemo } = await import('./stages-demo')
    return { stages: stagesDemo, isDemo: true }
  }
  return { stages: published, isDemo: false }
})

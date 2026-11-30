import type { MetadataRoute } from 'next'

import { origineSite } from '@/lib/origine-site'
import { getVisibleStages } from '@/lib/stages'

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origine = origineSite()
  if (!origine || process.env.NOMAD_NOINDEX === 'true') return []

  const { isDemo, stages } = await getVisibleStages()
  const fiches = isDemo ? [] : stages.map(({ slug }) => '/programme/' + encodeURIComponent(slug))
  return ['/', '/concept', '/programme', '/contact', '/confidentialite', ...fiches]
    .map((chemin) => ({ url: new URL(chemin, origine).toString() }))
}

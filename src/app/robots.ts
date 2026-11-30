import type { MetadataRoute } from 'next'

import { origineSite } from '@/lib/origine-site'

export default function robots(): MetadataRoute.Robots {
  const origine = origineSite()
  if (!origine || process.env.NOMAD_NOINDEX === 'true') return { rules: { userAgent: '*', disallow: '/' } }

  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/api/', '/admin/'] },
    sitemap: new URL('/sitemap.xml', origine).toString(),
  }
}

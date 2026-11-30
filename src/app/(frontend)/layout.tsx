import type { Metadata } from 'next'
import React from 'react'

import { SiteFooter } from '@/components/SiteFooter'
import { SiteHeader } from '@/components/SiteHeader'
import { origineSite } from '@/lib/origine-site'
import './styles.css'
import './newsletter.css'

const noIndex = process.env.NOMAD_NOINDEX === 'true'
const origin = origineSite()
const description = 'Stages de padel au soleil, entre sport, voyage et découverte.'

export const metadata: Metadata = {
  description,
  title: {
    default: 'Nomad Padel Camp',
    template: '%s | Nomad Padel Camp',
  },
  ...(origin ? {
    metadataBase: origin,
    openGraph: {
      title: 'Nomad Padel Camp',
      description,
      siteName: 'Nomad Padel Camp',
      locale: 'fr_FR',
      type: 'website',
      images: [{ url: '/nomad/hero.webp', alt: 'Terrain de padel au soleil, entre les palmiers' }],
    },
    twitter: { card: 'summary_large_image' },
  } : {}),
  robots: noIndex
    ? { index: false, follow: false }
    : { index: true, follow: true },
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="fr">
      <body>
        <a className="skip-link" href="#contenu">
          Aller au contenu
        </a>
        <SiteHeader />
        <main id="contenu" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  )
}

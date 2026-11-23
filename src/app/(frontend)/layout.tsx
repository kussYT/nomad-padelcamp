import type { Metadata } from 'next'
import React from 'react'

import { SiteFooter } from '@/components/SiteFooter'
import { SiteHeader } from '@/components/SiteHeader'
import './styles.css'

const noIndex = process.env.NOMAD_NOINDEX === 'true'

export const metadata: Metadata = {
  description: 'Stages de padel à l’étranger, entre sport, soleil et découverte.',
  title: {
    default: 'Nomad Padel Camp',
    template: '%s | Nomad Padel Camp',
  },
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

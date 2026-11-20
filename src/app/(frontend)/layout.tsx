import type { Metadata } from 'next'
import React from 'react'

import { SiteFooter } from '@/components/SiteFooter'
import { SiteHeader } from '@/components/SiteHeader'
import './styles.css'

export const metadata: Metadata = {
  description: 'Stages de padel à l’étranger, entre sport, soleil et découverte.',
  title: {
    default: 'Nomad Padel Camp',
    template: '%s | Nomad Padel Camp',
  },
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="fr">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  )
}

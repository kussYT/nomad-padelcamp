import type { Metadata } from 'next'

import { ActionNewsletter } from '@/components/ActionNewsletter'
import { lireConfirmation } from '@/lib/newsletter-tokens'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Confirmer mon inscription', robots: { index: false, follow: false } }

export default async function ConfirmerNewsletter({ searchParams }: { searchParams: Promise<{ token?: string | string[] }> }) {
  const { token } = await searchParams
  const valide = typeof token === 'string' && Boolean(lireConfirmation(token))

  return (
    <section className="nomad-action-page">
      <h1>Confirmer mon inscription</h1>
      <ActionNewsletter operation="confirmer" token={valide && typeof token === 'string' ? token : ''} valide={valide} />
    </section>
  )
}

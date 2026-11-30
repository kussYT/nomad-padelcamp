import type { Metadata } from 'next'

import { ActionNewsletter } from '@/components/ActionNewsletter'
import { lireJetonDesinscription } from '@/lib/mailing'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Désinscription', robots: { index: false, follow: false } }

export default async function DesinscriptionPage({ searchParams }: { searchParams: Promise<{ token?: string | string[] }> }) {
  const { token } = await searchParams
  const valide = typeof token === 'string' && Boolean(lireJetonDesinscription(token))

  return (
    <section className="nomad-action-page">
      <h1>Se désinscrire de la newsletter</h1>
      <ActionNewsletter operation="desinscrire" token={valide && typeof token === 'string' ? token : ''} valide={valide} />
    </section>
  )
}

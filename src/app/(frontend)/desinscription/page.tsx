import type { Metadata } from 'next'
import Link from 'next/link'
import { connection } from 'next/server'

import { appliquerDesinscription } from '@/lib/mailing'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Désinscription',
  description: 'Retrait du consentement aux actualités Nomad Padel Camp.',
  robots: { index: false, follow: false },
}

export default async function DesinscriptionPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string | string[] | undefined }>
}) {
  await connection()
  const query = await searchParams
  const token = typeof query.token === 'string' ? query.token : ''
  const resultat = token ? await appliquerDesinscription(token) : 'absent'

  return (
    <section className="px-6 py-20 sm:py-28">
      <article className="mx-auto max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-brand-green">
          Actualités
        </p>
        <h1 className="mt-4 text-4xl font-semibold text-brand-green sm:text-5xl">Désinscription</h1>
        {resultat === 'confirmee' ? (
          <p
            role="status"
            className="mt-6 rounded-xl border border-brand-green/20 bg-brand-sand px-4 py-3 leading-7 text-brand-green"
          >
            Votre désinscription est prise en compte. Vous ne recevrez pas les actualités des stages
            à cette adresse.
          </p>
        ) : null}
        {resultat === 'absent' ? (
          <p role="status" className="mt-6 leading-7 text-brand-green/80">
            Pour retirer votre consentement, ouvrez le lien de désinscription reçu dans un e-mail
            d’actualités. Aucune inscription n’est modifiée depuis cette page sans ce lien.
          </p>
        ) : null}
        {resultat === 'invalide' ? (
          <p
            role="alert"
            className="mt-6 rounded-xl border border-brand-green/30 bg-white px-4 py-3 font-semibold text-brand-green"
          >
            Ce lien de désinscription n’est pas valide.
          </p>
        ) : null}
        {resultat === 'indisponible' ? (
          <p
            role="alert"
            className="mt-6 rounded-xl border border-brand-green/30 bg-white px-4 py-3 font-semibold text-brand-green"
          >
            La désinscription n’a pas pu être enregistrée pour le moment. Réessayez plus tard, ou
            écrivez-nous via la page contact.
          </p>
        ) : null}
        <p className="mt-8 text-sm leading-6">
          <Link className="font-semibold underline" href="/contact">
            Retour au contact
          </Link>
        </p>
      </article>
    </section>
  )
}

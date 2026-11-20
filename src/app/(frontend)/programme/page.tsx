import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Programme',
  description: 'Découvrez les prochains stages et séjours Nomad Padel Camp.',
}

export default function ProgrammePage() {
  return (
    <section className="px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-brand-green">Programme</p>
        <h1 className="mt-4 max-w-3xl text-5xl font-semibold text-brand-green sm:text-6xl">Les prochains stages arrivent bientôt.</h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-brand-green/75">
          Les destinations, dates, prestations et tarifs seront affichés ici dès leur validation
          par Nomad Padel Camp.
        </p>
        <Link className="button-primary mt-9" href="/contact">Être informé</Link>
      </div>
    </section>
  )
}

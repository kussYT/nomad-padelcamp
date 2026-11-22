import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Nos stages',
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
        <p className="mt-4 font-semibold">Premiers départs à partir de septembre 2027.</p>
        <ul className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {['France', 'Maroc', 'Espagne', 'Sénégal'].map((destination) => (
            <li key={destination} className="rounded-3xl bg-brand-sand p-6">
              <h2 className="text-2xl font-bold">{destination}</h2>
              <p className="mt-2">À venir</p>
            </li>
          ))}
        </ul>
        <h2 className="mt-12 text-3xl font-bold">Stages sur mesure</h2>
        <p className="mt-3">Un projet de séjour en groupe ? Parlons de vos envies.</p>
        <Link className="button-primary mt-6" href="/contact">Parler de mon projet →</Link>
      </div>
    </section>
  )
}

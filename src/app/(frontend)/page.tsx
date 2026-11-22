import Link from 'next/link'
import React from 'react'

export default async function HomePage() {
  return (
    <>
      <section className="nomad-hero px-6">
        <div className="mx-auto max-w-6xl">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.22em] text-white">
            Nomad Padel Camp
          </p>
          <h1 className="max-w-4xl text-5xl font-bold leading-[0.95] text-white sm:text-7xl">
            Soleil, Padel<br /><em className="text-brand-yellow">&amp; Aventure</em>
          </h1>
          <p className="mt-7 max-w-xl text-xl text-white">
            Des évasions padel sous les palmiers.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link className="button-primary" href="/programme">Découvrir nos stages →</Link>
          </div>
        </div>
      </section>
      <section className="px-6 py-20">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
          {[
            ['Jouer', 'Des sessions de padel encadrées dans un cadre dépaysant.'],
            ['Découvrir', 'Une destination, sa culture et des moments hors des terrains.'],
            ['Partager', 'Une expérience conviviale pensée pour le groupe.'],
          ].map(([title, text]) => (
            <article className="rounded-3xl bg-brand-sage/35 p-8" key={title}>
              <h2 className="text-2xl font-semibold text-brand-green">{title}</h2>
              <p className="mt-3 leading-7 text-brand-green/75">{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="bg-brand-blue/35 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-brand-green">Prochains séjours</p>
          <h2 className="mt-3 max-w-2xl text-4xl font-semibold text-brand-green">Les dates validées seront publiées ici.</h2>
          <p className="mt-5 max-w-2xl leading-7 text-brand-green/75">
            France, Maroc, Espagne et Sénégal. Les premiers départs sont prévus à partir de septembre 2027.
          </p>
        </div>
      </section>
    </>
  )
}

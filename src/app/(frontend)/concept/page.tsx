import Link from 'next/link'

export const metadata = { title: 'Le concept' }

export default function ConceptPage() {
  return (
    <section className="bg-brand-sand px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <h1 className="max-w-3xl text-5xl font-bold sm:text-7xl">Du padel, du soleil et l’envie de partir.</h1>
        <p className="mt-7 max-w-xl text-lg leading-8">Nomad Padel Camp réunit le plaisir de jouer, la découverte d’une destination et les bons moments partagés en groupe.</p>
        <Link className="button-primary mt-8" href="/programme">Découvrir nos stages →</Link>
        <h2 className="mt-16 text-3xl font-bold">L’équipe Nomad</h2>
        <p className="mt-3">Présentation à venir.</p>
      </div>
    </section>
  )
}

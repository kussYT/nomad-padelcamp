import type { Metadata } from 'next'
import Link from 'next/link'

import { Hero } from '@/components/Hero'
import { TeamList } from '@/components/TeamList'
import { getPublishedTeam, getSiteContent } from '@/lib/site'
import './concept.css'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Le concept',
  description: 'Jouer, découvrir une destination et partager un séjour padel en groupe.',
}

const equipeDemo = [
  {
    nom: 'Rafael Nadal',
    role: 'Coaching sur le court',
    biographie: 'Travail des appuis, des déplacements et des enchaînements au filet.',
    photoUrl: '/nomad/demo-nadal-roland-garros.webp',
    photoAlt: '',
  },
  {
    nom: 'Roger Federer',
    role: 'Animation du séjour',
    biographie: 'Matchs en double et temps partagés avec le groupe après le jeu.',
    photoUrl: '/nomad/demo-federer-roland-garros.webp',
    photoAlt: '',
  },
  {
    nom: 'Novak Djokovic',
    role: 'Préparation sportive',
    biographie: 'Échauffement avant les sessions, mobilité et récupération entre les matchs.',
    photoUrl: '/nomad/demo-djokovic-roland-garros.webp',
    photoAlt: '',
  },
]

function repartitionIntroduction(texte: string) {
  const [premier = '', ...suite] = texte.trim().split(/\n[ \t]*\n+/).map((bloc) => bloc.trim()).filter(Boolean)
  if (premier.length <= 155) return { court: premier, suite }

  const phrases = new Intl.Segmenter('fr', { granularity: 'sentence' }).segment(premier)
  const accroche = phrases.containing(0)?.segment.trim() ?? ''
  if (accroche && accroche.length <= 155) {
    return { court: accroche, suite: [premier.slice(accroche.length).trim(), ...suite].filter(Boolean) }
  }
  return { court: 'Padel, voyage et convivialité.', suite: [premier, ...suite] }
}

export default async function ConceptPage() {
  const [contenu, equipe] = await Promise.all([getSiteContent(), getPublishedTeam()])
  const { concept } = contenu
  const introduction = repartitionIntroduction(concept.chapo)
  const apercuPrive = process.env.NOMAD_NOINDEX === 'true' && process.env.NOMAD_PREVIEW_DEMO_TEAM === 'true'
  const showDemo = equipe.length === 0 && (process.env.NODE_ENV === 'development' || apercuPrive)

  return (
    <div className="nomad-concept">
      <Hero
        titre={concept.titre}
        chapo={introduction.court}
        photo={concept.photo ?? '/nomad/padel-barceloneta.webp'}
        taillesPhoto="(max-width: 600px) 1050px, 100vw"
        libelleCta={concept.libelleCta}
      />
      {introduction.suite.length > 0 ? (
        <section className="concept-introduction" aria-labelledby="concept-presentation">
          <h2 id="concept-presentation">L’expérience Nomad</h2>
          <div>
            <p>{introduction.suite[0]}</p>
            {introduction.suite.length > 1 ? (
              <details className="concept-lire">
                <summary>Lire la suite</summary>
                {introduction.suite.slice(1).map((texte, index) => <p key={index}>{texte}</p>)}
              </details>
            ) : null}
          </div>
        </section>
      ) : null}
      {concept.sections.length > 0 ? (
        <section className="concept-editorial" aria-labelledby="concept-esprit">
          <h2 id="concept-esprit">
            {concept.espritTitre}
            {/[.!?…]$/.test(concept.espritTitre) ? null : <span aria-hidden="true">.</span>}
          </h2>
          <ul className="concept-editorial-points">
            {concept.sections.map((section, index) => (
              <li key={`${section.titre}-${index}`}>
                {section.titre ? <h3>{section.titre}</h3> : null}
                {section.texte ? <p>{section.texte}</p> : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      {(concept.equipeTitre || concept.equipeVide || equipe.length > 0 || showDemo) ? (
        <section className="concept-team" data-demo={showDemo || undefined}>
          <div className="concept-team-inner">
            {concept.equipeTitre ? <h2>{concept.equipeTitre}</h2> : null}
            {showDemo || equipe.length > 0
              ? <TeamList membres={showDemo ? equipeDemo : equipe} />
              : <p>{concept.equipeVide}</p>}
          </div>
        </section>
      ) : null}
      <section className="concept-next">
        <h2>{concept.destinationsTitre}</h2>
        <Link className="button-primary" href="/programme">{concept.destinationsCta}</Link>
      </section>
    </div>
  )
}

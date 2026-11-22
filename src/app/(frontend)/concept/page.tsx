import type { Metadata } from 'next'
import Link from 'next/link'

import { TeamList } from '@/components/TeamList'
import { getPublishedTeam, getSiteContent } from '@/lib/site'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Le concept',
  description: 'Jouer, découvrir une destination et partager un séjour padel en groupe.',
}

export default async function ConceptPage() {
  const [contenu, equipe] = await Promise.all([getSiteContent(), getPublishedTeam()])
  const { concept } = contenu

  return (
    <>
      <section className="band band-paper">
        <div className="wrap">
          <h1>{concept.titre}</h1>
          {concept.chapo ? <p className="lede">{concept.chapo}</p> : null}
          <p className="cta-row">
            <Link className="button-primary" href="/programme">
              Découvrir nos stages
            </Link>
          </p>
          {concept.sections.length > 0 ? (
            <div className="card-grid concept-sections">
              {concept.sections.map((section: { titre: string; texte: string }, index: number) => (
                <article className="concept-section" key={`${section.titre}-${index}`}>
                  {section.titre ? <h2>{section.titre}</h2> : null}
                  {section.texte ? <p>{section.texte}</p> : null}
                </article>
              ))}
            </div>
          ) : null}
        </div>
      </section>
      <section className="band band-sand">
        <div className="wrap">
          {concept.equipeTitre ? <h2>{concept.equipeTitre}</h2> : null}
          {equipe.length === 0 ? (
            <p className="lede">{concept.equipeVide}</p>
          ) : (
            <TeamList membres={equipe} />
          )}
        </div>
      </section>
    </>
  )
}

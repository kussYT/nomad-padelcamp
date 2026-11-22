import Link from 'next/link'

type SurMesureProps = {
  titre: string
  texte: string
  libelle: string
}

export function SurMesure({ titre, texte, libelle }: SurMesureProps) {
  return (
    <section className="sur-mesure" id="sur-mesure">
      <div className="wrap">
        {titre ? <h2>{titre}</h2> : null}
        {texte ? <p>{texte}</p> : null}
        <Link className="button-primary" href="/contact?motif=sur-mesure">
          {libelle || 'Nous contacter'}
        </Link>
      </div>
    </section>
  )
}

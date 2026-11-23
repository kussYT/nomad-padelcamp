import Link from 'next/link'

type SurMesureProps = {
  titre: string
  texte: string
  libelle: string
}

export function SurMesure({ titre, texte, libelle }: SurMesureProps) {
  return (
    <section className="sur-mesure" id="sur-mesure" aria-labelledby="titre-sur-mesure">
      <div className="inner-page-wrap">
        <h2 id="titre-sur-mesure">{titre || 'Stages sur mesure'}</h2>
        {texte ? <p>{texte}</p> : null}
        <Link className="button-primary" href="/contact?motif=sur-mesure">
          {libelle || 'Nous contacter'}
        </Link>
      </div>
    </section>
  )
}

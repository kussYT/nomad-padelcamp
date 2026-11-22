import Link from 'next/link'

import { DestinationList } from '@/components/DestinationList'
import { Hero } from '@/components/Hero'
import { PillarList } from '@/components/PillarList'
import { SurMesure } from '@/components/SurMesure'
import { getPublishedDestinations, getSiteContent } from '@/lib/site'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const [contenu, destinations] = await Promise.all([
    getSiteContent(),
    getPublishedDestinations(),
  ])
  const { accueil, stages } = contenu
  const hasPresentation =
    Boolean(accueil.presentationTitre) ||
    Boolean(accueil.presentationTexte) ||
    accueil.piliers.length > 0

  return (
    <>
      <Hero
        surtitre={accueil.surtitre}
        titre={accueil.titre}
        accent={accueil.accent}
        chapo={accueil.chapo}
        libelleCta={accueil.libelleCta}
      />
      {hasPresentation ? (
        <section className="band band-paper">
          <div className="wrap">
            {accueil.presentationTitre ? <h2>{accueil.presentationTitre}</h2> : null}
            {accueil.presentationTexte ? <p className="lede">{accueil.presentationTexte}</p> : null}
            <PillarList piliers={accueil.piliers} />
          </div>
        </section>
      ) : null}
      {destinations.length > 0 ? (
        <section className="band band-ocean">
          <div className="wrap">
            <div className="section-heading">
              <h2>Destinations</h2>
              <Link className="text-link" href="/programme">
                Voir les stages
              </Link>
            </div>
            <DestinationList destinations={destinations} />
          </div>
        </section>
      ) : null}
      <SurMesure
        titre={stages.surMesureTitre}
        texte={stages.surMesureTexte}
        libelle={stages.surMesureCta}
      />
    </>
  )
}

import type { Metadata } from 'next'

import { DestinationList } from '@/components/DestinationList'
import { StageList } from '@/components/StageList'
import { SurMesure } from '@/components/SurMesure'
import { getPublishedDestinations, getSiteContent } from '@/lib/site'
import { getPublishedStages } from '@/lib/stages'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Nos stages',
  description: 'Découvrez les prochains stages et séjours Nomad Padel Camp.',
}

export default async function ProgrammePage() {
  const [contenu, destinations, stages] = await Promise.all([
    getSiteContent(),
    getPublishedDestinations(),
    getPublishedStages(),
  ])
  const textes = contenu.stages

  return (
    <>
      <section className="band band-paper">
        <div className="wrap">
          <h1>{textes.titre}</h1>
          {textes.chapo ? <p className="lede">{textes.chapo}</p> : null}
          {destinations.length > 0 ? (
            <>
              <h2 className="section-space">Destinations</h2>
              <DestinationList destinations={destinations} />
            </>
          ) : null}
          {textes.noteDepart ? <p className="note-depart">{textes.noteDepart}</p> : null}
          <h2 className="section-space" id="titre-stages">
            Stages publiés
          </h2>
          <StageList stages={stages} />
        </div>
      </section>
      <SurMesure
        titre={textes.surMesureTitre}
        texte={textes.surMesureTexte}
        libelle={textes.surMesureCta}
      />
    </>
  )
}

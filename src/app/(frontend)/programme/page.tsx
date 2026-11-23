import type { Metadata } from 'next'

import { DestinationList } from '@/components/DestinationList'
import { Hero } from '@/components/Hero'
import { StageList } from '@/components/StageList'
import { SurMesure } from '@/components/SurMesure'
import { getPublishedDestinations, getSiteContent } from '@/lib/site'
import { getPublishedStages } from '@/lib/stages'
import '../inner-page.css'
import './programme.css'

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
    <div className="nomad-inner-page nomad-stages">
      <Hero
        titre={textes.titre}
        chapo={textes.chapo}
        photo="/nomad/stages-marbella.webp"
        taillesPhoto="(max-width: 640px) 900px, 100vw"
        libelleCta={destinations.length > 0 ? 'Découvrir nos destinations' : 'Voir les départs'}
        lienCta={destinations.length > 0 ? '#destinations' : '#prochains-departs'}
      />
      {destinations.length > 0 ? (
        <section className="inner-page-wrap stages-destinations" aria-labelledby="destinations">
          <h2 id="destinations">Nos destinations</h2>
          <DestinationList destinations={destinations} />
        </section>
      ) : null}
      <section className="stages-departs" aria-labelledby="prochains-departs">
        <div className="inner-page-wrap">
          <div className="stages-departs-heading">
            <h2 id="prochains-departs">Prochains départs</h2>
            {textes.noteDepart ? <p>{textes.noteDepart}</p> : null}
          </div>
          {stages.length > 0 || !textes.noteDepart ? <StageList stages={stages} /> : null}
        </div>
      </section>
      <SurMesure
        titre={textes.surMesureTitre}
        texte={textes.surMesureTexte}
        libelle={textes.surMesureCta}
      />
    </div>
  )
}

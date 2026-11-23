import type { Metadata } from 'next'
import Link from 'next/link'

import { DestinationList } from '@/components/DestinationList'
import { Hero } from '@/components/Hero'
import { StageList } from '@/components/StageList'
import { SurMesure } from '@/components/SurMesure'
import { getPublishedDestinations, getSiteContent } from '@/lib/site'
import { countryKey } from '@/lib/stage-presentation'
import { getVisibleStages } from '@/lib/stages'
import '../inner-page.css'
import './programme.css'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Nos stages',
  description: 'Découvrez les prochains stages et séjours Nomad Padel Camp.',
}

export default async function ProgrammePage({
  searchParams,
}: {
  searchParams: Promise<{ destination?: string | string[] }>
}) {
  const [contenu, destinations, { stages, isDemo }, query] = await Promise.all([
    getSiteContent(),
    getPublishedDestinations(),
    getVisibleStages(),
    searchParams,
  ])
  const textes = contenu.stages
  const destination = typeof query.destination === 'string' ? countryKey(query.destination) : ''
  const matchingStages = destination ? stages.filter((stage) => countryKey(stage.country) === destination) : []
  const filteredCountry = matchingStages[0]?.country
  const stagesAffiches = filteredCountry ? matchingStages : stages
  const heading = isDemo ? 'Exemples de stages' : textes.departsTitre

  return (
    <div className="nomad-inner-page nomad-stages">
      <Hero
        titre={textes.titre}
        chapo={textes.chapo}
        photo={textes.photo ?? '/nomad/stages-marbella.webp'}
        taillesPhoto="(max-width: 640px) 900px, 100vw"
        libelleCta={destinations.length > 0 ? textes.libelleCta : 'Voir les départs'}
        lienCta={destinations.length > 0 ? '#destinations' : '#prochains-departs'}
      />
      {destinations.length > 0 ? (
        <section className="inner-page-wrap stages-destinations" aria-labelledby="destinations">
          <h2 id="destinations">{textes.destinationsTitre}</h2>
          <DestinationList destinations={destinations} stages={stages} />
        </section>
      ) : null}
      <section className="stages-departs" aria-labelledby="prochains-departs">
        <div className="inner-page-wrap">
          <div className="stages-departs-heading">
            <h2 id="prochains-departs">{filteredCountry ? `Stages · ${filteredCountry}` : heading}</h2>
            {filteredCountry ? (
              <Link className="text-link" href="/programme#prochains-departs">Tous les stages</Link>
            ) : textes.noteDepart ? <p>{textes.noteDepart}</p> : null}
          </div>
          {stagesAffiches.length > 0 || !textes.noteDepart ? <StageList stages={stagesAffiches} /> : null}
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

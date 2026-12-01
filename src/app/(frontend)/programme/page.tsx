import type { Metadata } from 'next'
import Link from 'next/link'

import { DestinationList } from '@/components/DestinationList'
import { Hero } from '@/components/Hero'
import { Newsletter } from '@/components/Newsletter'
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
    getPublishedDestinations(true),
    getVisibleStages(true),
    searchParams,
  ])
  const textes = contenu.stages
  const destination = typeof query.destination === 'string' ? countryKey(query.destination) : ''
  const matchingStages = destination ? stages.filter((stage) => countryKey(stage.country) === destination) : []
  const filteredCountry = matchingStages[0]?.country
  const stagesAffiches = filteredCountry ? matchingStages : stages
  const aDesDeparts = stagesAffiches.length > 0
  const paysAvecStages = new Set(stages.map((stage) => countryKey(stage.country)))
  const proposeAlertes = isDemo || destinations.some(({ pays }) => !paysAvecStages.has(countryKey(pays)))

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
          <div className="stages-destinations-heading">
            <h2 id="destinations">{textes.destinationsTitre}</h2>
            {proposeAlertes ? <p>Une destination vous tente ? Inscrivez-vous pour être prévenu dès l’annonce des dates.</p> : null}
          </div>
          <DestinationList destinations={destinations} stages={stages} isDemo={isDemo} />
        </section>
      ) : null}
      <section className="stages-departs" aria-labelledby="prochains-departs">
        <div className="inner-page-wrap">
          <div className="stages-departs-heading">
            <h2 id="prochains-departs">{filteredCountry ? `Stages · ${filteredCountry}` : textes.departsTitre}</h2>
            {filteredCountry ? (
              <Link className="text-link" href="/programme#prochains-departs">Tous les stages</Link>
            ) : aDesDeparts && textes.noteDepart ? <p>{textes.noteDepart}</p> : null}
          </div>
          {aDesDeparts ? <StageList stages={stagesAffiches} /> : (
            <div className="stages-annonce">
              <p>{textes.noteDepart || 'Les dates seront annoncées prochainement.'}</p>
              {destinations.length > 0 ? (
                <a className="text-link" href="#destinations">Choisir une destination</a>
              ) : <a className="text-link" href="#sur-mesure">Préparer un séjour sur mesure</a>}
            </div>
          )}
        </div>
      </section>
      <SurMesure
        titre={textes.surMesureTitre}
        texte={textes.surMesureTexte}
        libelle={textes.surMesureCta}
      />
      <Newsletter />
    </div>
  )
}

import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { Hero } from '@/components/Hero'
import { formatStageRange, formatTarif, stageAvailability, stageLocation, stagePhoto } from '@/lib/stage-presentation'
import { getVisibleStages } from '@/lib/stages'
import '../../inner-page.css'
import './stage.css'

type PageProps = { params: Promise<{ slug: string }> }

export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const { stages, isDemo } = await getVisibleStages(true)
  const stage = stages.find((item) => item.slug === slug)
  if (!stage) notFound()

  return {
    title: stage.title,
    description: stage.summary,
    ...(isDemo ? { robots: { index: false, follow: false } } : {}),
  }
}

export default async function StagePage({ params }: PageProps) {
  const { slug } = await params
  const { stages, isDemo } = await getVisibleStages(true)
  const stage = stages.find((item) => item.slug === slug)
  if (!stage) notFound()

  const lieu = stageLocation(stage.destination, stage.country)
  const dates = formatStageRange(stage.startDate, stage.endDate)
  const tarif = stage.price == null ? 'Tarif à venir' : formatTarif(stage.price, stage.currency)
  const photo = stagePhoto(stage)
  const disponibilite = stageAvailability(stage.remainingPlaces)
  const excluded = stage.notIncluded ?? []
  const gallery = stage.gallery ?? []

  return (
    <div className="nomad-inner-page stage-detail" id="fiche-stage" data-demo-stage={isDemo ? stage.slug : undefined}>
      <Hero
        surtitre={lieu}
        titre={stage.title}
        chapo={stage.summary}
        photo={photo.src}
        libelleCta="Voir le séjour"
        lienCta="#sejour"
      />

      <nav className="stage-detail-nav" aria-label="Navigation des stages">
        <div className="inner-page-wrap">
          <Link href="/programme#prochains-departs"><span aria-hidden="true">←</span> Tous les stages</Link>
        </div>
      </nav>

      <div className="inner-page-wrap stage-detail-layout" id="sejour">
        <aside className="stage-detail-facts" aria-labelledby="titre-reperes">
          <h2 id="titre-reperes">En pratique</h2>
          <dl>
            {dates ? <div><dt>Dates</dt><dd>{dates}</dd></div> : null}
            {lieu ? <div><dt>Destination</dt><dd>{lieu}</dd></div> : null}
            <div>
              <dt>Tarif indicatif</dt>
              <dd className="stage-detail-price">{tarif}</dd>
              {stage.price != null && stage.priceNote ? <dd className="stage-detail-price-note">{stage.priceNote}</dd> : null}
            </div>
            {disponibilite ? <div><dt>Disponibilité</dt><dd>{disponibilite}</dd></div> : null}
          </dl>
          {stage.remainingPlaces !== 0 ? (
            <Link className="button-primary" href={`/contact?motif=stage&stage=${encodeURIComponent(stage.slug)}#formulaire`}>
              Demander une place
            </Link>
          ) : null}
        </aside>

        <div className="stage-detail-content">
          <section className="stage-overview" aria-labelledby="titre-sejour">
            <h2 id="titre-sejour">Le séjour</h2>
            {stage.description ? <p className="stage-detail-description">{stage.description}</p> : null}
          </section>

          {gallery.length > 0 ? (
            <section aria-labelledby="titre-galerie">
              <h2 id="titre-galerie">En images</h2>
              <ul className="stage-gallery">
                {gallery.map((image, index) => (
                  <li key={image.src + '-' + index}>
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes={gallery.length === 1 || (gallery.length > 2 && index === 0)
                        ? '(min-width: 900px) 55vw, 92vw'
                        : '(min-width: 900px) 28vw, (min-width: 600px) 45vw, 92vw'}
                    />
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {stage.program.length > 0 ? (
            <section aria-labelledby="titre-programme">
              <h2 id="titre-programme">Le programme</h2>
              <ol className="stage-itinerary">
                {stage.program.map((etape, index) => (
                  <li key={`${etape.title}-${index}`}>
                    {etape.label ? <p className="stage-day">{etape.label}</p> : null}
                    <div>
                      <h3>{etape.title}</h3>
                      {etape.details ? <p>{etape.details}</p> : null}
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          ) : null}

          {stage.included.length > 0 || excluded.length > 0 ? (
            <section aria-labelledby="titre-prestations">
              <h2 id="titre-prestations">Les prestations</h2>
              <div className="stage-inclusions">
                {stage.included.length > 0 ? (
                  <div>
                    <h3>Inclus dans le séjour</h3>
                    <ul>{stage.included.map((item, index) => <li key={`${item}-${index}`}>{item}</li>)}</ul>
                  </div>
                ) : null}
                {excluded.length > 0 ? (
                  <div>
                    <h3>À prévoir</h3>
                    <ul>{excluded.map((item, index) => <li key={`${item}-${index}`}>{item}</li>)}</ul>
                  </div>
                ) : null}
              </div>
            </section>
          ) : null}
        </div>
      </div>
    </div>
  )
}

import Image from 'next/image'
import Link from 'next/link'

import { formatStageRange, formatTarif, stageAvailability, stageLink, stageLocation, stagePhoto } from '@/lib/stage-presentation'
import type { StagePublic } from '@/lib/stages'

export function StageList({ stages }: { stages: StagePublic[] }) {
  if (stages.length === 0) {
    return (
      <div className="empty-state">
        <p>Aucun stage n’est publié pour le moment.</p>
        <a className="text-link" href="#sur-mesure">Préparer un séjour sur mesure</a>
      </div>
    )
  }

  return (
    <ul className="card-grid stage-list">
      {stages.map((stage) => {
        const dates = formatStageRange(stage.startDate, stage.endDate)
        const lieu = stageLocation(stage.destination, stage.country)
        const disponibilite = stageAvailability(stage.remainingPlaces)
        return (
          <li className="stage-card" key={stage.id}>
            <Link className="stage-teaser" href={stageLink(stage.slug)}>
              <div className="stage-teaser-photo">
                <Image src={stagePhoto(stage).src} fill sizes="(min-width: 760px) 46vw, 100vw" alt="" />
                <div className="stage-teaser-title">
                  {lieu ? <p className="stage-kicker">{lieu}</p> : null}
                  <h3>{stage.title}</h3>
                </div>
              </div>
              <div className="stage-teaser-details">
                <div className="stage-teaser-meta">
                  {dates ? <p className="stage-teaser-dates">{dates}</p> : null}
                  {disponibilite ? <p className="stage-teaser-dispo">{disponibilite}</p> : null}
                  <p className="stage-teaser-price">
                    {stage.price == null ? 'Tarif à venir' : formatTarif(stage.price, stage.currency)}
                  </p>
                </div>
                <span className="stage-teaser-link">Voir le séjour <span aria-hidden="true">↗</span></span>
              </div>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

import Image from 'next/image'
import Link from 'next/link'

import { destinationOption } from '@/lib/destination-interest'
import type { DestinationPublique } from '@/lib/site'
import { countryCourt, countryKey, stageLink } from '@/lib/stage-presentation'
import type { StagePublic } from '@/lib/stages'

export function DestinationList({
  destinations,
  stages,
  feature = false,
  isDemo = false,
}: {
  destinations: DestinationPublique[]
  stages: StagePublic[]
  feature?: boolean
  isDemo?: boolean
}) {
  if (destinations.length === 0) return null

  const dernierIndex = destinations.length - 1

  return (
    <ul className={feature ? 'card-grid home-destination-grid' : 'card-grid card-grid-destinations'}>
      {destinations.map((destination, index) => {
        const country = countryKey(destination.pays)
        const court = countryCourt(destination.pays)
        const matches = country ? stages.filter((stage) => countryKey(stage.country) === country) : []
        const href = matches.length === 1
          ? stageLink(matches[0].slug)
          : matches.length > 1
            ? `/programme?destination=${encodeURIComponent(country)}#prochains-departs`
            : null
        const follow = (!href || (!feature && isDemo)) ? destinationOption(destination) : null
        const followLabel = feature ? 'Être prévenu' : 'Tenez-moi au courant'
        const label = matches.length > 1 ? 'Voir les ' + matches.length + ' stages' : 'Voir le stage'
        const photo = destination.photoUrl?.startsWith('/api/media/file/')
          ? destination.photoUrl
          : null
        const src = photo ?? court?.src
        const grandVisuel = index === 0 || (index === dernierIndex && destinations.length % 2 === 0)
        const region = destination.region?.trim() || (!photo ? court?.region : null)
        const kicker =
          destination.pays && destination.pays !== destination.nom ? destination.pays : null
        return (
          <li className="dest-card" key={`${destination.nom}-${destination.pays}-${index}`}>
            {src ? (
              <Image
                src={src}
                fill
                sizes={feature
                  ? (grandVisuel ? '(min-width: 850px) 60vw, 100vw' : '(max-width: 380px) 100vw, 50vw')
                  : '(max-width: 535px) 100vw, (min-width: 1450px) 40rem, 50vw'}
                alt=""
              />
            ) : null}
            <div className="dest-copy">
              {kicker ? <p className="dest-kicker">{kicker}</p> : null}
              {destination.nom ? <h3>{destination.nom}</h3> : null}
              {region ? <p className="dest-region">{region}</p> : null}
              <div className="dest-actions">
                {href ? (
                  <Link className="dest-status dest-link" href={href} aria-label={`${label} · ${destination.nom || destination.pays}`}>
                    {label}
                  </Link>
                ) : <p className={follow && !feature ? 'dest-availability' : 'dest-status'}>{destination.accroche || 'À venir'}</p>}
                {follow ? (
                  <Link
                    className="dest-follow"
                    href={'/contact?motif=destination&destination=' + encodeURIComponent(follow.value) + '#formulaire'}
                  >
                    <span className="dest-follow-label">{followLabel}</span>
                    {feature ? <span className="dest-follow-compact">M’alerter</span> : null}
                    <span className="sr-only"> · {follow.label}</span>
                  </Link>
                ) : null}
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

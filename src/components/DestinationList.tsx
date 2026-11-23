import Image from 'next/image'
import type { DestinationPublique } from '@/lib/site'

const courts: Record<string, { file: string; region: string }> = {
  france: { file: 'france-court-cassis', region: 'Provence' },
  maroc: { file: 'maroc-court', region: 'Région de Marrakech' },
  espagne: { file: 'espagne-court', region: 'Costa del Sol' },
  senegal: { file: 'senegal-court-saly', region: 'Petite Côte' },
}

export function DestinationList({
  destinations,
  feature = false,
}: {
  destinations: DestinationPublique[]
  feature?: boolean
}) {
  if (destinations.length === 0) return null

  return (
    <ul className={feature ? 'card-grid home-destination-grid' : 'card-grid card-grid-destinations'}>
      {destinations.map((destination, index) => {
        const country = destination.pays.trim().toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '')
        const court = courts[country]
        const photo = destination.photoUrl?.startsWith('/api/media/file/')
          ? destination.photoUrl
          : null
        const src = photo ?? (court ? `/nomad/${court.file}.webp` : null)
        const kicker =
          destination.pays && destination.pays !== destination.nom ? destination.pays : null
        return (
          <li className="dest-card" key={`${destination.nom}-${destination.pays}-${index}`}>
            {src ? (
              <Image
                src={src}
                fill
                sizes={feature && index === 0 ? '(min-width: 850px) 60vw, 100vw' : '(min-width: 1450px) 40rem, 50vw'}
                alt=""
              />
            ) : null}
            <div className="dest-copy">
              {kicker ? <p className="dest-kicker">{kicker}</p> : null}
              {destination.nom ? <h3>{destination.nom}</h3> : null}
              {!photo && court ? <p className="dest-region">{court.region}</p> : null}
              {destination.accroche ? <p className="dest-status">{destination.accroche}</p> : null}
            </div>
          </li>
        )
      })}
    </ul>
  )
}

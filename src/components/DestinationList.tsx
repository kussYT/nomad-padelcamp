type DestinationPublique = {
  nom: string
  pays: string
  accroche: string
}

export function DestinationList({ destinations }: { destinations: DestinationPublique[] }) {
  if (destinations.length === 0) return null

  return (
    <ul className="card-grid card-grid-destinations">
      {destinations.map((destination, index) => {
        const kicker =
          destination.pays && destination.pays !== destination.nom ? destination.pays : null
        return (
          <li className="dest-card" key={`${destination.nom}-${destination.pays}-${index}`}>
            {kicker ? <p className="dest-kicker">{kicker}</p> : null}
            {destination.nom ? <h3>{destination.nom}</h3> : null}
            {destination.accroche ? <p>{destination.accroche}</p> : null}
          </li>
        )
      })}
    </ul>
  )
}

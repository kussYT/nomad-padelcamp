type Pilier = { titre: string; texte: string }

export function PillarList({ piliers }: { piliers: Pilier[] }) {
  if (piliers.length === 0) return null

  return (
    <ul className="card-grid card-grid-pillars">
      {piliers.map((pilier, index) => (
        <li className="pillar" key={`${pilier.titre}-${index}`}>
          {pilier.titre ? <h3>{pilier.titre}</h3> : null}
          {pilier.texte ? <p>{pilier.texte}</p> : null}
        </li>
      ))}
    </ul>
  )
}

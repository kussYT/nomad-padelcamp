type Pilier = { titre: string; texte: string }

function PillarMark({ index }: { index: number }) {
  const marks = [
    <g key="play" transform="rotate(28 12 12)">
      <path d="M10.4 21v-5.1C7.5 14.2 6 11.2 6 8.3a6 6 0 1 1 12 0c0 2.9-1.5 5.9-4.4 7.6V21a1 1 0 0 1-1 1h-1.2a1 1 0 0 1-1-1Z" />
      <path d="M10.5 18h3M11 13.5l1 1 1-1" />
      <path d="M10 7.5h.05m3.9 0H14m-2 2h.05M9.5 10.5h.05m4.9 0h.05M12 5.7h.05" />
    </g>,
    <path key="sun" d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0Z" />,
    <path key="people" d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m16 0v-2a4 4 0 0 0-3-4m-3-9a3 3 0 0 1 0 6m-1-3a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />,
  ]
  return (
    <svg className="pillar-mark" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {marks[index % marks.length]}
    </svg>
  )
}

export function PillarList({ piliers }: { piliers: Pilier[] }) {
  if (piliers.length === 0) return null

  return (
    <ul className="card-grid card-grid-pillars">
      {piliers.map((pilier, index) => (
        <li className="pillar" key={`${pilier.titre}-${index}`}>
          <PillarMark index={index} />
          {pilier.titre ? <h3>{pilier.titre}</h3> : null}
          {pilier.texte ? <p>{pilier.texte}</p> : null}
        </li>
      ))}
    </ul>
  )
}

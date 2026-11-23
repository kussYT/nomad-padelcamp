type MembreEquipe = {
  nom: string
  role: string
  biographie: string
  photoUrl: string | null
  photoAlt: string
}

function photoSrc(url: string | null): string | null {
  if (!url) return null
  const value = url.trim()
  if (value.startsWith('/') && !value.startsWith('//')) return value
  try {
    const parsed = new URL(value)
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') return value
  } catch {
    return null
  }
  return null
}

export function TeamList({ membres }: { membres: MembreEquipe[] }) {
  if (membres.length === 0) return null

  return (
    <ul className="card-grid team-grid">
      {membres.map((membre, index) => {
        const src = photoSrc(membre.photoUrl)
        return (
          <li className="team-card" key={`${membre.nom}-${index}`}>
            {src ? (
              // Photo CMS : le domaine n’est pas connu ici, next.config reste inchangé.
              // eslint-disable-next-line @next/next/no-img-element
              <img
                className="team-photo"
                src={src}
                alt={membre.photoAlt || ''}
                width={640}
                height={640}
                loading="lazy"
                decoding="async"
              />
            ) : null}
            <div className="team-card-copy">
              {membre.nom ? <h3>{membre.nom}</h3> : null}
              {membre.role ? <p className="team-role">{membre.role}</p> : null}
              {membre.biographie ? <p>{membre.biographie}</p> : null}
            </div>
          </li>
        )
      })}
    </ul>
  )
}

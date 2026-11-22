import Image from 'next/image'
import Link from 'next/link'

type HeroProps = {
  surtitre: string
  titre: string
  accent: string
  chapo: string
  libelleCta: string
}

function renduTitre(titre: string, accent: string) {
  const fragment = accent.trim()
  if (!fragment) return titre

  const index = titre.indexOf(fragment)
  if (index === -1) {
    return (
      <>
        {titre} <em className="hero-accent">{fragment}</em>
      </>
    )
  }

  return (
    <>
      {titre.slice(0, index).trimEnd()}
      <em className="hero-accent">{fragment}</em>
      {titre.slice(index + fragment.length)}
    </>
  )
}

export function Hero({ surtitre, titre, accent, chapo, libelleCta }: HeroProps) {
  return (
    <section className="nomad-hero">
      <Image
        src="/nomad/hero.webp"
        alt="Joueur de padel vu de dos, raquette à la main, sur un court ouvert vers la mer et les palmiers"
        fill
        preload
        sizes="100vw"
        className="nomad-hero-photo"
        style={{ objectFit: 'cover' }}
      />
      <div className="nomad-hero-veil" aria-hidden="true" />
      <div className="nomad-hero-copy">
        {surtitre ? <p className="eyebrow">{surtitre}</p> : null}
        <h1>{renduTitre(titre, accent)}</h1>
        {chapo ? <p className="chapo">{chapo}</p> : null}
        <Link className="button-primary" href="/programme">
          {libelleCta || 'Nos stages'}
        </Link>
      </div>
    </section>
  )
}

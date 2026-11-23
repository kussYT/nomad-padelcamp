import Image from 'next/image'
import Link from 'next/link'

type HeroProps = {
  surtitre?: string
  titre: string
  accent?: string
  chapo: string
  libelleCta: string
  lienCta?: string
  photo?: string
  taillesPhoto?: string
}

function renduTitre(titre: string, accent: string) {
  const fragment = accent.trim()
  if (!fragment) return titre

  const index = titre.indexOf(fragment)
  if (index === -1) return titre

  return (
    <>
      {titre.slice(0, index).trimEnd()}
      <em className="hero-accent">{fragment}</em>
      {titre.slice(index + fragment.length)}
    </>
  )
}

export function Hero({
  surtitre,
  titre,
  accent = '',
  chapo,
  libelleCta,
  lienCta = '/programme',
  photo = '/nomad/hero.webp',
  taillesPhoto = '(max-width: 560px) 1200px, 100vw',
}: HeroProps) {
  return (
    <section className="nomad-hero">
      <Image
        src={photo}
        alt=""
        fill
        preload
        sizes={taillesPhoto}
        className="nomad-hero-photo"
        style={{ objectFit: 'cover' }}
      />
      <div className="nomad-hero-veil" aria-hidden="true" />
      <div className="nomad-hero-copy">
        {surtitre ? <p className="eyebrow">{surtitre}</p> : null}
        <h1>{renduTitre(titre, accent)}</h1>
        {chapo ? <p className="chapo">{chapo}</p> : null}
        <Link className="button-primary" href={lienCta}>
          {libelleCta || 'Nos stages'}
        </Link>
      </div>
    </section>
  )
}

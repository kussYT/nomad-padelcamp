import Image from 'next/image'
import Link from 'next/link'

type HeroProps = {
  surtitre: string
  titre: string
  accent: string
  chapo: string
  libelleCta: string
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
        <h1>
          {titre}
          {accent ? (
            <>
              {' '}
              <em className="hero-accent">{accent}</em>
            </>
          ) : null}
        </h1>
        {chapo ? <p className="chapo">{chapo}</p> : null}
        <Link className="button-primary" href="/programme">
          {libelleCta || 'Nos stages'}
        </Link>
      </div>
    </section>
  )
}

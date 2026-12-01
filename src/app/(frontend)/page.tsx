import Link from 'next/link'
import Image from 'next/image'

import { DestinationList } from '@/components/DestinationList'
import { Hero } from '@/components/Hero'
import { Newsletter } from '@/components/Newsletter'
import { PillarList } from '@/components/PillarList'
import { getPublishedDestinations, getSiteContent } from '@/lib/site'
import { getVisibleStages } from '@/lib/stages'
import { contenuEditorialParDefaut } from '@/lib/contenu-defaut'
import './home.css'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const [contenu, destinations, catalogue] = await Promise.all([
    getSiteContent(),
    getPublishedDestinations(true),
    getVisibleStages(true),
  ])
  const { accueil, stages } = contenu
  const defaults = contenuEditorialParDefaut.stages
  const defaultDestinationsTitle = accueil.destinationsTitre === contenuEditorialParDefaut.accueil.destinationsTitre
  const tailorTitle = accueil.surMesureTitre || (stages.surMesureTitre === defaults.surMesureTitre
    ? 'Votre groupe. Votre terrain.'
    : stages.surMesureTitre)
  const tailorText = accueil.surMesureTexte || (stages.surMesureTexte === defaults.surMesureTexte
    ? 'Entre amis, avec votre club ou votre entreprise, dites-nous combien vous êtes, quand vous voulez partir et ce que vous aimeriez jouer. On construit le séjour avec vous.'
    : stages.surMesureTexte)
  const tailorCta = accueil.surMesureCta || (stages.surMesureCta === defaults.surMesureCta
    ? 'Parlons de votre séjour'
    : stages.surMesureCta)

  return (
    <div className="nomad-home">
      <Hero
        surtitre={accueil.surtitre}
        titre={accueil.titre}
        accent={accueil.accent}
        chapo={accueil.chapo}
        libelleCta={accueil.libelleCta}
        photo={accueil.photo ?? undefined}
      />
      {accueil.piliers.length > 0 ? (
        <section className="band band-benefits" aria-label="Les atouts Nomad">
          <div className="wrap">
            <PillarList piliers={accueil.piliers} />
          </div>
        </section>
      ) : null}
      {destinations.length > 0 ? (
        <section className="home-destinations" id="destinations" aria-labelledby="home-destinations-title">
          <div className="wrap">
            <div className="home-destinations-heading">
              <h2 id="home-destinations-title">
                {defaultDestinationsTitle ? <>Nos prochaines<br />destinations</> : accueil.destinationsTitre}
                {/[.!?…]$/.test(accueil.destinationsTitre) ? null : <span aria-hidden="true">.</span>}
              </h2>
              <div>
                {stages.noteDepart ? <p>{stages.noteDepart}</p> : null}
                <Link className="text-link" href="/programme#prochains-departs">{accueil.destinationsCta}</Link>
              </div>
            </div>
            <DestinationList destinations={destinations} stages={catalogue.stages} feature isDemo={catalogue.isDemo} />
          </div>
        </section>
      ) : null}
      {accueil.presentationTitre || accueil.presentationTexte ? (
        <section className="home-experience">
          <div className="home-experience-photo">
            <Image src={accueil.presentationPhoto ?? '/nomad/experience-v2.webp'} fill sizes="(min-width: 850px) 55vw, 100vw" alt="" />
          </div>
          <div className="home-experience-copy">
            {accueil.presentationTitre ? <h2>{accueil.presentationTitre}</h2> : null}
            {accueil.presentationTexte ? <p>{accueil.presentationTexte}</p> : null}
            <Link className="text-link" href="/concept">{accueil.presentationCta}</Link>
          </div>
        </section>
      ) : null}
      <section className="home-tailor" id="sur-mesure" aria-labelledby="home-tailor-title">
        <div className="home-tailor-photo">
          <Image src={accueil.surMesurePhoto ?? '/nomad/contact-v2.webp'} fill sizes="(min-width: 850px) 50vw, 100vw" alt="" />
        </div>
        <div className="home-tailor-copy">
          <p className="home-tailor-label">Stages sur mesure</p>
          <h2 id="home-tailor-title">{tailorTitle}</h2>
          {tailorText ? <p className="home-tailor-description">{tailorText}</p> : null}
          <Link className="button-primary" href="/contact?motif=sur-mesure">
            {tailorCta}
          </Link>
        </div>
      </section>
      <Newsletter />
    </div>
  )
}

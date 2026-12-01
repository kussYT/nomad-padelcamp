import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { ContactForm } from '@/components/ContactForm'
import { Hero } from '@/components/Hero'
import { isMotif } from '@/lib/contact-fields'
import { destinationOption, optionsDestinations } from '@/lib/destination-interest'
import { newsletterDisponible } from '@/lib/mailing'
import { liensReseaux, lienWhatsApp } from '@/lib/liens-sociaux'
import { getPublishedDestinations, getSiteContent } from '@/lib/site'
import { countryCourt } from '@/lib/stage-presentation'
import { getVisibleStages } from '@/lib/stages'
import '../inner-page.css'
import './contact.css'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Nous contacter',
  description: 'Contactez Nomad Padel Camp pour préparer votre prochain séjour padel.',
}

function texte(value: unknown): string {
  return typeof value === 'string' ? value.trim() : ''
}

function lienMailto(value: string): string | null {
  if (!value || /[\s<>]/.test(value)) return null
  return `mailto:${value}`
}

function lienTelephone(value: string): string | null {
  if (!/^[0-9+().\s-]+$/.test(value)) return null
  const compact = value.replace(/[^\d+]/g, '')
  if (!/^\+?\d{6,15}$/.test(compact)) return null
  return `tel:${compact}`
}

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ motif?: string | string[]; stage?: string | string[]; destination?: string | string[] }>
}) {
  const query = await searchParams
  const rawMotif = Array.isArray(query.motif) ? query.motif[0] : query.motif
  const defaultMotif = rawMotif && isMotif(rawMotif) ? rawMotif : undefined
  if (defaultMotif === 'destination') {
    const cartes = await getPublishedDestinations(true)
    const destinations = optionsDestinations(cartes)
    const destination = destinations.find((option) => option.value === query.destination)
    const carte = destination && cartes.find((item) => destinationOption(item).value === destination.value)
    const photo = carte && (carte.photoUrl?.startsWith('/api/media/file/')
      ? carte.photoUrl
      : countryCourt(carte.pays)?.src)

    return (
      <div className="nomad-inner-page nomad-contact">
        <section className="inner-page-wrap contact-alerte" id="formulaire" aria-labelledby="titre-alerte">
          <div className="contact-alerte-copy">
            <Link className="contact-alerte-retour" href="/programme#destinations">
              <span aria-hidden="true">←</span> Toutes les destinations
            </Link>
            <h1 id="titre-alerte">Suivre une destination</h1>
            <ContactForm
              key={destination?.value}
              defaultMotif="destination"
              defaultDestination={destination?.value}
              destinations={destinations}
            />
          </div>
          {photo ? (
            <div className="contact-alerte-photo" aria-hidden="true">
              <Image src={photo} alt="" fill sizes="(min-width: 900px) 44vw, 0px" />
            </div>
          ) : null}
        </section>
      </div>
    )
  }

  const stageSlug = typeof query.stage === 'string' ? query.stage : ''
  const stage = defaultMotif === 'stage' && stageSlug
    ? (await getVisibleStages(true)).stages.find((item) => item.slug === stageSlug)
    : undefined

  const complet = stage?.remainingPlaces === 0
  const site = await getSiteContent()
  const titre = texte(site.contact?.titre) || 'Nous contacter'
  const chapo = texte(site.contact?.chapo)
  const emailPublic = texte(site.coordonnees?.emailPublic)
  const whatsappLien = lienWhatsApp(site.coordonnees.whatsapp)
  const reseaux = liensReseaux(site.coordonnees)
  const telephone = texte(site.coordonnees?.telephone)
  const telephonePublie = site.coordonnees?.telephonePublie === true
  const mailto = lienMailto(emailPublic)
  const afficherTelephone = telephonePublie && telephone.length > 0
  const telephoneLien = afficherTelephone ? lienTelephone(telephone) : null

  return (
    <div className="nomad-inner-page nomad-contact">
      <Hero
        titre={titre}
        chapo={chapo}
        photo={site.contact.photo ?? '/nomad/concept-duo.webp'}
        libelleCta={site.contact.libelleCta}
        lienCta="#formulaire"
      />
      <section className="inner-page-wrap contact-body" aria-labelledby="formulaire">
        <div className="contact-message">
          <h2 id="formulaire">{stage ? (complet ? 'Stage complet' : 'Demander une place') : site.contact.formulaireTitre}</h2>
          {complet ? (
            <p className="contact-form"><Link className="text-link" href="/programme#prochains-departs">Voir les autres stages</Link></p>
          ) : (
            <ContactForm
              key={stage?.id ?? defaultMotif ?? 'libre'}
              defaultMotif={defaultMotif}
              stageSlug={stage?.slug}
              stageTitle={stage?.title}
              maximumPlaces={stage?.remainingPlaces}
              newsletter={newsletterDisponible()}
              defaultMessage={stage ? `Bonjour, je souhaite participer au stage « ${stage.title} ».` : undefined}
            />
          )}
        </div>
        {mailto || whatsappLien || afficherTelephone || reseaux.length > 0 ? (
          <aside className="contact-direct" aria-labelledby="contact-direct">
            <h2 id="contact-direct">{site.contact.liensTitre}</h2>
            <ul>
              {mailto ? (
                <li>
                  <a href={mailto}>
                    <strong>E-mail</strong>
                    <span>{emailPublic}</span>
                  </a>
                </li>
              ) : null}
              {whatsappLien ? (
                <li>
                  <a href={whatsappLien}>
                    <strong>WhatsApp</strong>
                    <span>Ouvrir la conversation</span>
                  </a>
                </li>
              ) : null}
              {afficherTelephone ? (
                <li>
                  {telephoneLien ? (
                    <a href={telephoneLien}>
                      <strong>Téléphone</strong>
                      <span>{telephone}</span>
                    </a>
                  ) : <p>{telephone}</p>}
                </li>
              ) : null}
              {reseaux.map(({ nom, href }) => (
                <li key={nom}>
                  <a href={href}>
                    <strong>{nom}</strong>
                    <span>Suivre Nomad Padel Camp <span aria-hidden="true">↗</span></span>
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        ) : null}
      </section>
    </div>
  )
}

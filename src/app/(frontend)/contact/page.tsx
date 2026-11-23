import type { Metadata } from 'next'

import { ContactForm } from '@/components/ContactForm'
import { Hero } from '@/components/Hero'
import { isMotif } from '@/lib/contact-fields'
import { getSiteContent } from '@/lib/site'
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
  searchParams: Promise<{ motif?: string | string[]; stage?: string | string[] }>
}) {
  const query = await searchParams
  const rawMotif = Array.isArray(query.motif) ? query.motif[0] : query.motif
  const defaultMotif = rawMotif && isMotif(rawMotif) ? rawMotif : undefined
  const stageSlug = typeof query.stage === 'string' ? query.stage : ''
  const stage = defaultMotif === 'stage' && stageSlug
    ? (await getVisibleStages()).stages.find((item) => item.slug === stageSlug)
    : undefined

  const site = await getSiteContent()
  const titre = texte(site.contact?.titre) || 'Nous contacter'
  const chapo = texte(site.contact?.chapo)
  const emailPublic = texte(site.coordonnees?.emailPublic)
  const whatsapp = texte(site.coordonnees?.whatsapp)
  const telephone = texte(site.coordonnees?.telephone)
  const telephonePublie = site.coordonnees?.telephonePublie === true
  const mailto = lienMailto(emailPublic)
  const whatsappLien = /^\d+$/.test(whatsapp) ? `https://wa.me/${whatsapp}` : null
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
          <h2 id="formulaire">{site.contact.formulaireTitre}</h2>
          <ContactForm
            key={stage?.id ?? defaultMotif ?? 'libre'}
            defaultMotif={defaultMotif}
            defaultMessage={stage ? `Bonjour, je souhaite en savoir plus sur le stage « ${stage.title} ».` : undefined}
          />
        </div>
        {mailto || whatsappLien || afficherTelephone ? (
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
            </ul>
          </aside>
        ) : null}
      </section>
    </div>
  )
}

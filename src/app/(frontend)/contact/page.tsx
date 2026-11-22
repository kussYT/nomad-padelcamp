import type { Metadata } from 'next'
import Link from 'next/link'

import { ContactForm } from '@/components/ContactForm'
import { isMotif } from '@/lib/contact-fields'
import { getSiteContent } from '@/lib/site'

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
  searchParams: Promise<{ motif?: string | string[] | undefined }>
}) {
  const query = await searchParams
  const rawMotif = Array.isArray(query.motif) ? query.motif[0] : query.motif
  const defaultMotif = rawMotif && isMotif(rawMotif) ? rawMotif : undefined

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
    <section className="px-6 py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-brand-green">
            Contact
          </p>
          <h1 className="mt-4 text-5xl font-semibold text-brand-green sm:text-6xl">{titre}</h1>
          {chapo ? <p className="mt-6 max-w-xl leading-8 text-brand-green/75">{chapo}</p> : null}
          {mailto || whatsappLien || afficherTelephone ? (
            <div className="mt-6 flex flex-wrap gap-3">
              {mailto ? (
                <a className="button-secondary" href={mailto}>
                  Écrire par e-mail
                </a>
              ) : null}
              {whatsappLien ? (
                <a className="button-secondary" href={whatsappLien}>
                  Écrire sur WhatsApp
                </a>
              ) : null}
              {afficherTelephone ? (
                telephoneLien ? (
                  <a className="button-secondary" href={telephoneLien}>
                    {telephone}
                  </a>
                ) : (
                  <p className="self-center font-semibold text-brand-green">{telephone}</p>
                )
              ) : null}
            </div>
          ) : null}
          <p className="mt-6 text-sm leading-6 text-brand-green/80">
            <Link className="font-semibold underline" href="/confidentialite">
              Lire la notice de confidentialité
            </Link>
          </p>
        </div>
        <ContactForm key={defaultMotif ?? 'libre'} defaultMotif={defaultMotif} />
      </div>
    </section>
  )
}

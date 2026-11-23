import type { Metadata } from 'next'
import Link from 'next/link'

import { emailValide } from '@/lib/contact-fields'
import { getSiteContent } from '@/lib/site'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Confidentialité',
  description: 'Notice de confidentialité du formulaire de contact Nomad Padel Camp.',
}

function texte(value: unknown): string {
  return typeof value === 'string' ? value.trim() : ''
}

export default async function ConfidentialitePage() {
  const site = await getSiteContent()
  const emailPublic = texte(site.coordonnees?.emailPublic)
  const emailLien = emailValide(emailPublic) ? emailPublic : ''

  return (
    <section className="px-6 py-20 sm:py-28">
      <article className="mx-auto max-w-3xl text-brand-green">
        <p className="rounded-2xl border border-brand-green/20 bg-brand-yellow px-4 py-3 font-semibold">
          Texte à faire valider par VersaTech et Loïc avant mise en ligne.
        </p>
        <h1 className="mt-8 text-4xl font-semibold sm:text-5xl">Notice de confidentialité</h1>
        <p className="mt-6 leading-8 text-brand-green/80">
          Cette page décrit, de façon provisoire, le traitement des données envoyées depuis le
          formulaire de contact. Ce n’est pas un avis juridique final.
        </p>

        <h2 className="mt-10 text-2xl font-semibold">Responsable de traitement</h2>
        <p className="mt-3 leading-8 text-brand-green/80">
          Le responsable pressenti est Nomad Padel Camp, représenté par Loïc Demarbaix. Cette
          désignation est à confirmer avant la mise en ligne.
        </p>

        <h2 className="mt-10 text-2xl font-semibold">Finalités</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-8 text-brand-green/80">
          <li>Répondre à la demande envoyée par le formulaire.</li>
          <li>Prévenir par e-mail de l’annonce de dates pour la destination choisie, à la demande de la personne.</li>
          <li>
            Envoyer les actualités des stages uniquement si la case prévue à cet effet a été cochée.
            Elle est facultative et décochée par défaut.
          </li>
        </ul>

        <h2 className="mt-10 text-2xl font-semibold">Données concernées</h2>
        <p className="mt-3 leading-8 text-brand-green/80">
          Nom, adresse e-mail, motif, message ou destination choisie, état du consentement aux actualités, date de ce
          consentement ou de son retrait, et source du consentement (formulaire de contact).
        </p>

        <h2 className="mt-10 text-2xl font-semibold">Base</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-8 text-brand-green/80">
          <li>
            Le message est traité pour répondre à une demande précontractuelle, et sur l’intérêt
            légitime de l’organisateur à donner suite aux sollicitations reçues via le site.
          </li>
          <li>
            L’envoi des actualités repose sur le consentement, distinct de l’envoi du message.
          </li>
        </ul>

        <h2 className="mt-10 text-2xl font-semibold">Durée</h2>
        <p className="mt-3 leading-8 text-brand-green/80">
          Les durées ne sont pas encore arrêtées et doivent être validées. À titre indicatif : le
          message est conservé le temps de traiter la demande et de son suivi ; l’inscription aux
          actualités est conservée jusqu’au retrait du consentement. Une trace du désabonnement peut
          être gardée le temps nécessaire pour ne pas réécrire à la personne par erreur.
        </p>

        <h2 className="mt-10 text-2xl font-semibold">Destinataires</h2>
        <p className="mt-3 leading-8 text-brand-green/80">
          Les données sont destinées à l’organisateur de Nomad Padel Camp et à l’hébergeur du site,
          pour faire fonctionner le formulaire et, le cas échéant, les actualités. Elles ne sont pas
          vendues.
        </p>

        <h2 className="mt-10 text-2xl font-semibold">Vos droits</h2>
        <p className="mt-3 leading-8 text-brand-green/80">
          Vous pouvez demander l’accès à vos données, leur rectification, leur effacement, et vous
          opposer à leur utilisation. Vous pouvez retirer le consentement aux actualités à tout
          moment : ce retrait ne remet pas en cause le traitement du message déjà envoyé.
        </p>
        <p className="mt-3 leading-8">
          <Link className="font-semibold underline" href="/desinscription">
            Ouvrir la page de désinscription
          </Link>
        </p>

        <h2 className="mt-10 text-2xl font-semibold">Contact</h2>
        {emailLien ? (
          <p className="mt-3 leading-8 text-brand-green/80">
            Pour exercer vos droits, écrivez à{' '}
            <a className="font-semibold underline" href={`mailto:${emailLien}`}>
              {emailLien}
            </a>
            .
          </p>
        ) : (
          <p className="mt-3 leading-8 text-brand-green/80">
            Pour exercer vos droits, utilisez les coordonnées de contact du site.
          </p>
        )}
        <p className="mt-6 text-sm leading-6">
          <Link className="font-semibold underline" href="/contact">
            Retour au formulaire de contact
          </Link>
        </p>
      </article>
    </section>
  )
}

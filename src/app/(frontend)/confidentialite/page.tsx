import type { Metadata } from 'next'
import Link from 'next/link'

import { emailValide } from '@/lib/contact-fields'
import { getSiteContent } from '@/lib/site'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Mentions légales et confidentialité',
  description: 'Informations sur les données envoyées à Nomad Padel Camp.',
}

export default async function ConfidentialitePage() {
  const { coordonnees } = await getSiteContent()
  const email = emailValide(coordonnees.emailPublic) ? coordonnees.emailPublic : null

  return (
    <section className="px-6 py-16 sm:py-24">
      <article className="mx-auto max-w-3xl space-y-8 text-brand-green">
        <h1 className="text-4xl font-semibold sm:text-5xl">Mentions légales et confidentialité</h1>
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold">Éditeur du site</h2>
          <p>Nomad Padel Camp{email ? <> · <a className="underline" href={'mailto:' + email}>{email}</a></> : null}</p>
        </div>
        <div className="space-y-3 leading-7">
          <h2 className="text-2xl font-semibold">Utilisation de vos données</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>Nous utilisons le nom, l’e-mail et les informations de la demande pour y répondre ou organiser le stage demandé.</li>
            <li>Si vous suivez une destination, votre e-mail sert à vous prévenir quand ses dates seront annoncées.</li>
            <li>Les actualités sont envoyées si vous cochez la case d’inscription. Ce choix est facultatif.</li>
          </ul>
          <p>Ces informations sont accessibles à l’équipe Nomad et à l’hébergeur pour l’exploitation du site.</p>
          <p>Les demandes sont conservées pour leur suivi. Les inscriptions aux actualités sont conservées jusqu’à votre désinscription.</p>
        </div>
        <div className="space-y-3 leading-7">
          <h2 className="text-2xl font-semibold">Vos droits</h2>
          <p>
            Vous pouvez demander l’accès, la rectification ou l’effacement de vos données,
            ainsi que la limitation de leur traitement ou vous y opposer lorsque cela s’applique.
            {email ? <> Écrivez à <a className="underline" href={'mailto:' + email}>{email}</a>.</>
              : <> Écrivez-nous via le <Link className="underline" href="/contact">formulaire de contact</Link>.</>}
            {' '}Vous pouvez adresser une réclamation à la CNIL.
          </p>
          <Link className="font-semibold underline" href="/desinscription">Me désinscrire des actualités</Link>
        </div>
      </article>
    </section>
  )
}

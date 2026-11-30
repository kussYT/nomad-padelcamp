import type { Metadata } from 'next'
import Link from 'next/link'

import { emailValide } from '@/lib/contact-fields'
import { LIMITE_ACTUALITES_ANNEES } from '@/lib/newsletter-regles'
import { getSiteContent } from '@/lib/site'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Mentions légales et confidentialité',
  description: 'Mentions légales et traitement des données sur le site Nomad Padel Camp.',
}

function mois(value: string | undefined) {
  if (!value || !/^\d{1,3}$/.test(value)) return null
  return Number(value) || null
}

export default async function ConfidentialitePage() {
  const { coordonnees } = await getSiteContent()
  const candidat = process.env.NOMAD_PRIVACY_EMAIL?.trim() || coordonnees.emailPublic
  const email = emailValide(candidat) ? candidat : null
  const editeur = process.env.NOMAD_LEGAL_EDITOR?.trim() || 'Nomad Padel Camp'
  const hebergeur = process.env.NOMAD_LEGAL_HOST?.trim()
  const conservationContact = mois(process.env.NOMAD_PRIVACY_CONTACT_MONTHS)
  const conservationAlerte = mois(process.env.NOMAD_PRIVACY_ALERT_MONTHS)

  return (
    <section className="nomad-action-page nomad-legal">
      <h1>Mentions légales et confidentialité</h1>
      <nav aria-label="Sommaire de la page" className="nomad-legal-nav">
        <a href="#editeur">Éditeur et hébergement</a>
        <a href="#donnees">Données personnelles</a>
        <a href="#vos-droits">Vos droits</a>
      </nav>
      <section id="editeur">
        <h2>Éditeur et hébergement</h2>
        <p>Éditeur et responsable du traitement : <strong>{editeur}</strong>.</p>
        {process.env.NOMAD_LEGAL_ADDRESS ? <p>Adresse : {process.env.NOMAD_LEGAL_ADDRESS}</p> : null}
        {process.env.NOMAD_LEGAL_REGISTRATION ? <p>Immatriculation : {process.env.NOMAD_LEGAL_REGISTRATION}</p> : null}
        {process.env.NOMAD_LEGAL_PUBLICATION_DIRECTOR ? <p>Direction de la publication : {process.env.NOMAD_LEGAL_PUBLICATION_DIRECTOR}</p> : null}
        {hebergeur ? (
          <p>Hébergeur : {hebergeur}
            {process.env.NOMAD_LEGAL_HOST_ADDRESS ? <> · {process.env.NOMAD_LEGAL_HOST_ADDRESS}</> : null}
            {process.env.NOMAD_LEGAL_HOST_CONTACT ? <> · {process.env.NOMAD_LEGAL_HOST_CONTACT}</> : null}
          </p>
        ) : null}
      </section>
      <section id="donnees">
        <h2>Quelles données utilisons-nous ?</h2>
        <dl className="nomad-legal-purposes">
          <div>
            <dt>Messages et demandes de stage</dt>
            <dd>Votre nom, votre e-mail et les informations que vous communiquez sont nécessaires pour traiter votre demande. Nous utilisons ces données sur la base de notre intérêt légitime à répondre à vos messages ou, pour préparer un séjour à votre demande, dans le cadre de démarches précontractuelles.
              {conservationContact ? <> Les demandes sans suite sont conservées {conservationContact} mois à compter du dernier échange.</> : null}
            </dd>
          </div>
          <div>
            <dt>Alertes destination</dt>
            <dd>Votre nom, votre e-mail et la destination choisie sont utilisés avec votre accord pour vous prévenir de l’annonce des dates de cette destination. Vous pouvez retirer votre accord en nous contactant.
              {conservationAlerte ? <> Les demandes sont conservées jusqu’au traitement de l’alerte ou pendant {conservationAlerte} mois au plus après votre demande, sauf retrait anticipé.</> : null}
            </dd>
          </div>
          <div id="newsletter">
            <dt>Newsletter</dt>
            <dd>Votre adresse e-mail et la preuve de votre accord servent à gérer l’abonnement. Les envois reposent sur votre consentement et cessent après son retrait ou au plus tard {LIMITE_ACTUALITES_ANNEES} ans après sa confirmation. Le lien de désinscription figure dans les e-mails d’actualités.</dd>
          </div>
        </dl>
        <p>Les demandes sont accessibles aux personnes habilitées chez Nomad. Les prestataires d’hébergement et de messagerie les traitent pour fournir leurs services.</p>
        <p>Une empreinte temporaire de votre adresse IP sert à limiter les abus des formulaires dans notre intérêt légitime à protéger le site.</p>
        {coordonnees.whatsapp ? <p>Si vous choisissez de nous écrire sur WhatsApp, vous quittez le site et la conversation relève aussi des conditions et de la politique de confidentialité de WhatsApp.</p> : null}
      </section>
      <section>
        <h2>Cookies et traceurs</h2>
        <p>Les pages publiques du site n’utilisent pas de traceur publicitaire ni de mesure d’audience. La connexion au back-office utilise un cookie de session.</p>
      </section>
      <section id="vos-droits">
        <h2>Vos droits</h2>
        <p>Vous pouvez demander l’accès, la rectification ou l’effacement de vos données ainsi que la limitation du traitement. Selon le traitement, vous pouvez exercer votre droit d’opposition ou à la portabilité et retirer votre consentement à tout moment.</p>
        <p>{email ? <>Écrivez à <a href={'mailto:' + email}>{email}</a>.</> : <>Écrivez-nous via le <Link href="/contact">formulaire de contact</Link>.</>}
          {' '}Vous pouvez aussi <a href="https://www.cnil.fr/fr/adresser-une-plainte">adresser une réclamation à la CNIL</a>.
        </p>
        <p><Link href="/desinscription">Me désinscrire de la newsletter</Link></p>
      </section>
    </section>
  )
}

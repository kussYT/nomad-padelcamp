import Image from 'next/image'
import Link from 'next/link'

const raccourcis = [
  {
    titre: 'Le site',
    liens: [
      { nom: 'Pages du site', aide: 'Titres, textes et photos des quatre pages.', href: '/admin/globals/site' },
      { nom: 'Coordonnées', aide: 'E-mail, WhatsApp, Instagram, Facebook et téléphone public.', href: '/admin/globals/coordonnees' },
      { nom: 'Équipe', aide: 'Portraits, rôles et biographies.', href: '/admin/collections/equipe' },
      { nom: 'Médias', aide: 'Bibliothèque de photos.', href: '/admin/collections/media' },
    ],
  },
  {
    titre: 'Les séjours',
    liens: [
      { nom: 'Stages', aide: 'Dates, tarifs et programmes de séjour.', href: '/admin/collections/stages' },
      { nom: 'Destinations', aide: 'Nom, région et photo de chaque carte.', href: '/admin/collections/destinations' },
    ],
  },
  {
    titre: 'Les contacts',
    liens: [
      { nom: 'Messages', aide: 'Demandes envoyées depuis le formulaire.', href: '/admin/collections/messages' },
      { nom: 'Inscriptions aux actualités', aide: 'Liste des abonnés et des désinscriptions.', href: '/admin/collections/inscriptions' },
    ],
  },
]

export function NomadLogo() {
  return (
    <Image
      className="nomad-admin-logo"
      src="/nomad/logo.webp"
      width={1126}
      height={420}
      sizes="240px"
      alt="Nomad Padel Camp"
    />
  )
}

export function NomadIcon() {
  return (
    <span className="nomad-admin-icon">
      <NomadLogo />
    </span>
  )
}

export function NomadDashboard() {
  return (
    <main className="nomad-admin">
      <section className="nomad-admin-hero" aria-labelledby="nomad-admin-title">
        <div className="nomad-admin-intro">
          <h1 id="nomad-admin-title">Gérer le site Nomad</h1>
          <p>Modifiez vos pages, préparez vos départs et retrouvez les demandes reçues.</p>
          <Link href="/" target="_blank" rel="noopener" className="nomad-admin-action">
            Voir le site <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      <p className="nomad-admin-tip">
        <strong>Brouillon ou publication&nbsp;?</strong>{' '}
        Enregistrez un brouillon pour reprendre plus tard. Cliquez sur Publier pour afficher vos changements sur le site.
      </p>

      <div className="nomad-admin-sections">
        {raccourcis.map(({ titre, liens }) => (
          <section className="nomad-admin-section" key={titre}>
            <h2>{titre}</h2>
            <ul>
              {liens.map(({ nom, aide, href }) => (
                <li key={href}>
                  <Link href={href}>
                    <span>
                      <strong>{nom}</strong>
                      <small>{aide}</small>
                    </span>
                    <span aria-hidden="true" className="nomad-admin-arrow">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <section className="nomad-admin-section" aria-labelledby="nomad-admin-newsletter">
        <h2 id="nomad-admin-newsletter">Préparer une newsletter</h2>
        <p>Utilisez un export récent des abonnements actifs et conservez un lien de désinscription dans chaque envoi.</p>
        <Link className="nomad-admin-action" href="/api/inscriptions-export?campagne=1" prefetch={false} download>
          Télécharger les abonnements actifs
        </Link>
      </section>
    </main>
  )
}

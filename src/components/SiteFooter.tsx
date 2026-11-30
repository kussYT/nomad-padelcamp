import Image from 'next/image'
import Link from 'next/link'

import { getSiteContent } from '@/lib/site'
import { newsletterDisponible } from '@/lib/mailing'

const navigation = [
  { href: '/', label: 'Accueil' },
  { href: '/concept', label: 'Le concept' },
  { href: '/programme', label: 'Nos stages' },
  { href: '/contact', label: 'Nous contacter' },
]

function whatsappHref(value: string): string | null {
  if (!/^\d+$/.test(value)) return null
  return `https://wa.me/${value}`
}

export async function SiteFooter() {
  const { pied, coordonnees } = await getSiteContent()
  const mention = pied.mention.trim()
  const showMention = mention && mention !== 'Site en préparation — informations à valider avec le client.'
  const email = coordonnees.emailPublic.trim()
  const whatsapp = whatsappHref(coordonnees.whatsapp.trim())
  const telephone = coordonnees.telephone.trim()
  const showPhone = coordonnees.telephonePublie && telephone.length > 0
  const hasCoords = email.length > 0 || whatsapp !== null || showPhone

  return (
    <footer className="nomad-footer">
      <div className="footer-inner">
        <div>
          <Link href="/" className="home-footer-logo" aria-label="Nomad Padel Camp, accueil">
            <Image src="/nomad/logo.webp" width={1126} height={420} sizes="180px" alt="" />
          </Link>
          {showMention ? <p className="footer-mention">{mention}</p> : null}
        </div>
        <nav aria-label="Navigation du pied de page">
          <ul>
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
            {newsletterDisponible() ? <li><Link href="/#newsletter">Newsletter</Link></li> : null}
          </ul>
        </nav>
        {hasCoords ? (
          <div className="footer-coords">
            <h2>Nous écrire</h2>
            {email ? (
              <p>
                <a href={`mailto:${email}`}>{email}</a>
              </p>
            ) : null}
            {whatsapp ? (
              <p>
                <a href={whatsapp}>Écrire sur WhatsApp</a>
              </p>
            ) : null}
            {showPhone ? (
              <p>
                <a href={`tel:${telephone}`}>{telephone}</a>
              </p>
            ) : null}
          </div>
        ) : null}
      </div>
      <div className="footer-legal">
        <Link href="/confidentialite">Mentions légales et confidentialité</Link>
        <p className="footer-credit">Réalisé par <strong>VersaTech</strong></p>
      </div>
    </footer>
  )
}

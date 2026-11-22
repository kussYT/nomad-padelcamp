import Link from 'next/link'

import { getSiteContent } from '@/lib/site'

const navigation = [
  { href: '/', label: 'Accueil' },
  { href: '/concept', label: 'Le concept' },
  { href: '/programme', label: 'Nos stages' },
  { href: '/contact', label: 'Nous contacter' },
  { href: '/confidentialite', label: 'Confidentialité' },
]

function whatsappHref(value: string): string | null {
  if (!/^\d+$/.test(value)) return null
  return `https://wa.me/${value}`
}

export async function SiteFooter() {
  const { pied, coordonnees } = await getSiteContent()
  const email = coordonnees.emailPublic.trim()
  const whatsapp = whatsappHref(coordonnees.whatsapp.trim())
  const telephone = coordonnees.telephone.trim()
  const showPhone = coordonnees.telephonePublie && telephone.length > 0
  const hasCoords = email.length > 0 || whatsapp !== null || showPhone

  return (
    <footer className="nomad-footer">
      <div className="footer-inner">
        <div>
          <p className="footer-name">Nomad Padel Camp</p>
          {pied.mention ? <p className="footer-mention">{pied.mention}</p> : null}
        </div>
        <nav aria-label="Navigation du pied de page">
          <ul>
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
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
    </footer>
  )
}

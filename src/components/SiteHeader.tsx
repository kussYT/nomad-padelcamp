import Link from 'next/link'

const navigation = [
  { href: '/', label: 'Accueil' },
  { href: '/programme', label: 'Programme' },
  { href: '/contact', label: 'Contact' },
]

export function SiteHeader() {
  return (
    <header className="border-b border-brand-green/10 bg-white px-6">
      <div className="mx-auto flex min-h-20 max-w-6xl items-center justify-between gap-6">
        <Link className="font-semibold tracking-wide text-brand-green" href="/">
          NOMAD <span className="font-normal">PADEL CAMP</span>
        </Link>
        <nav aria-label="Navigation principale">
          <ul className="flex items-center gap-5 text-sm font-semibold text-brand-green sm:gap-8">
            {navigation.map((item) => (
              <li key={item.href}><Link href={item.href}>{item.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

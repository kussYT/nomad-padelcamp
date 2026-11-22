import Link from 'next/link'
import Image from 'next/image'

const navigation = [
  { href: '/', label: 'Accueil' },
  { href: '/concept', label: 'Le concept' },
  { href: '/programme', label: 'Nos stages' },
  { href: '/contact', label: 'Nous contacter' },
]

export function SiteHeader() {
  return (
    <header className="nomad-header px-6">
      <div className="mx-auto flex min-h-20 max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3">
        <Link className="font-semibold tracking-wide text-brand-green" href="/">
          <Image src="/nomad/logo.webp" alt="Nomad Padel Camp" width={175} height={75} className="h-14 w-auto object-contain" />
        </Link>
        <nav aria-label="Navigation principale">
          <ul className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-semibold text-brand-green sm:gap-8">
            {navigation.map((item) => (
              <li key={item.href}><Link href={item.href}>{item.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

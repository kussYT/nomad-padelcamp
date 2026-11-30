'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

const navigation = [
  { href: '/', label: 'Accueil' },
  { href: '/concept', label: 'Le concept' },
  { href: '/programme', label: 'Nos stages' },
  { href: '/contact', label: 'Nous contacter' },
]

export function SiteHeader() {
  const pathname = usePathname()
  const [openPath, setOpenPath] = useState<string | null>(null)
  const open = openPath !== null && openPath === pathname
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return

    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpenPath(null)
      toggleRef.current?.focus()
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="nomad-header">
      <div className="nomad-header-bar">
        <Link className="logo-link" href="/">
          <Image
            src="/nomad/logo.webp"
            alt="Nomad Padel Camp"
            width={1126}
            height={420}
            className="nomad-logo"
            sizes="(max-width: 760px) 155px, 180px"
            loading="eager"
          />
        </Link>
        <button
          ref={toggleRef}
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="navigation-principale"
          onClick={() => setOpenPath(open ? null : pathname)}
        >
          <span className="sr-only">{open ? 'Fermer le menu' : 'Ouvrir le menu'}</span>
          <span className="nav-toggle-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>
        <nav
          id="navigation-principale"
          className={open ? 'site-nav is-open' : 'site-nav'}
          aria-label="Navigation principale"
        >
          <ul>
            {navigation.map((item) => {
              const current = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={current ? 'page' : undefined}
                    onClick={() => setOpenPath(null)}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </header>
  )
}

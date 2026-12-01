const plateformes = { Instagram: 'instagram.com', Facebook: 'facebook.com' } as const

export function lienReseau(valeur: string, reseau: keyof typeof plateformes): string | null {
  try {
    const url = new URL(valeur.trim())
    const domaine = plateformes[reseau]
    if (url.protocol !== 'https:' || url.username || url.password || url.port
      || (url.hostname !== domaine && url.hostname !== 'www.' + domaine)
      || url.pathname === '/') return null
    return url.href
  } catch {
    return null
  }
}

export function lienWhatsApp(numero: string): string | null {
  const propre = numero.replace(/[\s().-]/g, '').replace(/^\+/, '')
  const international = /^0[1-9]\d{8}$/.test(propre) ? '33' + propre.slice(1) : propre.replace(/^00/, '')
  return /^[1-9]\d{5,14}$/.test(international) ? 'https://wa.me/' + international : null
}

export function liensReseaux({ instagram, facebook }: { instagram: string; facebook: string }) {
  return ([
    { nom: 'Instagram', href: lienReseau(instagram, 'Instagram') },
    { nom: 'Facebook', href: lienReseau(facebook, 'Facebook') },
  ] as const).flatMap(({ nom, href }) => href ? [{ nom, href }] : [])
}

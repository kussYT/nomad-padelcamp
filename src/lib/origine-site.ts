export function origineSite(): URL | undefined {
  const valeur = process.env.NEXT_PUBLIC_SITE_URL?.trim()
  if (!valeur) return
  try {
    const url = new URL(valeur)
    if (url.protocol === 'https:' || ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname) && url.protocol === 'http:') {
      if (!url.username && !url.password) return new URL(url.origin)
    }
  } catch {
    return
  }
}

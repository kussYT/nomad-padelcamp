export function lienApercu(page = '/') {
  return '/api/apercu?vers=' + encodeURIComponent(page)
}

export function cheminApercu(value: string | null): string {
  if (value && (/^\/(?:concept|contact|programme)?$/.test(value) || /^\/programme\/[a-z0-9-]+$/.test(value))) return value
  return '/'
}

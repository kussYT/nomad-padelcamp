export const LIMITE_ACTUALITES_ANNEES = 3

export function debutConsentementsActifs(): string {
  const date = new Date()
  date.setUTCFullYear(date.getUTCFullYear() - LIMITE_ACTUALITES_ANNEES)
  return date.toISOString()
}

import type { Endpoint } from 'payload'

function celluleCsv(valeur: string): string {
  const neutre = /^[=+\-@\t\r]/.test(valeur) ? `'${valeur}` : valeur
  if (/[",\n\r]/.test(neutre)) {
    return `"${neutre.replaceAll('"', '""')}"`
  }
  return neutre
}

function ligneCsv(cellules: string[]): string {
  return cellules.map((cellule) => celluleCsv(cellule)).join(',')
}

/**
 * GET /api/inscriptions-export
 * Réservé à un utilisateur Payload. 401 sans session.
 * N’expose pas la collection messages.
 */
export const exportInscriptions: Endpoint = {
  path: '/inscriptions-export',
  method: 'get',
  handler: async (req) => {
    if (!req.user || req.user.collection !== 'users') {
      return Response.json({ message: 'Authentification requise.' }, { status: 401 })
    }

    try {
      const resultat = await req.payload.find({
        collection: 'inscriptions',
        depth: 0,
        limit: 0,
        overrideAccess: false,
        pagination: false,
        req,
        sort: 'email',
      })

      const entete = ligneCsv([
        'email',
        'statut',
        'dateConsentement',
        'source',
        'dateDesinscription',
      ])
      const lignes = resultat.docs.map((inscription) =>
        ligneCsv([
          inscription.email ?? '',
          inscription.statut ?? '',
          inscription.dateConsentement ?? '',
          inscription.source ?? '',
          inscription.dateDesinscription ?? '',
        ]),
      )
      const csv = `\uFEFF${[entete, ...lignes].join('\r\n')}\r\n`

      return new Response(csv, {
        status: 200,
        headers: {
          'Content-Disposition': 'attachment; filename="inscriptions.csv"',
          'Content-Type': 'text/csv; charset=utf-8',
        },
      })
    } catch {
      return Response.json({ message: 'Export impossible.' }, { status: 500 })
    }
  },
}

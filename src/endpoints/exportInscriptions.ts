import type { Endpoint } from 'payload'

import { debutConsentementsActifs } from '@/lib/newsletter-regles'
import { jetonRetrait } from '@/lib/newsletter-tokens'
import { origineSite } from '@/lib/origine-site'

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

    const campagne = req.query?.campagne === '1'
    const origine = campagne ? origineSite() : undefined
    if (campagne && !origine) {
      return Response.json({ message: 'Adresse publique du site non configurée.' }, { status: 503 })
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
        where: campagne ? {
          statut: { equals: 'inscrit' },
          dateConsentement: { greater_than: debutConsentementsActifs() },
        } : undefined,
      })

      const entete = ligneCsv(campagne ? ['email', 'lienDesinscription'] : [
        'email',
        'statut',
        'dateConsentement',
        'source',
        'dateDesinscription',
      ])
      const lignes = resultat.docs.map((inscription) => {
        if (origine) {
          const lien = new URL('/desinscription', origine)
          lien.searchParams.set('token', jetonRetrait(inscription.email))
          return ligneCsv([inscription.email, lien.toString()])
        }
        return ligneCsv([
          inscription.email ?? '',
          inscription.statut ?? '',
          inscription.dateConsentement ?? '',
          inscription.source ?? '',
          inscription.dateDesinscription ?? '',
        ])
      })
      const csv = `\uFEFF${[entete, ...lignes].join('\r\n')}\r\n`

      return new Response(csv, {
        status: 200,
        headers: {
          'Content-Disposition': `attachment; filename="${campagne ? 'abonnements-actifs' : 'inscriptions'}.csv"`,
          'Content-Type': 'text/csv; charset=utf-8',
          'Cache-Control': 'private, no-store',
        },
      })
    } catch {
      return Response.json({ message: 'Export impossible.' }, { status: 500 })
    }
  },
}

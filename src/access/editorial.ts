import type { Access } from 'payload'

/** Opération réservée à un utilisateur Payload connecté. */
export const authentifie: Access = ({ req: { user } }) => Boolean(user)

/**
 * Lecture anonyme limitée au publié.
 * Un utilisateur connecté lit aussi les brouillons (`draft=true` et les versions).
 *
 * Payload 3 applique ce `where` à la table principale et, quand `draft=true`,
 * le préfixe en `version._status`. Un brouillon ne satisfait pas `published`,
 * donc GET /api/... et GET /api/globals/... ne le renvoient pas à un anonyme.
 */
export const publieOuAuthentifie: Access = ({ req: { user } }) => {
  if (user) return true

  return {
    _status: {
      equals: 'published',
    },
  }
}

export const versionsCollectionEditoriale = {
  drafts: {
    autosave: false,
    schedulePublish: false,
  },
  maxPerDoc: 25,
} as const

export const versionsGlobalEditoriale = {
  drafts: {
    autosave: false,
    schedulePublish: false,
  },
  max: 25,
} as const

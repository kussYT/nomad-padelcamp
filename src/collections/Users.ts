import type { CollectionConfig } from 'payload'

import { authentifie } from '../access/editorial'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: {
    singular: 'Utilisateur',
    plural: 'Utilisateurs',
  },
  admin: {
    useAsTitle: 'email',
    group: 'Administration',
  },
  auth: true,
  access: {
    create: authentifie,
    delete: authentifie,
    read: authentifie,
    update: authentifie,
  },
  fields: [],
}

import type { CollectionConfig } from 'payload'

import { authentifie } from '../access/editorial'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: {
    singular: 'Média',
    plural: 'Médias',
  },
  admin: {
    group: 'Contenu',
  },
  access: {
    create: authentifie,
    delete: authentifie,
    read: () => true,
    update: authentifie,
  },
  fields: [
    {
      name: 'alt',
      label: 'Texte alternatif',
      type: 'text',
      required: true,
    },
  ],
  upload: true,
}

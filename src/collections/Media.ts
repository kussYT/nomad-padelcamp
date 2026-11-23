import type { CollectionConfig } from 'payload'

import { authentifie } from '../access/editorial'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: {
    singular: 'Média',
    plural: 'Médias',
  },
  admin: {
    group: 'Le site',
    hideAPIURL: true,
    description: 'Photos à réutiliser sur les pages, les fiches de stage et les profils de l’équipe.',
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
      label: 'Description de la photo',
      admin: { description: 'Décrivez brièvement ce qu’on voit. Cette description peut être lue à voix haute par les lecteurs d’écran.' },
      type: 'text',
      required: true,
    },
  ],
  upload: true,
}

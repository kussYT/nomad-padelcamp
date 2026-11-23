import type { CollectionConfig } from 'payload'

import { authentifie, publieOuAuthentifie, versionsCollectionEditoriale } from '../access/editorial'

export const Destinations: CollectionConfig = {
  slug: 'destinations',
  labels: {
    singular: 'Destination',
    plural: 'Destinations',
  },
  admin: {
    useAsTitle: 'nom',
    defaultColumns: ['nom', 'pays', 'ordre', '_status'],
    group: 'Contenu',
  },
  defaultSort: 'ordre',
  access: {
    create: authentifie,
    delete: authentifie,
    read: publieOuAuthentifie,
    readVersions: authentifie,
    update: authentifie,
  },
  versions: versionsCollectionEditoriale,
  fields: [
    {
      name: 'nom',
      label: 'Nom',
      type: 'text',
      required: true,
    },
    {
      name: 'pays',
      label: 'Pays',
      type: 'text',
      required: true,
    },
    {
      name: 'accroche',
      label: 'Accroche',
      type: 'textarea',
      required: true,
    },
    {
      name: 'image',
      label: 'Image',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'ordre',
      label: 'Ordre',
      type: 'number',
      defaultValue: 0,
      index: true,
      admin: {
        description: 'Les plus petits nombres s’affichent en premier.',
      },
    },
  ],
}

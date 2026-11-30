import type { CollectionConfig } from 'payload'

import { authentifie } from '../access/editorial'

export const Inscriptions: CollectionConfig = {
  slug: 'inscriptions',
  labels: {
    singular: 'Inscription',
    plural: 'Inscriptions aux actualités',
  },
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['email', 'statut', 'dateConsentement', 'source'],
    group: 'Les contacts',
    hideAPIURL: true,
    description: 'Abonnements aux actualités. Pour préparer un envoi, utilisez le fichier des abonnements actifs sur le tableau de bord.',
  },
  defaultSort: 'email',
  access: {
    create: authentifie,
    delete: authentifie,
    read: authentifie,
    update: authentifie,
  },
  fields: [
    {
      name: 'email',
      label: 'E-mail',
      type: 'email',
      required: true,
      unique: true,
      index: true,
    },
    {
      name: 'statut',
      label: 'Statut',
      type: 'select',
      required: true,
      defaultValue: 'inscrit',
      options: [
        { label: 'Inscrit', value: 'inscrit' },
        { label: 'Désinscrit', value: 'desinscrit' },
      ],
    },
    {
      name: 'dateConsentement',
      label: 'Date de consentement',
      type: 'date',
      required: true,
      admin: {
        date: {
          pickerAppearance: 'dayOnly',
        },
      },
    },
    {
      name: 'source',
      label: 'Source',
      type: 'text',
    },
    {
      name: 'dateDesinscription',
      label: 'Date de désinscription',
      type: 'date',
      admin: {
        date: {
          pickerAppearance: 'dayOnly',
        },
      },
    },
  ],
}

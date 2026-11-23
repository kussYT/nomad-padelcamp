import type { CollectionConfig } from 'payload'

import { authentifie, publieOuAuthentifie } from '../access/editorial'

export const Stages: CollectionConfig = {
  slug: 'stages',
  labels: {
    singular: 'Stage',
    plural: 'Stages',
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'destination', 'startDate', '_status'],
    group: 'Contenu',
  },
  access: {
    create: authentifie,
    delete: authentifie,
    read: publieOuAuthentifie,
    readVersions: authentifie,
    update: authentifie,
  },
  versions: {
    drafts: {
      autosave: false,
      schedulePublish: true,
    },
    maxPerDoc: 25,
  },
  fields: [
    { name: 'title', label: 'Titre', type: 'text', required: true },
    {
      name: 'slug',
      label: 'Identifiant URL',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: { description: 'Exemple : marrakech-printemps. À valider avant publication.' },
    },
    {
      type: 'row',
      fields: [
        { name: 'destination', label: 'Destination', type: 'text', required: true },
        { name: 'country', label: 'Pays', type: 'text', required: true },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'startDate',
          label: 'Date de début',
          type: 'date',
          required: true,
          admin: { date: { pickerAppearance: 'dayOnly' } },
        },
        {
          name: 'endDate',
          label: 'Date de fin',
          type: 'date',
          required: true,
          admin: { date: { pickerAppearance: 'dayOnly' } },
        },
      ],
    },
    {
      name: 'summary',
      label: 'Résumé',
      type: 'textarea',
      required: true,
      maxLength: 280,
    },
    {
      name: 'description',
      label: 'Présentation détaillée',
      type: 'textarea',
      required: true,
    },
    {
      name: 'program',
      label: 'Programme',
      type: 'array',
      fields: [
        { name: 'label', label: 'Jour ou étape', type: 'text', required: true },
        { name: 'title', label: 'Titre', type: 'text', required: true },
        { name: 'details', label: 'Détails', type: 'textarea' },
      ],
    },
    {
      name: 'included',
      label: 'Prestations incluses',
      type: 'array',
      fields: [{ name: 'item', label: 'Prestation', type: 'text', required: true }],
    },
    {
      name: 'notIncluded',
      label: 'Prestations non incluses',
      type: 'array',
      fields: [{ name: 'item', label: 'Prestation', type: 'text', required: true }],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'price',
          label: 'Prix indicatif',
          type: 'number',
          min: 0,
          admin: { description: 'Laisser vide tant que le tarif n’est pas validé.' },
        },
        {
          name: 'currency',
          label: 'Devise',
          type: 'select',
          defaultValue: 'EUR',
          options: [{ label: 'Euro', value: 'EUR' }],
        },
      ],
    },
    { name: 'priceNote', label: 'Précision tarifaire', type: 'text' },
    {
      name: 'heroImage',
      label: 'Image principale',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'gallery',
      label: 'Galerie',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
    },
    {
      name: 'featured',
      label: 'Mettre en avant sur l’accueil',
      type: 'checkbox',
      defaultValue: false,
    },
  ],
}

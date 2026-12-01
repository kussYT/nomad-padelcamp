import { ValidationError, type CollectionConfig } from 'payload'

import { authentifie, publieOuAuthentifie } from '../access/editorial'
import { cheminApercu, lienApercu } from '../lib/liens-apercu'

export const Stages: CollectionConfig = {
  slug: 'stages',
  labels: {
    singular: 'Stage',
    plural: 'Stages',
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'destination', 'startDate', '_status'],
    group: 'Les séjours',
    hideAPIURL: true,
    preview: ({ slug }) => lienApercu(typeof slug === 'string' && slug ? cheminApercu('/programme/' + slug) : '/programme'),
    description: 'Préparez les dates, le programme et les photos de chaque séjour. Publiez quand la fiche peut être visible sur le site.',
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
  hooks: {
    beforeValidate: [({ data, originalDoc }) => {
      if (!data) return data
      const capacity = Object.hasOwn(data, 'capacity') ? data.capacity : originalDoc?.capacity
      const confirmed = Object.hasOwn(data, 'confirmedPlaces') ? data.confirmedPlaces : originalDoc?.confirmedPlaces
      if (typeof confirmed === 'number' && confirmed > 0 &&
          (typeof capacity !== 'number' || confirmed > capacity)) {
        throw new ValidationError({
          collection: 'stages',
          errors: [{ path: 'confirmedPlaces', message: 'Indiquez une capacité suffisante pour les places confirmées.' }],
        })
      }
      return data
    }],
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Informations',
          fields: [
            { name: 'title', label: 'Titre', type: 'text', required: true },
            {
              name: 'slug',
              label: 'Adresse de la fiche',
              type: 'text',
              required: true,
              unique: true,
              index: true,
              admin: { description: 'Utilisez des minuscules, sans accents ni espaces, séparées par des tirets. Exemple : marrakech-septembre-2027.' },
            },
            {
              type: 'row',
              fields: [
                { name: 'destination', label: 'Destination', type: 'text', required: true },
                { name: 'country', label: 'Pays', type: 'text', required: true, admin: { description: 'Reprenez le pays de la carte Destination pour que le lien se crée automatiquement.' } },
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
          ],
        },
        {
          label: 'Programme et prestations',
          fields: [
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
          ],
        },
        {
          label: 'Places',
          fields: [
            {
              name: 'capacity', label: 'Nombre total de places', type: 'number', min: 1,
              validate: (value: number | null | undefined) => value == null || (Number.isSafeInteger(value) && value > 0) || 'Indiquez un nombre entier de places supérieur à zéro.',
              admin: { description: 'Laissez vide pour masquer le décompte de ce stage.' },
            },
            {
              name: 'confirmedPlaces', label: 'Places confirmées', type: 'number', min: 0,
              validate: (value: number | null | undefined) => value == null || (Number.isSafeInteger(value) && value >= 0) || 'Indiquez un nombre entier positif ou nul.',
              admin: { description: 'Comptez ici uniquement les places que vous avez confirmées aux participants.' },
            },
          ],
        },
        {
          label: 'Tarif',
          fields: [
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
          ],
        },
        {
          label: 'Photos',
          fields: [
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
              admin: { hidden: true },
            },
          ],
        },
      ],
    },
  ],
}

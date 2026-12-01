import type { CollectionConfig } from 'payload'

import { authentifie, publieOuAuthentifie, versionsCollectionEditoriale } from '../access/editorial'
import { lienApercu } from '../lib/liens-apercu'

export const Equipe: CollectionConfig = {
  slug: 'equipe',
  labels: {
    singular: 'Membre',
    plural: 'Équipe',
  },
  admin: {
    useAsTitle: 'nom',
    defaultColumns: ['nom', 'role', 'ordre', '_status'],
    group: 'Le site',
    hideAPIURL: true,
    preview: () => lienApercu('/concept'),
    description: 'Les profils publiés s’affichent sur la page Le concept, dans l’ordre choisi.',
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
      name: 'role',
      label: 'Rôle',
      type: 'text',
      required: true,
    },
    {
      name: 'biographie',
      label: 'Biographie',
      type: 'textarea',
    },
    {
      name: 'photo',
      label: 'Photo',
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

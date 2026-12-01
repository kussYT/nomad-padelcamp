import type { CollectionConfig } from 'payload'

import { authentifie, publieOuAuthentifie, versionsCollectionEditoriale } from '../access/editorial'
import { lienApercu } from '../lib/liens-apercu'

export const Destinations: CollectionConfig = {
  slug: 'destinations',
  labels: {
    singular: 'Destination',
    plural: 'Destinations',
  },
  admin: {
    useAsTitle: 'nom',
    defaultColumns: ['nom', 'pays', 'ordre', '_status'],
    group: 'Les séjours',
    hideAPIURL: true,
    preview: () => lienApercu('/programme'),
    description: 'Cartes affichées sur l’accueil et sur Nos stages. Un stage publié dans le même pays crée automatiquement un lien depuis la carte.',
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
      label: 'Texte avant l’annonce des dates',
      admin: { description: 'Par exemple « À venir ». Le lien vers les stages le remplace dès qu’un départ est publié dans ce pays.' },
      type: 'textarea',
      required: true,
    },
    {
      name: 'region',
      label: 'Région affichée',
      type: 'text',
      admin: { description: 'Par exemple « Costa del Sol ». Ce texte s’affiche sous le nom de la destination.' },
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

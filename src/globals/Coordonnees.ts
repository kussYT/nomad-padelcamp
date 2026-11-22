import type { GlobalConfig } from 'payload'

import { authentifie, publieOuAuthentifie, versionsGlobalEditoriale } from '../access/editorial'

export const Coordonnees: GlobalConfig = {
  slug: 'coordonnees',
  label: 'Coordonnées',
  admin: {
    group: 'Site',
    description: 'Aucun numéro n’est prérempli. La vitrine lit la version publiée.',
  },
  access: {
    read: publieOuAuthentifie,
    readVersions: authentifie,
    update: authentifie,
  },
  versions: versionsGlobalEditoriale,
  fields: [
    {
      name: 'emailPublic',
      label: 'E-mail public',
      type: 'email',
    },
    {
      name: 'whatsapp',
      label: 'WhatsApp',
      type: 'text',
      admin: {
        description: 'Format international, chiffres seuls.',
      },
    },
    {
      name: 'telephone',
      label: 'Téléphone',
      type: 'text',
    },
    {
      name: 'telephonePublie',
      label: 'Afficher le téléphone',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        description: 'Laisser décoché tant que le numéro ne doit pas apparaître sur le site.',
      },
    },
  ],
}

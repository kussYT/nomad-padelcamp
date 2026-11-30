import type { GlobalConfig } from 'payload'

import { authentifie, publieOuAuthentifie, versionsGlobalEditoriale } from '../access/editorial'

export const Coordonnees: GlobalConfig = {
  slug: 'coordonnees',
  label: 'Coordonnées',
  admin: {
    group: 'Le site',
    hideAPIURL: true,
    description: 'Ces coordonnées s’affichent sur la page Contact et dans le pied de page après publication.',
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
        description: 'Indicatif du pays suivi du numéro, sans +, espaces ni 0 initial pour un numéro français.',
      },
    },
    {
      name: 'telephone',
      label: 'Téléphone',
      type: 'text',
      access: {
        read: ({ req, siblingData }) => Boolean(req.user) || siblingData?.telephonePublie === true,
      },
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

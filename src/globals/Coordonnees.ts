import type { GlobalConfig } from 'payload'

import { authentifie, publieOuAuthentifie, versionsGlobalEditoriale } from '../access/editorial'
import { lienApercu } from '../lib/liens-apercu'
import { lienReseau, lienWhatsApp } from '../lib/liens-sociaux'

export const Coordonnees: GlobalConfig = {
  slug: 'coordonnees',
  label: 'Coordonnées',
  admin: {
    group: 'Le site',
    hideAPIURL: true,
    preview: () => lienApercu('/contact'),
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
      validate: (value?: string | null) => !value?.trim() || Boolean(lienWhatsApp(value)) || 'Indiquez un numéro de téléphone valide.',
      admin: {
        description: 'Saisissez le numéro Nomad au format français ou international. Il ouvre une conversation WhatsApp.',
      },
    },
    {
      name: 'instagram',
      label: 'Profil Instagram',
      type: 'text',
      validate: (value?: string | null) => !value?.trim() || Boolean(lienReseau(value, 'Instagram')) || 'Collez le lien HTTPS du profil Instagram.',
      admin: { description: 'Laissez vide pour masquer ce lien.' },
    },
    {
      name: 'facebook',
      label: 'Page Facebook',
      type: 'text',
      validate: (value?: string | null) => !value?.trim() || Boolean(lienReseau(value, 'Facebook')) || 'Collez le lien HTTPS de la page Facebook.',
      admin: { description: 'Laissez vide pour masquer ce lien.' },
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

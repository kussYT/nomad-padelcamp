import type { CollectionConfig } from 'payload'

import { authentifie } from '../access/editorial'

export const Messages: CollectionConfig = {
  slug: 'messages',
  labels: {
    singular: 'Message',
    plural: 'Messages',
  },
  admin: {
    useAsTitle: 'nom',
    defaultColumns: ['nom', 'email', 'motif', 'destination', 'notificationStatut', 'createdAt'],
    group: 'Les contacts',
    hideAPIURL: true,
    description: 'Demandes du site. Pour retrouver les personnes à prévenir, filtrez par motif « Alerte destination », puis par destination.',
  },
  defaultSort: '-createdAt',
  access: {
    create: authentifie,
    delete: authentifie,
    read: authentifie,
    update: authentifie,
  },
  fields: [
    {
      name: 'nom',
      label: 'Nom',
      type: 'text',
      required: true,
    },
    {
      name: 'email',
      label: 'E-mail',
      type: 'email',
      required: true,
    },
    {
      name: 'motif',
      label: 'Motif',
      type: 'select',
      required: true,
      options: [
        { label: 'Information', value: 'information' },
        { label: 'Stage', value: 'stage' },
        { label: 'Sur mesure', value: 'sur-mesure' },
        { label: 'Autre', value: 'autre' },
        { label: 'Alerte destination', value: 'destination' },
      ],
    },
    {
      name: 'destination',
      type: 'text',
      label: 'Destination à suivre',
      index: true,
      admin: { description: 'Destination choisie par la personne qui a demandé à recevoir l’alerte.' },
    },
    {
      name: 'message',
      label: 'Message',
      type: 'textarea',
      required: true,
    },
    {
      name: 'optInMailing',
      label: 'Accepte de recevoir des nouvelles',
      type: 'checkbox',
      defaultValue: false,
    },
    {
      type: 'collapsible',
      label: 'Notification interne',
      admin: {
        initCollapsed: true,
        description: 'Renseigné par l’envoi. Aucun e-mail n’est déclenché depuis cette collection.',
      },
      fields: [
        {
          name: 'notificationStatut',
          label: 'Statut de notification',
          type: 'select',
          defaultValue: 'en_attente',
          options: [
            { label: 'En attente', value: 'en_attente' },
            { label: 'Envoyé', value: 'envoye' },
            { label: 'Échec', value: 'echec' },
          ],
        },
        {
          name: 'notificationErreur',
          label: 'Erreur de notification',
          type: 'text',
        },
      ],
    },
  ],
}

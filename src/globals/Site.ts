import type { GlobalConfig } from 'payload'

import { authentifie, publieOuAuthentifie, versionsGlobalEditoriale } from '../access/editorial'
import { contenuEditorialParDefaut, piliersParDefaut } from '../lib/contenu-defaut'

const textes = contenuEditorialParDefaut

export const Site: GlobalConfig = {
  slug: 'site',
  label: 'Textes du site',
  admin: {
    group: 'Site',
    description: 'La vitrine lit uniquement la version publiée.',
  },
  access: {
    read: publieOuAuthentifie,
    readVersions: authentifie,
    update: authentifie,
  },
  versions: versionsGlobalEditoriale,
  fields: [
    {
      name: 'accueil',
      label: 'Accueil',
      type: 'group',
      fields: [
        {
          name: 'surtitre',
          label: 'Surtitre',
          type: 'text',
          defaultValue: textes.accueil.surtitre,
        },
        {
          name: 'titre',
          label: 'Titre',
          type: 'text',
          defaultValue: textes.accueil.titre,
          admin: {
            description:
              'Phrase complète. Le fragment « accent » est surligné s’il est contenu dans ce titre.',
          },
        },
        {
          name: 'accent',
          label: 'Accent',
          type: 'text',
          defaultValue: textes.accueil.accent,
        },
        {
          name: 'chapo',
          label: 'Chapô',
          type: 'textarea',
          defaultValue: textes.accueil.chapo,
        },
        {
          name: 'libelleCta',
          label: 'Libellé du bouton',
          type: 'text',
          defaultValue: textes.accueil.libelleCta,
        },
        {
          name: 'presentationTitre',
          label: 'Titre de présentation',
          type: 'text',
          defaultValue: textes.accueil.presentationTitre,
        },
        {
          name: 'presentationTexte',
          label: 'Texte de présentation',
          type: 'textarea',
          defaultValue: textes.accueil.presentationTexte,
        },
        {
          name: 'piliers',
          label: 'Piliers',
          labels: {
            singular: 'Pilier',
            plural: 'Piliers',
          },
          type: 'array',
          minRows: 0,
          maxRows: 6,
          defaultValue: piliersParDefaut.map((pilier) => ({ ...pilier })),
          fields: [
            {
              name: 'titre',
              label: 'Titre',
              type: 'text',
              required: true,
            },
            {
              name: 'texte',
              label: 'Texte',
              type: 'textarea',
              required: true,
            },
          ],
        },
      ],
    },
    {
      name: 'concept',
      label: 'Concept',
      type: 'group',
      fields: [
        {
          name: 'titre',
          label: 'Titre',
          type: 'text',
          defaultValue: textes.concept.titre,
        },
        {
          name: 'chapo',
          label: 'Chapô',
          type: 'textarea',
          defaultValue: textes.concept.chapo,
        },
        {
          name: 'sections',
          label: 'Sections',
          labels: {
            singular: 'Section',
            plural: 'Sections',
          },
          type: 'array',
          defaultValue: textes.concept.sections.map((section) => ({ ...section })),
          fields: [
            {
              name: 'titre',
              label: 'Titre',
              type: 'text',
              required: true,
            },
            {
              name: 'texte',
              label: 'Texte',
              type: 'textarea',
              required: true,
            },
          ],
        },
        {
          name: 'equipeTitre',
          label: 'Titre de l’équipe',
          type: 'text',
          defaultValue: textes.concept.equipeTitre,
        },
        {
          name: 'equipeVide',
          label: 'Texte si l’équipe est vide',
          type: 'text',
          defaultValue: textes.concept.equipeVide,
        },
      ],
    },
    {
      name: 'stages',
      label: 'Page des stages',
      type: 'group',
      admin: {
        description: 'Textes de la page des stages. Distinct de la collection Stages.',
      },
      fields: [
        {
          name: 'titre',
          label: 'Titre',
          type: 'text',
          defaultValue: textes.stages.titre,
        },
        {
          name: 'chapo',
          label: 'Chapô',
          type: 'textarea',
          defaultValue: textes.stages.chapo,
        },
        {
          name: 'noteDepart',
          label: 'Note de départ',
          type: 'text',
          defaultValue: textes.stages.noteDepart,
        },
        {
          name: 'surMesureTitre',
          label: 'Titre sur mesure',
          type: 'text',
          defaultValue: textes.stages.surMesureTitre,
        },
        {
          name: 'surMesureTexte',
          label: 'Texte sur mesure',
          type: 'textarea',
          defaultValue: textes.stages.surMesureTexte,
        },
        {
          name: 'surMesureCta',
          label: 'Bouton sur mesure',
          type: 'text',
          defaultValue: textes.stages.surMesureCta,
        },
      ],
    },
    {
      name: 'contact',
      label: 'Contact',
      type: 'group',
      fields: [
        {
          name: 'titre',
          label: 'Titre',
          type: 'text',
          defaultValue: textes.contact.titre,
        },
        {
          name: 'chapo',
          label: 'Chapô',
          type: 'textarea',
          defaultValue: textes.contact.chapo,
        },
      ],
    },
    {
      name: 'pied',
      label: 'Pied de page',
      type: 'group',
      fields: [
        {
          name: 'mention',
          label: 'Mention',
          type: 'text',
          defaultValue: textes.pied.mention,
        },
      ],
    },
  ],
}

import type { Field, GlobalConfig } from 'payload'

import { authentifie, publieOuAuthentifie, versionsGlobalEditoriale } from '../access/editorial'
import { contenuEditorialParDefaut, piliersParDefaut } from '../lib/contenu-defaut'
import { lienApercu } from '../lib/liens-apercu'

const textes = contenuEditorialParDefaut

function texte(
  name: string,
  label: string,
  defaultValue: string,
  description?: string,
): Field {
  return { name, label, type: 'text', defaultValue, admin: { description } }
}

function paragraphe(
  name: string,
  label: string,
  defaultValue: string,
  description?: string,
): Field {
  return { name, label, type: 'textarea', defaultValue, admin: { description } }
}

function photo(name: string, label: string): Field {
  return {
    name,
    label,
    type: 'upload',
    relationTo: 'media',
    admin: { description: 'Privilégiez une photo horizontale. Sans sélection, la photo d’origine est utilisée.' },
  }
}

function bloc(label: string, fields: Field[], collapsed = false): Field {
  return { label, fields, type: 'collapsible', admin: { initCollapsed: collapsed } }
}

function bouton(defaultValue: string, destination: string): Field {
  return texte('libelleCta', 'Texte du bouton', defaultValue, destination)
}

const repliSurMesure = 'Laissez vide pour reprendre la version de la page Nos stages ou le texte d’origine.'

export const Site: GlobalConfig = {
  slug: 'site',
  label: 'Pages du site',
  admin: {
    group: 'Le site',
    hideAPIURL: true,
    preview: () => lienApercu(),
    description: 'Choisissez une page ci-dessous. Enregistrez en brouillon pour reprendre plus tard, ou publiez pour mettre les changements en ligne.',
  },
  access: {
    read: publieOuAuthentifie,
    readVersions: authentifie,
    update: authentifie,
  },
  versions: versionsGlobalEditoriale,
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Accueil',
          fields: [
            {
              name: 'accueil',
              type: 'group',
              label: false,
              fields: [
                bloc('Bannière d’accueil', [
                  texte('surtitre', 'Petit texte au-dessus du titre', textes.accueil.surtitre),
                  texte('titre', 'Titre principal', textes.accueil.titre),
                  texte('accent', 'Mots à mettre en couleur', textes.accueil.accent,
                    'Recopiez les mots tels qu’ils apparaissent dans le titre principal.'),
                  paragraphe('chapo', 'Introduction', textes.accueil.chapo),
                  bouton(textes.accueil.libelleCta, 'Ouvre la page Nos stages.'),
                  photo('photo', 'Photo de la bannière'),
                ]),
                bloc('Les atouts Nomad', [
                  {
                    name: 'piliers',
                    label: 'Atouts',
                    labels: { singular: 'Atout', plural: 'Atouts' },
                    type: 'array',
                    minRows: 0,
                    maxRows: 6,
                    defaultValue: piliersParDefaut.map((pilier) => ({ ...pilier })),
                    fields: [
                      { name: 'titre', label: 'Titre', type: 'text', required: true },
                      { name: 'texte', label: 'Texte', type: 'textarea', required: true },
                    ],
                  },
                ], true),
                bloc('Les destinations', [
                  texte('destinationsTitre', 'Titre de la section', textes.accueil.destinationsTitre),
                  texte('destinationsCta', 'Texte du lien', textes.accueil.destinationsCta,
                    'Pour modifier les cartes, ouvrez Destinations dans le menu.'),
                ], true),
                bloc('L’expérience Nomad', [
                  texte('presentationTitre', 'Titre de la section', textes.accueil.presentationTitre),
                  paragraphe('presentationTexte', 'Texte de présentation', textes.accueil.presentationTexte),
                  texte('presentationCta', 'Texte du lien vers Le concept', textes.accueil.presentationCta),
                  photo('presentationPhoto', 'Photo de la section'),
                ], true),
                bloc('Le sur-mesure', [
                  texte('surMesureTitre', 'Titre de la section', textes.accueil.surMesureTitre, repliSurMesure),
                  paragraphe('surMesureTexte', 'Texte de présentation', textes.accueil.surMesureTexte, repliSurMesure),
                  texte('surMesureCta', 'Texte du bouton', textes.accueil.surMesureCta, repliSurMesure),
                  photo('surMesurePhoto', 'Photo de la section'),
                ], true),
              ],
            },
          ],
        },
        {
          label: 'Le concept',
          fields: [
            {
              name: 'concept',
              type: 'group',
              label: false,
              fields: [
                bloc('Bannière du concept', [
                  texte('titre', 'Titre principal', textes.concept.titre),
                  paragraphe('chapo', 'Introduction', textes.concept.chapo),
                  bouton(textes.concept.libelleCta, 'Ouvre la page Nos stages.'),
                  photo('photo', 'Photo de la bannière'),
                ]),
                bloc('L’esprit Nomad', [
                  texte('espritTitre', 'Titre de la section', textes.concept.espritTitre),
                  {
                    name: 'sections',
                    label: 'Paragraphes',
                    labels: { singular: 'Paragraphe', plural: 'Paragraphes' },
                    type: 'array',
                    defaultValue: textes.concept.sections.map((section) => ({ ...section })),
                    fields: [
                      { name: 'titre', label: 'Titre', type: 'text', required: true },
                      { name: 'texte', label: 'Texte', type: 'textarea', required: true },
                    ],
                  },
                ], true),
                bloc('L’équipe', [
                  texte('equipeTitre', 'Titre de la section', textes.concept.equipeTitre,
                    'Pour ajouter ou modifier un profil, ouvrez Équipe dans le menu.'),
                  texte('equipeVide', 'Texte avant la présentation de l’équipe', textes.concept.equipeVide),
                ], true),
                bloc('Lien vers les destinations', [
                  texte('destinationsTitre', 'Titre de la section', textes.concept.destinationsTitre),
                  texte('destinationsCta', 'Texte du bouton', textes.concept.destinationsCta),
                ], true),
              ],
            },
          ],
        },
        {
          label: 'Nos stages',
          fields: [
            {
              name: 'stages',
              type: 'group',
              label: false,
              fields: [
                bloc('Bannière des stages', [
                  texte('titre', 'Titre principal', textes.stages.titre),
                  paragraphe('chapo', 'Introduction', textes.stages.chapo),
                  bouton(textes.stages.libelleCta, 'Fait défiler la page jusqu’aux destinations.'),
                  photo('photo', 'Photo de la bannière'),
                ]),
                bloc('Destinations et départs', [
                  texte('destinationsTitre', 'Titre au-dessus des destinations', textes.stages.destinationsTitre),
                  texte('departsTitre', 'Titre au-dessus des départs', textes.stages.departsTitre,
                    'Les fiches et les dates se gèrent dans Stages, dans le menu.'),
                  texte('noteDepart', 'Phrase d’annonce des départs', textes.stages.noteDepart,
                    'Cette phrase s’affiche aussi sur l’accueil.'),
                ], true),
                bloc('Sur mesure', [
                  texte('surMesureTitre', 'Titre de la section', textes.stages.surMesureTitre),
                  paragraphe('surMesureTexte', 'Texte de présentation', textes.stages.surMesureTexte),
                  texte('surMesureCta', 'Texte du bouton', textes.stages.surMesureCta,
                    'Ouvre le formulaire avec le motif Sur mesure.'),
                ], true),
              ],
            },
          ],
        },
        {
          label: 'Contact',
          fields: [
            {
              name: 'contact',
              type: 'group',
              label: false,
              fields: [
                bloc('Bannière de contact', [
                  texte('titre', 'Titre principal', textes.contact.titre),
                  paragraphe('chapo', 'Introduction', textes.contact.chapo),
                  bouton(textes.contact.libelleCta, 'Fait défiler la page jusqu’au formulaire.'),
                  photo('photo', 'Photo de la bannière'),
                ]),
                bloc('Formulaire et coordonnées', [
                  texte('formulaireTitre', 'Titre au-dessus du formulaire', textes.contact.formulaireTitre),
                  texte('liensTitre', 'Titre au-dessus des coordonnées', textes.contact.liensTitre,
                    'L’adresse e-mail et le WhatsApp se règlent dans Coordonnées.'),
                ], true),
              ],
            },
          ],
        },
        {
          label: 'Pied de page',
          fields: [
            {
              name: 'pied',
              type: 'group',
              label: false,
              fields: [
                texte('mention', 'Texte sous le logo', textes.pied.mention,
                  'Laissez vide pour ne rien afficher. Cette mention apparaît sur toutes les pages.'),
              ],
            },
          ],
        },
      ],
    },
  ],
}

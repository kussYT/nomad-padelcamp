# Assets

## Charte couleur

Référence de marque à respecter :

| Nom | Hex |
| --- | --- |
| Sable | `#F2DAC1` |
| Coquillage | `#F6D19D` |
| Océan | `#8FBDD8` |
| Palmier | `#ADC29E` |

## Typographies

Avenir Medium est la typographie de charte. Les fichiers TTF du dossier client sont des fontes
Monotype dont la licence indique « you may not copy or distribute ». Il n’y a pas de licence web :
ne pas les embarquer dans le site.

Expressa Serial n’a pas de licence de fonderie fiable. La piste présente dans les fichiers client
renvoie vers une page FontPalace. Ne pas l’embarquer non plus.

Tant qu’une webfont sous licence n’est pas fournie, le site reste sur une pile système. Le style
public actuel déclare `Arial, Helvetica, sans-serif`.

## Fichiers déjà dans le dépôt

- `public/nomad/hero.webp` : visuel du hero ;
- `public/nomad/logo.webp` : logo du header.

## Maquettes

Les maquettes HD du dossier client sont des applications de marque. Ce ne sont pas des maquettes
de pages web et elles ne décrivent pas le découpage des quatre pages.

## Écart connu dans les styles

Les variables CSS actuellement dans le dépôt (`--brand-sand` `#f3d7be`, `--brand-blue` `#91bdd4`,
`--brand-sage` `#adc2a1`, plus un vert `#142e1f` et un jaune `#ffcf00`) ne reprennent pas les hex
de la charte ci-dessus. Ce document ne modifie pas les styles : l’alignement visuel reste hors de
ce chantier.

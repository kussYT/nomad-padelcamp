import { postgresAdapter } from '@payloadcms/db-postgres'
import path from 'path'
import { buildConfig } from 'payload'
import { fr } from 'payload/i18n/fr'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { Destinations } from './collections/Destinations'
import { Equipe } from './collections/Equipe'
import { Inscriptions } from './collections/Inscriptions'
import { Media } from './collections/Media'
import { Messages } from './collections/Messages'
import { Stages } from './collections/Stages'
import { Users } from './collections/Users'
import { adaptateurEmail } from './email/smtp'
import { exportInscriptions } from './endpoints/exportInscriptions'
import { Coordonnees } from './globals/Coordonnees'
import { Site } from './globals/Site'
import { migrations } from './migrations'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)
const email = adaptateurEmail()

export default buildConfig({
  admin: {
    user: Users.slug,
    theme: 'light',
    meta: { titleSuffix: ' | Nomad Padel Camp' },
    components: {
      graphics: {
        Logo: '/admin/NomadDashboard#NomadLogo',
        Icon: '/admin/NomadDashboard#NomadIcon',
      },
      views: {
        dashboard: { Component: '/admin/NomadDashboard#NomadDashboard' },
      },
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  i18n: {
    supportedLanguages: { fr },
    fallbackLanguage: 'fr',
  },
  collections: [Users, Media, Stages, Destinations, Equipe, Messages, Inscriptions],
  globals: [Site, Coordonnees],
  endpoints: [exportInscriptions],
  // Absent si le SMTP n’est pas configuré : journal console, aucun envoi.
  ...(email ? { email } : {}),
  // POST /api/graphql répond 404. Le playground de production est coupé.
  // Cette version sert encore la page playground en développement, sans API derrière.
  graphQL: {
    disable: true,
    disableIntrospectionInProduction: true,
    disablePlaygroundInProduction: true,
  },
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
    // En production, Payload applique ces migrations au démarrage.
    // En développement, le schéma est poussé tant que `push` n’est pas désactivé.
    // Quand Postgres répond : npx payload migrate
    prodMigrations: migrations,
  }),
  sharp,
  plugins: [],
})

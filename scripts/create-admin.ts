/**
 * Crée un administrateur si l’adresse n’existe pas encore.
 * Lire ADMIN_EMAIL et ADMIN_PASSWORD dans l’environnement. Aucun mot de passe par défaut.
 * Exemple : npx payload run scripts/create-admin.ts
 */
import config from '@payload-config'
import { getPayload } from 'payload'

const email = process.env.ADMIN_EMAIL?.trim()
const password = process.env.ADMIN_PASSWORD

if (!email || !password) {
  console.error('ADMIN_EMAIL et ADMIN_PASSWORD doivent être définis dans l’environnement.')
  process.exit(1)
}

const payload = await getPayload({ config })

try {
  const existants = await payload.find({
    collection: 'users',
    depth: 0,
    limit: 1,
    overrideAccess: true,
    where: {
      email: {
        equals: email,
      },
    },
  })

  if (existants.docs.length > 0) {
    console.log('Un administrateur existe déjà pour cette adresse. Aucun changement.')
  } else {
    await payload.create({
      collection: 'users',
      data: {
        email,
        password,
      },
      overrideAccess: true,
    })
    console.log('Administrateur créé.')
  }
} finally {
  await payload.destroy()
}

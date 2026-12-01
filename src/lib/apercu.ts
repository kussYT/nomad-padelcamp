import config from '@payload-config'
import { draftMode, headers } from 'next/headers'
import { getPayload } from 'payload'
import { cache } from 'react'

export const utilisateurConnecte = cache(async () => {
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: await headers() })
  return user?.collection === 'users' ? user : null
})

export const utilisateurApercu = cache(async () => {
  return (await draftMode()).isEnabled ? utilisateurConnecte() : null
})

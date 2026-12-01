import { draftMode } from 'next/headers'

import { utilisateurConnecte } from '@/lib/apercu'
import { cheminApercu } from '@/lib/liens-apercu'

export async function GET(request: Request) {
  if (!await utilisateurConnecte()) return new Response('Connexion au back-office requise.', { status: 401 })
  const draft = await draftMode()
  const query = new URL(request.url).searchParams
  if (query.has('quitter')) draft.disable()
  else draft.enable()

  return new Response(null, {
    status: 307,
    headers: { Location: cheminApercu(query.get('vers')), 'Cache-Control': 'private, no-store' },
  })
}

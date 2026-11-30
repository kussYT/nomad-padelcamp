'use client'

import Link from 'next/link'
import { useActionState } from 'react'

import { enregistrerConfirmation, enregistrerDesinscription } from '@/lib/newsletter-actions'

export function ActionNewsletter({
  operation, token, valide,
}: {
  operation: 'confirmer' | 'desinscrire'
  token: string
  valide: boolean
}) {
  const confirmer = operation === 'confirmer'
  const [etat, action, pending] = useActionState(confirmer ? enregistrerConfirmation : enregistrerDesinscription, null)

  if (etat === 'confirmee') {
    return <p role="status">{confirmer ? 'Votre inscription est confirmée.' : 'Votre désinscription a bien été enregistrée.'}</p>
  }

  if (!valide || etat === 'invalide') {
    return (
      <p>{confirmer ? 'Ce lien est invalide ou a expiré. ' : 'Ouvrez le lien de désinscription reçu par e-mail ou '}
        {confirmer ? <Link href="/#newsletter">demandez un nouveau lien</Link> : <Link href="/contact">contactez-nous</Link>}.
      </p>
    )
  }

  return (
    <form action={action}>
      <input type="hidden" name="token" value={token} />
      <p>{confirmer
        ? 'Confirmez votre choix pour recevoir les actualités et les annonces de stages.'
        : 'Confirmez votre choix pour arrêter de recevoir les actualités de Nomad Padel Camp.'}</p>
      <button className="button-primary" disabled={pending}>
        {pending ? 'Enregistrement…' : confirmer ? 'Confirmer mon inscription' : 'Me désinscrire'}
      </button>
      {etat === 'indisponible' ? <p role="alert">L’enregistrement a échoué. Réessayez dans un instant ou <Link href="/contact">contactez-nous</Link>.</p> : null}
    </form>
  )
}

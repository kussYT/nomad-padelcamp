'use client'

import Link from 'next/link'
import { useActionState, useState } from 'react'

import { inscrireNewsletter } from '@/lib/newsletter-actions'

export function NewsletterForm({ active }: { active: boolean }) {
  const [etat, action, pending] = useActionState(inscrireNewsletter, null)
  const [email, setEmail] = useState('')
  const [consentement, setConsentement] = useState(false)

  if (etat?.ok) {
    return (
      <div className="nomad-newsletter-result" role="status">
        <strong>Vérifiez votre boîte mail</strong>
        <p>Si cette adresse n’est pas déjà abonnée, vous recevrez un lien de confirmation valable 24 h.</p>
      </div>
    )
  }

  return (
    <form className="nomad-newsletter-form" action={action} aria-busy={pending}>
      <div hidden>
        <input name="adresseWeb" tabIndex={-1} autoComplete="off" />
      </div>
      <label htmlFor="newsletter-email">Votre adresse e-mail</label>
      <input
        id="newsletter-email" name="newsletterEmail" type="email" autoComplete="email"
        placeholder="vous@exemple.fr" required maxLength={254} value={email}
        disabled={!active}
        onChange={(event) => setEmail(event.target.value)}
        aria-invalid={etat?.adresseInvalide || undefined}
        aria-describedby={etat ? 'newsletter-erreur' : undefined}
      />
      <label className="nomad-newsletter-check">
        <input
          type="checkbox" name="newsletterConsentement" value="oui" required
          disabled={!active}
          checked={consentement} onChange={(event) => setConsentement(event.target.checked)}
        />
        <span>Je souhaite recevoir par e-mail les actualités et annonces de stages de Nomad Padel Camp.</span>
      </label>
      <button className="button-primary" type="submit" disabled={!active || pending}>
        {pending ? 'Envoi du lien…' : 'M’inscrire à la newsletter'} <span aria-hidden="true">↗</span>
      </button>
      {etat ? <p id="newsletter-erreur" role="alert">{etat.message}</p> : null}
      {!active ? <p>L’inscription sera disponible après configuration de l’envoi d’e-mails.</p> : null}
      <p>Vous pourrez vous désinscrire à tout moment. <Link href="/confidentialite#newsletter">Confidentialité</Link></p>
    </form>
  )
}

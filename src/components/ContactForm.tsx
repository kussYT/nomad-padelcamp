'use client'

import Link from 'next/link'
import { useActionState } from 'react'

import { MOTIF_LABELS, MOTIFS, type Motif } from '@/lib/contact-fields'
import { submitContactAction } from '@/lib/contact'
import type { DestinationOption } from '@/lib/destination-interest'

const inputClass =
  'contact-input min-h-12 w-full rounded-lg border bg-white px-4 py-3 font-normal text-base text-brand-green'

function ErreurChamp({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <p id={id} className="text-sm font-semibold text-brand-green">
      Erreur : {message}
    </p>
  )
}

function PotDeMiel() {
  return (
    <div
      aria-hidden="true"
      className="sr-only"
      style={{
        position: 'absolute',
        left: '-10000px',
        width: 1,
        height: 1,
        overflow: 'hidden',
      }}
    >
      <label htmlFor="siteWeb">Site web</label>
      <input
        id="siteWeb"
        name="siteWeb"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        defaultValue=""
      />
    </div>
  )
}

export function ContactForm({
  defaultMotif,
  defaultMessage,
  defaultDestination,
  stageSlug,
  stageTitle,
  maximumPlaces,
  destinations = [],
}: {
  defaultMotif?: Motif
  defaultMessage?: string
  defaultDestination?: string
  stageSlug?: string
  stageTitle?: string
  maximumPlaces?: number
  destinations?: DestinationOption[]
}) {
  const [state, formAction, pending] = useActionState(submitContactAction, null)
  const suivreDestination = defaultMotif === 'destination'
  const fieldErrors = state && !state.ok ? state.fieldErrors : undefined
  const formError = state && !state.ok ? state.error : undefined

  if (state?.ok && (suivreDestination || stageSlug)) {
    return (
      <div className="contact-form contact-confirmation" role="status">
        <strong>Votre demande est enregistrée.</strong>
        <p>{suivreDestination
          ? 'Nous vous préviendrons par e-mail quand des dates seront annoncées pour cette destination.'
          : 'L’équipe Nomad vous répondra pour confirmer la disponibilité de vos places.'}</p>
        <Link className="text-link" href={suivreDestination ? "/programme#destinations" : "/programme#prochains-departs"}>{suivreDestination ? 'Voir les autres destinations' : 'Revenir aux stages'}</Link>
      </div>
    )
  }

  return (
    <form
      action={formAction}
      className="contact-form relative"
      aria-label={suivreDestination ? 'Formulaire d’alerte destination' : 'Formulaire de contact'}
      noValidate={!suivreDestination}
      aria-busy={pending}
    >
      <PotDeMiel />
      {suivreDestination ? <input type="hidden" name="motif" value="destination" /> : null}
      {stageSlug ? <input type="hidden" name="stage" value={stageSlug} /> : null}
      {state?.ok ? (
        <p
          role="status"
          className="mb-5 rounded-xl border border-brand-green/20 bg-white px-4 py-3 font-semibold text-brand-green"
        >
          Votre message est bien pris en compte. Nous vous répondrons dès que possible.
        </p>
      ) : null}
      {formError ? (
        <p
          role="alert"
          className="mb-5 rounded-xl border border-brand-green/30 bg-white px-4 py-3 font-semibold text-brand-green"
        >
          {formError}
        </p>
      ) : null}
      {pending ? (
        <p role="status" className="mb-5 text-sm font-semibold text-brand-green">
          Envoi en cours.
        </p>
      ) : null}

      <div className="grid gap-5">
        <div className="contact-identite">
          <div className="grid gap-2">
            <label className="font-semibold text-brand-green" htmlFor="nom">
              Nom
            </label>
            <input
              id="nom"
              name="nom"
              type="text"
              autoComplete="name"
              required
              aria-required="true"
              minLength={2}
              maxLength={80}
              aria-invalid={fieldErrors?.nom ? true : undefined}
              aria-describedby={fieldErrors?.nom ? 'nom-erreur' : undefined}
              className={inputClass}
            />
            <ErreurChamp id="nom-erreur" message={fieldErrors?.nom} />
          </div>

          <div className="grid gap-2">
            <label className="font-semibold text-brand-green" htmlFor="email">
              E-mail
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              aria-required="true"
              maxLength={254}
              aria-invalid={fieldErrors?.email ? true : undefined}
              aria-describedby={fieldErrors?.email ? 'email-erreur' : undefined}
              className={inputClass}
            />
            <ErreurChamp id="email-erreur" message={fieldErrors?.email} />
          </div>
        </div>

        {suivreDestination ? (
          <div className="grid gap-2">
            <label className="font-semibold text-brand-green" htmlFor="destination">
              Destination
            </label>
            <select
              id="destination"
              name="destination"
              required
              defaultValue={defaultDestination ?? ''}
              aria-invalid={fieldErrors?.destination ? true : undefined}
              aria-describedby={fieldErrors?.destination ? 'destination-aide destination-erreur' : 'destination-aide'}
              className={inputClass}
            >
              <option value="">Choisir une destination</option>
              {destinations.map(({ value, label }) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
            <ErreurChamp id="destination-erreur" message={fieldErrors?.destination} />
            <p id="destination-aide" className="text-sm leading-6 text-brand-green">
              En envoyant ce formulaire, vous demandez à recevoir un e-mail lorsque des dates seront annoncées pour cette destination.
            </p>
          </div>
        ) : (
          <>
            {stageSlug ? (
              <div className="grid gap-2">
                <input type="hidden" name="motif" value="stage" />
                <p className="font-semibold">{stageTitle}</p>
                <label className="font-semibold" htmlFor="participants">Nombre de participants</label>
                <input
                  id="participants" name="participants" type="number" min={1} step={1}
                  max={maximumPlaces} defaultValue={1} required className={inputClass}
                  aria-invalid={fieldErrors?.participants ? true : undefined}
                  aria-describedby={fieldErrors?.participants ? "participants-erreur" : undefined}
                />
                <ErreurChamp id="participants-erreur" message={fieldErrors?.participants} />
              </div>
            ) : (
              <div className="grid gap-2">
                <label className="font-semibold text-brand-green" htmlFor="motif">
                  Motif
                </label>
                <select
                  id="motif"
                  name="motif"
                  required
                  aria-required="true"
                  defaultValue={defaultMotif ?? ''}
                  aria-invalid={fieldErrors?.motif ? true : undefined}
                  aria-describedby={fieldErrors?.motif ? 'motif-erreur' : undefined}
                  className={inputClass}
                >
                  <option value="">Choisir un motif</option>
                  {MOTIFS.filter((motif) => motif !== 'destination').map((motif) => (
                    <option key={motif} value={motif}>
                      {MOTIF_LABELS[motif]}
                    </option>
                  ))}
                </select>
                <ErreurChamp id="motif-erreur" message={fieldErrors?.motif} />
              </div>
            )}

            <div className="grid gap-2">
              <label className="font-semibold text-brand-green" htmlFor="message">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                defaultValue={defaultMessage}
                required
                aria-required="true"
                minLength={10}
                maxLength={4000}
                aria-invalid={fieldErrors?.message ? true : undefined}
                aria-describedby={fieldErrors?.message ? 'message-erreur' : undefined}
                className={`${inputClass} min-h-36`}
              />
              <ErreurChamp id="message-erreur" message={fieldErrors?.message} />
            </div>

            <div className="grid gap-2">
              <label
                className="flex min-h-12 items-start gap-3 py-1 font-semibold text-brand-green"
                htmlFor="optInMailing"
              >
                <input
                  id="optInMailing"
                  name="optInMailing"
                  type="checkbox"
                  value="oui"
                  className="mt-1 size-6 shrink-0"
                  aria-describedby="optin-aide"
                />
                <span>Je souhaite recevoir les actualités des stages.</span>
              </label>
              <p id="optin-aide" className="text-sm leading-6 text-brand-green/80">
                Facultatif. Cette case est indépendante de l’envoi de votre message.
              </p>
            </div>
          </>
        )}

        <p className="text-sm leading-6 text-brand-green">
          <Link className="font-semibold underline" href="/confidentialite">
            Notice de confidentialité
          </Link>
        </p>

        <button
          className="button-primary w-full justify-center disabled:opacity-60"
          type="submit"
          disabled={pending}
        >
          {pending ? 'Envoi en cours' : suivreDestination ? 'Tenez-moi au courant' : stageSlug ? 'Envoyer ma demande' : 'Envoyer mon message'}
        </button>
      </div>
    </form>
  )
}

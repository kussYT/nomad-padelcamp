import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Nous contacter',
  description: 'Contactez Nomad Padel Camp pour préparer votre prochain séjour padel.',
}

export default function ContactPage() {
  const email = process.env.NOMAD_CONTACT_EMAIL
  const whatsapp = process.env.NOMAD_WHATSAPP_NUMBER
  return (
    <section className="px-6 py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-brand-green">Contact</p>
          <h1 className="mt-4 text-5xl font-semibold text-brand-green sm:text-6xl">Parlons de votre prochain séjour.</h1>
          <p className="mt-6 max-w-xl leading-8 text-brand-green/75">
            Le formulaire sera activé lorsque l’adresse professionnelle et le traitement des
            messages auront été validés.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {email && <a className="button-secondary" href={`mailto:${email}`}>Écrire par e-mail</a>}
            {whatsapp && /^\d{8,15}$/.test(whatsapp) && (
              <a className="button-secondary" href={`https://wa.me/${whatsapp}`}>Écrire sur WhatsApp</a>
            )}
          </div>
        </div>
        <form className="rounded-3xl bg-brand-sand p-7 sm:p-9" aria-label="Formulaire de contact">
          <fieldset disabled>
            <legend className="sr-only">Coordonnées</legend>
            <div className="grid gap-5">
              <label className="grid gap-2 font-semibold text-brand-green">Nom<input className="rounded-xl border border-brand-green/20 bg-white px-4 py-3" /></label>
              <label className="grid gap-2 font-semibold text-brand-green">E-mail<input className="rounded-xl border border-brand-green/20 bg-white px-4 py-3" type="email" /></label>
              <label className="grid gap-2 font-semibold text-brand-green">Message<textarea className="min-h-36 rounded-xl border border-brand-green/20 bg-white px-4 py-3" /></label>
              <button className="button-primary justify-center opacity-60" type="submit">Envoi bientôt disponible</button>
            </div>
          </fieldset>
        </form>
      </div>
    </section>
  )
}

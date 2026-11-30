import { NewsletterForm } from '@/components/NewsletterForm'
import { newsletterDisponible, newsletterVisible } from '@/lib/mailing'

export function Newsletter() {
  if (!newsletterVisible()) return null

  return (
    <section className="nomad-newsletter" id="newsletter" aria-labelledby="newsletter-titre">
      <div className="nomad-newsletter-inner">
        <div className="nomad-newsletter-intro">
          <p>La newsletter Nomad</p>
          <h2 id="newsletter-titre">Le prochain départ, dans votre boîte mail.</h2>
          <p>Nouvelles destinations, dates de stages et conseils pour préparer votre séjour.</p>
        </div>
        <NewsletterForm active={newsletterDisponible()} />
      </div>
    </section>
  )
}

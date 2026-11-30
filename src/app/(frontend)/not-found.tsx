import Link from 'next/link'

export default function PageIntrouvable() {
  return (
    <section className="nomad-action-page">
      <h1>Cette page est introuvable</h1>
      <p>Si vous cherchiez un séjour, retrouvez les destinations et les départs annoncés.</p>
      <Link className="button-primary" href="/programme">Voir les stages</Link>
    </section>
  )
}

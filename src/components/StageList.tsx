type StagePublic = {
  id: string
  title: string
  slug: string
  destination: string
  country: string
  startDate: string | null
  endDate: string | null
  summary: string
  programPreview: string
  included: string[]
  price: number | null
  currency: string
  priceNote: string | null
}

const dateFormat = new Intl.DateTimeFormat('fr-FR', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'Europe/Paris',
})

function formatStageDate(value: string | null): string | null {
  if (!value) return null
  const date = /^\d{4}-\d{2}-\d{2}$/.test(value)
    ? new Date(`${value}T12:00:00+01:00`)
    : new Date(value)
  if (Number.isNaN(date.getTime())) return null
  return dateFormat.format(date)
}

function formatStageRange(start: string | null, end: string | null): string | null {
  const debut = formatStageDate(start)
  const fin = formatStageDate(end)
  if (debut && fin && debut !== fin) return `Du ${debut} au ${fin}`
  return debut ?? fin
}

function formatTarif(price: number, currency: string): string {
  const code = currency.trim()
  const nombre = new Intl.NumberFormat('fr-FR').format(price)
  if (/^[A-Za-z]{3}$/.test(code)) {
    try {
      return new Intl.NumberFormat('fr-FR', {
        style: 'currency',
        currency: code.toUpperCase(),
      }).format(price)
    } catch {
      return `${nombre} ${code}`
    }
  }
  return code ? `${nombre} ${code}` : nombre
}

export function StageList({ stages }: { stages: StagePublic[] }) {
  if (stages.length === 0) {
    return (
      <div className="empty-state">
        <p>Aucun stage n’est publié pour le moment.</p>
        <a className="text-link" href="#sur-mesure">
          Préparer un séjour sur mesure
        </a>
      </div>
    )
  }

  return (
    <ul className="card-grid stage-list">
      {stages.map((stage) => {
        const lieu = [stage.destination, stage.country].filter((value, index, all) => {
          return value && all.indexOf(value) === index
        })
        const dates = formatStageRange(stage.startDate, stage.endDate)
        const prestations = (stage.included ?? []).filter((item) => item.trim().length > 0)
        return (
          <li className="stage-card" key={stage.id}>
            {lieu.length > 0 ? <p className="stage-kicker">{lieu.join(' · ')}</p> : null}
            {stage.title ? <h3>{stage.title}</h3> : null}
            {dates ? <p className="stage-dates">{dates}</p> : null}
            {stage.summary ? <p>{stage.summary}</p> : null}
            {stage.programPreview ? (
              <div className="stage-block">
                <h4>Aperçu du programme</h4>
                <p>{stage.programPreview}</p>
              </div>
            ) : null}
            {prestations.length > 0 ? (
              <div className="stage-block">
                <h4>Prestations incluses</h4>
                <ul>
                  {prestations.map((item, index) => (
                    <li key={`${stage.id}-${index}`}>{item}</li>
                  ))}
                </ul>
              </div>
            ) : null}
            {stage.price != null ? (
              <p className="stage-price">
                <span>{formatTarif(stage.price, stage.currency)}</span>
                {stage.priceNote ? <span className="stage-price-note">{stage.priceNote}</span> : null}
              </p>
            ) : null}
          </li>
        )
      })}
    </ul>
  )
}

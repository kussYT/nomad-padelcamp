'use client'

import { useId, useRef, type ReactNode } from 'react'

export function TeamBiography({ nom, role, children }: { nom: string; role: string; children: ReactNode }) {
  const id = useId()
  const dialog = useRef<HTMLDialogElement>(null)

  return (
    <>
      <button className="team-bio-trigger" type="button" aria-haspopup="dialog" aria-controls={id} onClick={() => dialog.current?.showModal()}>
        Découvrir son parcours <span aria-hidden="true">↗</span>
      </button>
      <dialog ref={dialog} id={id} className="team-biographie" aria-labelledby={id + '-titre'}>
        <div className="team-bio-heading">
          <div>
            <h2 id={id + '-titre'}>{nom}</h2>
            {role ? <p>{role}</p> : null}
          </div>
          <form method="dialog">
            <button type="submit" className="team-bio-close" aria-label="Fermer la biographie">×</button>
          </form>
        </div>
        <div className="team-bio-text">{children}</div>
      </dialog>
    </>
  )
}

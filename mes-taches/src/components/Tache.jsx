import { useState } from 'react'

function Tache({ id, titre, terminee, onBasculer, onModifier, onSupprimer }) {
  const [brouillon, setBrouillon] = useState(null)

  function valider() {
    const nouveauTitre = brouillon.trim()
    if (nouveauTitre && nouveauTitre !== titre) onModifier(id, nouveauTitre)
    setBrouillon(null)
  }

  return (
    <li className={terminee ? 'tache terminee' : 'tache'}>
      <input
        type="checkbox"
        aria-label={titre}
        checked={terminee}
        onChange={() => onBasculer(id)}
      />
      {brouillon === null ? (
        <span
          className="titre"
          style={{ overflowWrap: 'anywhere' }}
          title="Double-cliquez ou appuyez sur Entrée pour modifier"
          tabIndex={0}
          onDoubleClick={() => setBrouillon(titre)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') setBrouillon(titre)
          }}
        >
          {titre}
        </span>
      ) : (
        <input
          type="text"
          autoFocus
          aria-label="Modifier le titre"
          value={brouillon}
          onChange={(event) => setBrouillon(event.target.value)}
          onBlur={valider}
          onKeyDown={(event) => {
            if (event.key === 'Enter') event.target.blur()
            if (event.key === 'Escape') setBrouillon(null)
          }}
        />
      )}
      <button
        className="danger"
        aria-label={`Supprimer ${titre}`}
        onClick={() => onSupprimer(id)}
      >
        Supprimer
      </button>
    </li>
  )
}

export default Tache

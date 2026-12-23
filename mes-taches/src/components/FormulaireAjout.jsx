import { useState } from 'react'

function FormulaireAjout({ onAjouter, desactive }) {
  const [titre, setTitre] = useState('')
  const titreNettoye = titre.trim()

  function gererSoumission(event) {
    event.preventDefault()
    if (desactive || !titreNettoye) return
    onAjouter(titreNettoye)
    setTitre('')
  }

  return (
    <form className="formulaire" onSubmit={gererSoumission}>
      <input
        type="text"
        aria-label="Nouvelle tâche"
        disabled={desactive}
        value={titre}
        onChange={(event) => setTitre(event.target.value)}
        placeholder="Ex. : Réviser les hooks"
      />
      <button type="submit" className="principal" disabled={desactive || !titreNettoye}>
        Ajouter
      </button>
    </form>
  )
}

export default FormulaireAjout

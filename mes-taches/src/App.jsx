import { useEffect, useState } from 'react'
import Carte from './components/Carte.jsx'
import Compteur from './components/Compteur.jsx'
import Entete from './components/Entete.jsx'
import Filtres from './components/Filtres.jsx'
import FormulaireAjout from './components/FormulaireAjout.jsx'
import Horloge from './components/Horloge.jsx'
import ListeTaches from './components/ListeTaches.jsx'
import Pied from './components/Pied.jsx'
import Statistiques from './components/Statistiques.jsx'

function App() {
  const [taches, setTaches] = useState([])
  const [chargement, setChargement] = useState(true)
  const [erreur, setErreur] = useState(null)
  const [filtre, setFiltre] = useState('toutes')

  useEffect(() => {
    let annule = false

    async function chargerTaches() {
      try {
        const reponse = await fetch('/taches.json')
        if (!reponse.ok) throw new Error(`Erreur HTTP ${reponse.status}`)
        const donnees = await reponse.json()
        if (!Array.isArray(donnees)) throw new Error('Liste de tâches invalide.')
        if (!annule) setTaches(donnees)
      } catch (err) {
        if (!annule) setErreur(err.message)
      } finally {
        if (!annule) setChargement(false)
      }
    }

    chargerTaches()
    return () => {
      annule = true
    }
  }, [])

  const restantes = taches.filter((tache) => !tache.terminee).length

  useEffect(() => {
    document.title = `(${restantes}) Mes tâches`
  }, [restantes])

  const tachesVisibles = taches.filter((tache) => {
    if (filtre === 'actives') return !tache.terminee
    if (filtre === 'terminees') return tache.terminee
    return true
  })

  function ajouterTache(titre) {
    const nouvelleTache = { id: Date.now(), titre, terminee: false }
    setTaches([...taches, nouvelleTache])
  }

  function basculerTache(id) {
    setTaches(taches.map((tache) =>
      tache.id === id ? { ...tache, terminee: !tache.terminee } : tache,
    ))
  }

  function supprimerTache(id) {
    setTaches(taches.filter((tache) => tache.id !== id))
  }

  function modifierTache(id, titre) {
    setTaches(taches.map((tache) =>
      tache.id === id ? { ...tache, titre } : tache,
    ))
  }

  function supprimerTerminees() {
    setTaches(taches.filter((tache) => !tache.terminee))
  }

  return (
    <div className="app">
      <Entete titre="Mes tâches" sousTitre="Mon premier projet React" />
      <Carte titre="Heure actuelle">
        <Horloge />
      </Carte>
      <Carte titre="Compteur">
        <Compteur />
      </Carte>
      <Carte titre="Nouvelle tâche">
        <FormulaireAjout onAjouter={ajouterTache} desactive={chargement || erreur !== null} />
      </Carte>
      <Carte titre="Ma liste">
        <div style={{ display: 'grid', gap: 12 }}>
          <Filtres filtre={filtre} onChanger={setFiltre} />
          {chargement && <p className="vide" role="status">Chargement des tâches…</p>}
          {erreur && <p className="erreur" role="alert">Chargement impossible. {erreur}</p>}
          {!chargement && !erreur && (
            <ListeTaches
              taches={tachesVisibles}
              onBasculer={basculerTache}
              onModifier={modifierTache}
              onSupprimer={supprimerTache}
            />
          )}
          <div className="ligne">
            <button
              className="danger"
              disabled={restantes === taches.length}
              onClick={supprimerTerminees}
            >
              Supprimer les tâches terminées
            </button>
          </div>
        </div>
      </Carte>
      <Carte titre="Statistiques">
        <Statistiques taches={taches} />
      </Carte>
      <Pied auteur="Hamza" />
    </div>
  )
}

export default App

import Tache from './Tache.jsx'

function ListeTaches({ taches, onBasculer, onModifier, onSupprimer }) {
  if (taches.length === 0) {
    return <p className="vide">Aucune tâche à afficher.</p>
  }

  return (
    <ul className="liste-taches">
      {taches.map((tache) => (
        <Tache
          key={tache.id}
          id={tache.id}
          titre={tache.titre}
          terminee={tache.terminee}
          onBasculer={onBasculer}
          onModifier={onModifier}
          onSupprimer={onSupprimer}
        />
      ))}
    </ul>
  )
}

export default ListeTaches

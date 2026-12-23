function Tache({ id, titre, terminee, onBasculer, onSupprimer }) {
  return (
    <li className={terminee ? 'tache terminee' : 'tache'}>
      <input
        type="checkbox"
        aria-label={titre}
        checked={terminee}
        onChange={() => onBasculer(id)}
      />
      <span className="titre" style={{ overflowWrap: 'anywhere' }}>{titre}</span>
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

import { ERAS, isInEra } from '../eras'

// Les cartes « époque » : chacune compte ses films ; un clic choisit l'époque affichée
function EraFilter({ films, selectedId, onSelect }) {
  return (
    <div className="eras" role="group" aria-label="Filtrer par époque">
      {ERAS.map((era) => {
        const count = films.filter((film) => isInEra(film, era)).length

        return (
          <button
            key={era.id}
            type="button"
            className={count === 0 ? 'era era-empty' : 'era'}
            aria-pressed={era.id === selectedId}
            onClick={() => onSelect(era.id)}
          >
            <span>{era.label}</span>
            <strong>{count}</strong>
          </button>
        )
      })}
    </div>
  )
}

export default EraFilter

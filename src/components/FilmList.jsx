import FilmCard from './FilmCard'

// La grille d'affiches : une FilmCard par film
function FilmList({ films }) {
  if (films.length === 0) {
    return <p className="message">Aucun film ne correspond.</p>
  }

  return (
    <div className="film-list">
      {films.map((film) => (
        <FilmCard key={film.id} film={film} />
      ))}
    </div>
  )
}

export default FilmList

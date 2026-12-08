import { Link } from 'react-router-dom'
import Poster from './Poster'

// Une carte de film : toute la carte est un lien vers la fiche du film
function FilmCard({ film }) {
  return (
    <Link to={`/films/${film.id}`} className="film-card">
      <Poster film={film} />
      <div className="film-card-info">
        <h3>{film.titre}</h3>
        <p className="meta">{film.realisateur}</p>
        <p className="meta">{film.annee} · {film.genre}</p>
        <p className="synopsis">{film.synopsis}</p>
      </div>
    </Link>
  )
}

export default FilmCard

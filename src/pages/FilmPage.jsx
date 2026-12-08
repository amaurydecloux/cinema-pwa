import { Link, useParams } from 'react-router-dom'
import Layout from '../components/Layout'
import Poster from '../components/Poster'
import { useFilm } from '../hooks/useFilm'

// Fiche d'un film (getFilm). Modifier / Supprimer / Ma liste arriveront à l'étape 4.
function FilmPage() {
  // useParams lit la partie variable de l'URL : /films/12 → filmId vaut '12' (un texte, pas un nombre)
  const { filmId } = useParams()
  const { film, loading, error } = useFilm(filmId)

  return (
    <Layout showBack>
      {loading && <p className="message">Chargement…</p>}
      {error && <p className="message">Erreur : {error}</p>}
      {!loading && !error && !film && <p className="message">Film introuvable</p>}

      {!loading && !error && film && (
        <article className="film-detail">
          <Poster film={film} />
          <div className="film-detail-info">
            <h1>{film.titre}</h1>
            <p className="meta">
              <Link to={`/realisateurs/${film.realisateur_id}`}>{film.realisateur}</Link>
            </p>
            <p className="meta">{film.annee} · {film.genre}</p>
            <p>{film.synopsis}</p>
          </div>
        </article>
      )}
    </Layout>
  )
}

export default FilmPage

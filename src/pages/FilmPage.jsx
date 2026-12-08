import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Layout from '../components/Layout'
import Poster from '../components/Poster'
import { useFilm } from '../hooks/useFilm'
import { useFavoris } from '../hooks/useFavoris'
import { deleteFilm } from '../api'

// Fiche d'un film (getFilm) avec Ma liste, Modifier et Supprimer (DELETE deleteFilm)
function FilmPage() {
  // useParams lit la partie variable de l'URL : /films/12 → filmId vaut '12' (un texte, pas un nombre)
  const { filmId } = useParams()
  const { film, loading, error } = useFilm(filmId)
  const { favoris, toggleFavori } = useFavoris()
  const [deleteError, setDeleteError] = useState(null)
  const navigate = useNavigate()

  // film.id vient de l'API : c'est un nombre, comme les id enregistrés dans la liste
  const isFavori = film !== null && favoris.includes(film.id)

  function handleToggleFavori() {
    toggleFavori(film.id)
  }

  function handleDelete() {
    // confirm() affiche une boîte OK / Annuler et renvoie true si on clique sur OK
    if (!window.confirm(`Supprimer « ${film.titre} » ?`)) {
      return
    }
    deleteFilm(film.id)
      .then(() => {
        if (isFavori) {
          toggleFavori(film.id) // un film supprimé ne reste pas dans « Ma liste »
        }
        navigate('/', { replace: true })
      })
      .catch((err) => setDeleteError(err.message))
  }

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

            <div className="actions">
              <button
                type="button"
                className={isFavori ? 'button-secondary is-on' : 'button-secondary'}
                aria-pressed={isFavori}
                onClick={handleToggleFavori}
              >
                {isFavori ? '★ Dans ma liste' : '☆ Ajouter à ma liste'}
              </button>
              <Link to={`/films/${film.id}/modifier`} className="button-secondary">Modifier</Link>
              <button type="button" className="button-danger" onClick={handleDelete}>Supprimer</button>
            </div>

            {/* Message de l'API si la suppression est refusée (ex. 404 si le film a déjà été supprimé) */}
            {deleteError && <p className="form-error" role="alert">{deleteError}</p>}
          </div>
        </article>
      )}
    </Layout>
  )
}

export default FilmPage

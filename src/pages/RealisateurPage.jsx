import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Layout from '../components/Layout'
import FilmList from '../components/FilmList'
import Timeline from '../components/Timeline'
import { useRealisateur } from '../hooks/useRealisateur'
import { useFilmsByRealisateur } from '../hooks/useFilmsByRealisateur'
import { deleteRealisateur } from '../api'
import { plural, period } from '../format'

// Initiales d'un nom : « Christopher Nolan » → « CN » (première et dernière partie du nom)
function initials(nom) {
  const words = nom.split(' ')
  return (words[0][0] + (words.length > 1 ? words[words.length - 1][0] : '')).toUpperCase()
}

// Fiche d'un réalisateur (getRealisateur) et ses films (getFilmsByRealisateur), avec Modifier / Supprimer
function RealisateurPage() {
  const { realisateurId } = useParams()
  const { realisateur, loading, error } = useRealisateur(realisateurId)
  // Les deux hooks renvoient « loading » et « error » : on renomme ceux du second pour ne pas les mélanger
  const { films, loading: filmsLoading, error: filmsError } = useFilmsByRealisateur(realisateurId)
  const [deleteError, setDeleteError] = useState(null)
  const navigate = useNavigate()

  function handleDelete() {
    if (!window.confirm(`Supprimer ${realisateur.nom} ?`)) {
      return
    }
    deleteRealisateur(realisateur.id)
      .then(() => navigate('/', { replace: true }))
      // L'API refuse (400) tant qu'il a des films : on affiche son message
      .catch((err) => setDeleteError(err.message))
  }

  return (
    <Layout showBack>
      {loading && <p className="message">Chargement…</p>}
      {error && <p className="message">Erreur : {error}</p>}
      {!loading && !error && !realisateur && <p className="message">Réalisateur introuvable</p>}

      {!loading && !error && realisateur && (
        <>
          <div className="person">
            {realisateur.photo ? (
              <img className="avatar" src={realisateur.photo} alt="" />
            ) : (
              <span className="avatar" aria-hidden="true">{initials(realisateur.nom)}</span>
            )}
            <div className="person-info">
              <h1>{realisateur.nom}</h1>
              <p className="summary">
                {realisateur.nationalite && realisateur.nationalite + ' · '}
                {!filmsLoading && plural(films.length, 'film')}
                {!filmsLoading && films.length > 0 && ', ' + period(films)}
              </p>
            </div>
            <div className="actions">
              <Link to={`/realisateurs/${realisateur.id}/modifier`} className="button-secondary">Modifier</Link>
              <button type="button" className="button-danger" onClick={handleDelete}>Supprimer</button>
            </div>
          </div>

          {deleteError && <p className="form-error" role="alert">{deleteError}</p>}

          {filmsLoading && <p className="message">Chargement des films…</p>}
          {filmsError && <p className="message">Erreur : {filmsError}</p>}
          {!filmsLoading && !filmsError && (
            <>
              <Timeline films={films} />
              <FilmList films={films} />
            </>
          )}
        </>
      )}
    </Layout>
  )
}

export default RealisateurPage

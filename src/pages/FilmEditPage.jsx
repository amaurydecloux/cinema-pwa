import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Layout from '../components/Layout'
import FilmForm from '../components/FilmForm'
import { useFilm } from '../hooks/useFilm'
import { updateFilm } from '../api'

// Modifier un film : getFilm pour pré-remplir, puis PUT updateFilm
function FilmEditPage() {
  const { filmId } = useParams()
  const { film, loading, error } = useFilm(filmId)
  const [submitError, setSubmitError] = useState(null)
  const navigate = useNavigate()

  function handleSubmit(values) {
    // L'API a besoin de l'id dans le body : on l'ajoute aux valeurs du formulaire
    updateFilm({ ...values, id: filmId })
      .then(() => navigate(`/films/${filmId}`, { replace: true }))
      .catch((err) => setSubmitError(err.message))
  }

  return (
    <Layout showBack>
      {loading && <p className="message">Chargement…</p>}
      {error && <p className="message">Erreur : {error}</p>}
      {!loading && !error && !film && <p className="message">Film introuvable</p>}

      {/* Le formulaire n'apparaît qu'une fois le film chargé : son useState démarre avec les bonnes valeurs */}
      {!loading && !error && film && (
        <>
          <h1>Modifier « {film.titre} »</h1>
          <FilmForm film={film} submitLabel="Enregistrer" error={submitError} onSubmit={handleSubmit} />
        </>
      )}
    </Layout>
  )
}

export default FilmEditPage

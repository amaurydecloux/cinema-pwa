import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import FilmForm from '../components/FilmForm'
import { addFilm } from '../api'

// Valeurs de départ du formulaire d'ajout : tous les champs vides
const EMPTY_FILM = { titre: '', annee: '', genre: '', realisateur_id: '', affiche: '', synopsis: '' }

// Ajouter un film (POST addFilm)
function FilmAddPage() {
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  function handleSubmit(values) {
    addFilm(values)
      // L'API renvoie { message, id } : on ouvre la fiche du nouveau film.
      // replace : le formulaire est remplacé dans l'historique, « Retour » n'y ramène pas.
      .then((data) => navigate(`/films/${data.id}`, { replace: true }))
      .catch((err) => setError(err.message))
  }

  return (
    <Layout showBack>
      <h1>Ajouter un film</h1>
      <FilmForm film={EMPTY_FILM} submitLabel="Ajouter" error={error} onSubmit={handleSubmit} />
    </Layout>
  )
}

export default FilmAddPage

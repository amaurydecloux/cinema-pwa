import { useParams } from 'react-router-dom'
import Layout from '../components/Layout'

// Modifier un film (getFilm pour pré-remplir, puis PUT updateFilm, étape 4)
function FilmEditPage() {
  const { filmId } = useParams()

  return (
    <Layout showBack>
      <h1>Modifier le film n° {filmId}</h1>
      <p className="message">Le formulaire (PUT updateFilm) arrivera à l'étape 4.</p>
    </Layout>
  )
}

export default FilmEditPage

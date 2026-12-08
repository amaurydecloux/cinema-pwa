import { useParams } from 'react-router-dom'
import Layout from '../components/Layout'

// Fiche d'un film (getFilm, étape 3)
function FilmPage() {
  // useParams lit la partie variable de l'URL : /films/12 → filmId vaut '12' (un texte, pas un nombre)
  const { filmId } = useParams()

  return (
    <Layout showBack>
      <h1>Fiche du film n° {filmId}</h1>
      <p className="message">Les détails du film (getFilm) arriveront à l'étape 3.</p>
    </Layout>
  )
}

export default FilmPage

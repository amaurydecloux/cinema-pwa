import { useParams } from 'react-router-dom'
import Layout from '../components/Layout'

// Résultats de recherche (searchFilms, étape 3) : /recherche/nolan → q vaut 'nolan'
function SearchPage() {
  const { q } = useParams()

  return (
    <Layout showBack>
      <h1>Recherche « {q} »</h1>
      <p className="message">Les résultats (searchFilms) arriveront à l'étape 3.</p>
    </Layout>
  )
}

export default SearchPage

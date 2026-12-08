import { useParams } from 'react-router-dom'
import Layout from '../components/Layout'
import FilmList from '../components/FilmList'
import { useSearchFilms } from '../hooks/useSearchFilms'

// Résultats de recherche (searchFilms) : /recherche/nolan → q vaut 'nolan'
function SearchPage() {
  const { q } = useParams()
  const { films, loading, error } = useSearchFilms(q)

  return (
    <Layout showBack>
      <h1>Recherche « {q} »</h1>
      {loading && <p className="message">Chargement…</p>}
      {error && <p className="message">Erreur : {error}</p>}
      {!loading && !error && <FilmList films={films} />}
    </Layout>
  )
}

export default SearchPage

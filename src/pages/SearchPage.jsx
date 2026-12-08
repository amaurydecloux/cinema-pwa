import { useParams } from 'react-router-dom'
import Layout from '../components/Layout'
import FilmList from '../components/FilmList'
import { useSearchFilms } from '../hooks/useSearchFilms'
import { plural } from '../format'

// Résultats de recherche (searchFilms) : /recherche/nolan → q vaut 'nolan'
function SearchPage() {
  const { q } = useParams()
  const { films, loading, error } = useSearchFilms(q)

  return (
    <Layout showBack>
      <div className="page-title">
        <h1>Recherche « {q} »</h1>
        {!loading && !error && (
          <p className="summary">{plural(films.length, 'film')} dont le titre ou le réalisateur contient ce texte</p>
        )}
      </div>
      {loading && <p className="message">Chargement…</p>}
      {error && <p className="message">Erreur : {error}</p>}
      {!loading && !error && <FilmList films={films} />}
    </Layout>
  )
}

export default SearchPage

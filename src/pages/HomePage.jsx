import Layout from '../components/Layout'
import FilmList from '../components/FilmList'
import { useFilms } from '../hooks/useFilms'

// Accueil / catalogue (getFilms). Les filtres par époque et la frise arriveront à l'étape 4.
function HomePage() {
  const { films, loading, error } = useFilms()

  return (
    <Layout>
      <h1>Tous les films</h1>
      {loading && <p className="message">Chargement…</p>}
      {error && <p className="message">Erreur : {error}</p>}
      {!loading && !error && <FilmList films={films} />}
    </Layout>
  )
}

export default HomePage

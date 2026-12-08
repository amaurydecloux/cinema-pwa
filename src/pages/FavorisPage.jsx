import Layout from '../components/Layout'
import FilmList from '../components/FilmList'
import { useFilms } from '../hooks/useFilms'
import { useFavoris } from '../hooks/useFavoris'

// Ma liste à voir (bonus) : tous les films (getFilms), filtrés par les id gardés dans le localStorage
function FavorisPage() {
  const { films, loading, error } = useFilms()
  const { favoris } = useFavoris()

  const favorisFilms = films.filter((film) => favoris.includes(film.id))

  return (
    <Layout showBack>
      <div className="page-title">
        <h1>Ma liste à voir</h1>
        <p className="summary">Enregistrée sur cet appareil (localStorage), même sans compte.</p>
      </div>

      {loading && <p className="message">Chargement…</p>}
      {error && <p className="message">Erreur : {error}</p>}
      {!loading && !error && favoris.length === 0 && (
        <p className="message">Votre liste est vide : ajoutez des films depuis leur fiche avec « ☆ Ajouter à ma liste ».</p>
      )}
      {!loading && !error && favoris.length > 0 && <FilmList films={favorisFilms} />}
    </Layout>
  )
}

export default FavorisPage

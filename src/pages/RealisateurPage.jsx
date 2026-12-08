import { useParams } from 'react-router-dom'
import Layout from '../components/Layout'
import FilmList from '../components/FilmList'
import { useRealisateur } from '../hooks/useRealisateur'
import { useFilmsByRealisateur } from '../hooks/useFilmsByRealisateur'

// Fiche d'un réalisateur (getRealisateur) et ses films (getFilmsByRealisateur)
function RealisateurPage() {
  const { realisateurId } = useParams()
  const { realisateur, loading, error } = useRealisateur(realisateurId)
  // Les deux hooks renvoient « loading » et « error » : on renomme ceux du second pour ne pas les mélanger
  const { films, loading: filmsLoading, error: filmsError } = useFilmsByRealisateur(realisateurId)

  return (
    <Layout showBack>
      {loading && <p className="message">Chargement…</p>}
      {error && <p className="message">Erreur : {error}</p>}
      {!loading && !error && !realisateur && <p className="message">Réalisateur introuvable</p>}

      {!loading && !error && realisateur && (
        <>
          <h1>{realisateur.nom}</h1>
          <p className="message">{realisateur.nationalite}</p>

          <h2>Filmographie</h2>
          {filmsLoading && <p className="message">Chargement des films…</p>}
          {filmsError && <p className="message">Erreur : {filmsError}</p>}
          {!filmsLoading && !filmsError && <FilmList films={films} />}
        </>
      )}
    </Layout>
  )
}

export default RealisateurPage

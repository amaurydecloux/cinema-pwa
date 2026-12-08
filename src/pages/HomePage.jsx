import { useState } from 'react'
import Layout from '../components/Layout'
import EraFilter from '../components/EraFilter'
import Timeline from '../components/Timeline'
import FilmList from '../components/FilmList'
import { useFilms } from '../hooks/useFilms'
import { ERAS, isInEra } from '../eras'
import { plural, period } from '../format'

// Accueil / catalogue (getFilms) : résumé, filtres par époque, frise et grille d'affiches
function HomePage() {
  const { films, loading, error } = useFilms()
  const [eraId, setEraId] = useState('toutes')

  function handleSelectEra(id) {
    setEraId(id)
  }

  // Données dérivées : recalculées à chaque affichage à partir de films et eraId (pas de state en plus)
  const era = ERAS.find((item) => item.id === eraId)
  const filmsToDisplay = films.filter((film) => isInEra(film, era))
  // Un Set garde chaque valeur une seule fois : on compte les réalisateurs différents
  const realisateurCount = new Set(films.map((film) => film.realisateur_id)).size

  return (
    <Layout>
      <div className="page-title">
        <h1>Tous les films</h1>
        {films.length > 0 && (
          <p className="summary">
            {plural(films.length, 'film')} de {plural(realisateurCount, 'réalisateur')}, {period(films)}
          </p>
        )}
      </div>

      {loading && <p className="message">Chargement…</p>}
      {error && <p className="message">Erreur : {error}</p>}

      {!loading && !error && (
        <>
          <EraFilter films={films} selectedId={eraId} onSelect={handleSelectEra} />
          <Timeline films={films} era={era} />
          <FilmList films={filmsToDisplay} />
        </>
      )}
    </Layout>
  )
}

export default HomePage

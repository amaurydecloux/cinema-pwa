import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import FilmPage from './pages/FilmPage'
import FilmAddPage from './pages/FilmAddPage'
import FilmEditPage from './pages/FilmEditPage'
import RealisateurPage from './pages/RealisateurPage'
import RealisateurAddPage from './pages/RealisateurAddPage'
import RealisateurEditPage from './pages/RealisateurEditPage'
import SearchPage from './pages/SearchPage'
import FavorisPage from './pages/FavorisPage'
import NotFoundPage from './pages/NotFoundPage'

// App ne fait qu'une chose : associer chaque URL à une page
function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />

      {/* « nouveau » est un texte fixe : il passe avant :filmId, qui accepte n'importe quoi */}
      <Route path="/films/nouveau" element={<FilmAddPage />} />
      <Route path="/films/:filmId" element={<FilmPage />} />
      <Route path="/films/:filmId/modifier" element={<FilmEditPage />} />

      <Route path="/realisateurs/nouveau" element={<RealisateurAddPage />} />
      <Route path="/realisateurs/:realisateurId" element={<RealisateurPage />} />
      <Route path="/realisateurs/:realisateurId/modifier" element={<RealisateurEditPage />} />

      <Route path="/recherche/:q" element={<SearchPage />} />
      <Route path="/ma-liste" element={<FavorisPage />} />

      {/* * = toutes les autres adresses */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default App

import { Link, NavLink } from 'react-router-dom'
import { useRealisateurs } from '../hooks/useRealisateurs'
import { useFilms } from '../hooks/useFilms'
import RealisateurList from './RealisateurList'

// Colonne de gauche : la marque, les liens principaux et la liste des réalisateurs
function Sidebar() {
  const { realisateurs, loading, error } = useRealisateurs()
  const { films } = useFilms() // seulement pour compter les films de chaque réalisateur

  return (
    <aside className="sidebar">
      <Link to="/" className="brand">
        <svg className="brand-logo" viewBox="0 0 32 32" aria-hidden="true">
          <circle cx="16" cy="16" r="15" />
          <circle cx="16" cy="8" r="3.4" />
          <circle cx="23.6" cy="13.5" r="3.4" />
          <circle cx="20.7" cy="22.5" r="3.4" />
          <circle cx="11.3" cy="22.5" r="3.4" />
          <circle cx="8.4" cy="13.5" r="3.4" />
          <circle cx="16" cy="16" r="1.6" />
        </svg>
        <span>
          <strong>Cinémathèque</strong>
          <small>PWA · HEPL</small>
        </span>
      </Link>

      <nav className="sidebar-nav">
        {/* end : « / » n'est actif que sur l'accueil, pas sur toutes les adresses qui commencent par / */}
        <NavLink to="/" className="sidebar-link" end>Tous les films</NavLink>
        <NavLink to="/ma-liste" className="sidebar-link">Ma liste à voir</NavLink>
      </nav>

      <p className="sidebar-title">Réalisateurs</p>
      {loading && <p className="sidebar-message">Chargement…</p>}
      {error && <p className="sidebar-message">Erreur : {error}</p>}
      <RealisateurList realisateurs={realisateurs} films={films} />
      <Link to="/realisateurs/nouveau" className="sidebar-link sidebar-add">+ Nouveau réalisateur</Link>
    </aside>
  )
}

export default Sidebar

import { Link } from 'react-router-dom'

// Colonne de gauche : la marque, les liens principaux et (à l'étape 3) la liste des réalisateurs
function Sidebar() {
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
        <Link to="/">Tous les films</Link>
        <Link to="/ma-liste">Ma liste à voir</Link>
      </nav>

      <p className="sidebar-title">Réalisateurs</p>
      {/* Étape 3 : la liste des réalisateurs (getRealisateurs) viendra ici */}
      <Link to="/realisateurs/nouveau" className="sidebar-add">+ Nouveau réalisateur</Link>
    </aside>
  )
}

export default Sidebar

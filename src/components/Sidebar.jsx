import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useRealisateurs } from '../hooks/useRealisateurs'
import { useFilms } from '../hooks/useFilms'
import RealisateurList from './RealisateurList'

// Colonne de gauche : la marque, les liens principaux et la liste des réalisateurs.
// Sur téléphone, le menu est replié derrière le bouton ☰ (le CSS cache le bouton sur grand écran).
function Sidebar() {
  const { realisateurs, loading, error } = useRealisateurs()
  const { films } = useFilms() // seulement pour compter les films de chaque réalisateur
  const [open, setOpen] = useState(false)

  function handleToggle() {
    setOpen(!open)
  }

  function handleClose() {
    setOpen(false)
  }

  return (
    <aside className={open ? 'sidebar open' : 'sidebar'}>
      <div className="sidebar-top">
        <Link to="/" className="brand" onClick={handleClose}>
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
        <button
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="sidebar-menu"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          onClick={handleToggle}
        >
          {open ? '✕' : '☰'}
        </button>
      </div>

      {/* Un clic sur n'importe quel lien du menu « remonte » jusqu'à cette div et referme le menu */}
      <div id="sidebar-menu" className="sidebar-menu" onClick={handleClose}>
        <nav className="sidebar-nav">
          {/* end : « / » n'est actif que sur l'accueil, pas sur toutes les adresses qui commencent par / */}
          <NavLink to="/" className="sidebar-link" end>Tous les films</NavLink>
          <NavLink to="/ma-liste" className="sidebar-link">★ Ma liste à voir</NavLink>
        </nav>

        <p className="sidebar-title">Réalisateurs</p>
        {loading && <p className="sidebar-message">Chargement…</p>}
        {error && <p className="sidebar-message">Erreur : {error}</p>}
        <RealisateurList realisateurs={realisateurs} films={films} />
        <Link to="/realisateurs/nouveau" className="sidebar-link sidebar-add">+ Nouveau réalisateur</Link>
      </div>
    </aside>
  )
}

export default Sidebar

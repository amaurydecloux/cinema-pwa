import { Link, useNavigate } from 'react-router-dom'
import SearchBar from './SearchBar'

// Barre du haut : bouton « Retour » (seulement si showBack est vrai), recherche et action principale
function Header({ showBack }) {
  const navigate = useNavigate()

  function handleBack() {
    navigate(-1) // -1 = la page précédente dans l'historique du navigateur
  }

  function handleSearch(key) {
    // encodeURIComponent : 'céline sciamma' devient c%C3%A9line%20sciamma dans l'adresse
    navigate(`/recherche/${encodeURIComponent(key)}`)
  }

  return (
    <header className="header">
      {showBack && (
        <button type="button" className="button-secondary" onClick={handleBack}>
          ← Retour
        </button>
      )}
      <SearchBar onSearch={handleSearch} />
      <Link to="/films/nouveau" className="button-primary">Ajouter un film</Link>
    </header>
  )
}

export default Header

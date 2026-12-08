import { Link, useNavigate } from 'react-router-dom'

// Barre du haut : bouton « Retour » (seulement si showBack est vrai) et action principale.
// La barre de recherche (SearchBar) sera ajoutée à l'étape 4.
function Header({ showBack }) {
  const navigate = useNavigate()

  function handleBack() {
    navigate(-1) // -1 = la page précédente dans l'historique du navigateur
  }

  return (
    <header className="header">
      {showBack && (
        <button type="button" className="button-secondary" onClick={handleBack}>
          ← Retour
        </button>
      )}
      <Link to="/films/nouveau" className="button-primary">Ajouter un film</Link>
    </header>
  )
}

export default Header

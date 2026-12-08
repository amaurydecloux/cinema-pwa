import { Link } from 'react-router-dom'
import Layout from '../components/Layout'

// Accueil / catalogue : grille d'affiches, filtres par époque et frise (getFilms, étape 3)
function HomePage() {
  return (
    <Layout>
      <h1>Tous les films</h1>
      <p className="message">Le catalogue (getFilms) arrivera à l'étape 3.</p>

      {/* Liens provisoires pour tester les routes de l'étape 2 */}
      <ul className="test-links">
        <li><Link to="/films/1">Fiche du film 1</Link></li>
        <li><Link to="/films/1/modifier">Modifier le film 1</Link></li>
        <li><Link to="/realisateurs/1">Fiche du réalisateur 1</Link></li>
        <li><Link to="/realisateurs/1/modifier">Modifier le réalisateur 1</Link></li>
        <li><Link to="/recherche/nolan">Recherche « nolan »</Link></li>
        <li><Link to="/adresse-inconnue">Adresse qui n'existe pas</Link></li>
      </ul>
    </Layout>
  )
}

export default HomePage

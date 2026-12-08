import { Link } from 'react-router-dom'
import Layout from '../components/Layout'

// Affichée pour toute adresse qui ne correspond à aucune route (path="*")
function NotFoundPage() {
  return (
    <Layout showBack>
      <h1>Page introuvable</h1>
      <p className="message">
        Cette adresse ne correspond à aucune page. <Link to="/">Retour au catalogue</Link>
      </p>
    </Layout>
  )
}

export default NotFoundPage

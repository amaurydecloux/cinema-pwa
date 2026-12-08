import { useParams } from 'react-router-dom'
import Layout from '../components/Layout'

// Modifier un réalisateur (getRealisateur pour pré-remplir, puis PUT updateRealisateur, étape 4)
function RealisateurEditPage() {
  const { realisateurId } = useParams()

  return (
    <Layout showBack>
      <h1>Modifier le réalisateur n° {realisateurId}</h1>
      <p className="message">Le formulaire (PUT updateRealisateur) arrivera à l'étape 4.</p>
    </Layout>
  )
}

export default RealisateurEditPage

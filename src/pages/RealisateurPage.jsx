import { useParams } from 'react-router-dom'
import Layout from '../components/Layout'

// Fiche d'un réalisateur (getRealisateur + getFilmsByRealisateur, étape 3)
function RealisateurPage() {
  const { realisateurId } = useParams()

  return (
    <Layout showBack>
      <h1>Fiche du réalisateur n° {realisateurId}</h1>
      <p className="message">Ses informations et ses films arriveront à l'étape 3.</p>
    </Layout>
  )
}

export default RealisateurPage

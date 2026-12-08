import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import RealisateurForm from '../components/RealisateurForm'
import { addRealisateur } from '../api'

const EMPTY_REALISATEUR = { nom: '', nationalite: '', photo: '' }

// Ajouter un réalisateur (POST addRealisateur)
function RealisateurAddPage() {
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  function handleSubmit(values) {
    addRealisateur(values)
      .then((data) => navigate(`/realisateurs/${data.id}`, { replace: true }))
      .catch((err) => setError(err.message))
  }

  return (
    <Layout showBack>
      <h1>Ajouter un réalisateur</h1>
      <RealisateurForm realisateur={EMPTY_REALISATEUR} submitLabel="Ajouter" error={error} onSubmit={handleSubmit} />
    </Layout>
  )
}

export default RealisateurAddPage

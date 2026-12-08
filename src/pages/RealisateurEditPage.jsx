import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Layout from '../components/Layout'
import RealisateurForm from '../components/RealisateurForm'
import { useRealisateur } from '../hooks/useRealisateur'
import { updateRealisateur } from '../api'

// Modifier un réalisateur : getRealisateur pour pré-remplir, puis PUT updateRealisateur
function RealisateurEditPage() {
  const { realisateurId } = useParams()
  const { realisateur, loading, error } = useRealisateur(realisateurId)
  const [submitError, setSubmitError] = useState(null)
  const navigate = useNavigate()

  function handleSubmit(values) {
    updateRealisateur({ ...values, id: realisateurId })
      .then(() => navigate(`/realisateurs/${realisateurId}`, { replace: true }))
      .catch((err) => setSubmitError(err.message))
  }

  return (
    <Layout showBack>
      {loading && <p className="message">Chargement…</p>}
      {error && <p className="message">Erreur : {error}</p>}
      {!loading && !error && !realisateur && <p className="message">Réalisateur introuvable</p>}

      {!loading && !error && realisateur && (
        <>
          <h1>Modifier « {realisateur.nom} »</h1>
          <RealisateurForm realisateur={realisateur} submitLabel="Enregistrer" error={submitError} onSubmit={handleSubmit} />
        </>
      )}
    </Layout>
  )
}

export default RealisateurEditPage

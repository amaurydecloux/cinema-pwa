import { useState, useEffect } from 'react'
import { API_URL } from '../config'

// Un réalisateur grâce à son id (route getRealisateur). realisateur reste null si l'API répond 404.
export function useRealisateur(id) {
  const [realisateur, setRealisateur] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch(API_URL + '?action=getRealisateur&id=' + id)
      .then((response) => {
        if (response.status === 404) {
          return null // ce réalisateur n'existe pas : la page affichera « Réalisateur introuvable »
        }
        if (!response.ok) {
          throw new Error(`Erreur HTTP ${response.status}`)
        }
        return response.json()
      })
      .then((data) => setRealisateur(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [id]) // [id] = recommencer quand on passe à un autre réalisateur

  return { realisateur, loading, error }
}

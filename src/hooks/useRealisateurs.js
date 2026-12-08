import { useState, useEffect } from 'react'
import { API_URL } from '../config'

// Tous les réalisateurs (route getRealisateurs)
export function useRealisateurs() {
  const [realisateurs, setRealisateurs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch(API_URL + '?action=getRealisateurs')
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Erreur HTTP ${response.status}`)
        }
        return response.json()
      })
      .then((data) => setRealisateurs(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  return { realisateurs, loading, error }
}

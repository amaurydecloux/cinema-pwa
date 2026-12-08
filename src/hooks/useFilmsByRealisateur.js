import { useState, useEffect } from 'react'
import { API_URL } from '../config'

// Les films d'un réalisateur, du plus ancien au plus récent (route getFilmsByRealisateur)
export function useFilmsByRealisateur(id) {
  const [films, setFilms] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch(API_URL + '?action=getFilmsByRealisateur&id=' + id)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Erreur HTTP ${response.status}`)
        }
        return response.json()
      })
      .then((data) => setFilms(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  return { films, loading, error }
}

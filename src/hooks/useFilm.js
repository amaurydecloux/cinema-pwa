import { useState, useEffect } from 'react'
import { API_URL } from '../config'

// Un film grâce à son id (route getFilm). film reste null si l'API répond 404.
export function useFilm(id) {
  const [film, setFilm] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch(API_URL + '?action=getFilm&id=' + id)
      .then((response) => {
        if (response.status === 404) {
          return null // ce film n'existe pas : la page affichera « Film introuvable »
        }
        if (!response.ok) {
          throw new Error(`Erreur HTTP ${response.status}`)
        }
        return response.json()
      })
      .then((data) => setFilm(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [id]) // [id] = recommencer chaque fois que l'id change

  return { film, loading, error }
}

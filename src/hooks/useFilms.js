import { useState, useEffect } from 'react'
import { API_URL } from '../config'

// Tous les films (route getFilms), avec le nom du réalisateur
export function useFilms() {
  const [films, setFilms] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch(API_URL + '?action=getFilms')
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Erreur HTTP ${response.status}`)
        }
        return response.json()
      })
      .then((data) => setFilms(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, []) // [] = une seule fois, quand le composant apparaît

  return { films, loading, error }
}

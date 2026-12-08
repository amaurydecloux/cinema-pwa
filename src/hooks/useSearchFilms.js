import { useState, useEffect } from 'react'
import { API_URL } from '../config'

// Films dont le titre ou le nom du réalisateur contient q (route searchFilms)
export function useSearchFilms(q) {
  const [films, setFilms] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    // encodeURIComponent protège les espaces, accents et & dans l'URL (ex. 'céline sciamma')
    fetch(API_URL + '?action=searchFilms&q=' + encodeURIComponent(q))
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Erreur HTTP ${response.status}`)
        }
        return response.json()
      })
      .then((data) => setFilms(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [q]) // [q] = relancer la recherche quand le texte cherché change

  return { films, loading, error }
}

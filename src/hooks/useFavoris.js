import { useState } from 'react'

const STORAGE_KEY = 'cinema-favoris'

// « Ma liste à voir » : les id des films, enregistrés dans le localStorage du navigateur.
// Le localStorage ne stocke que du texte : JSON.stringify pour écrire, JSON.parse pour relire.
export function useFavoris() {
  // Au départ : la liste enregistrée, ou une liste vide la première fois (getItem renvoie alors null)
  const [favoris, setFavoris] = useState(JSON.parse(localStorage.getItem(STORAGE_KEY)) || [])

  function toggleFavori(id) {
    // Déjà dans la liste ? On le retire (filter). Sinon on l'ajoute (copie + nouvel id).
    const newFavoris = favoris.includes(id)
      ? favoris.filter((favoriId) => favoriId !== id)
      : [...favoris, id]

    setFavoris(newFavoris) // met l'écran à jour
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newFavoris)) // garde la liste après fermeture
  }

  return { favoris, toggleFavori }
}

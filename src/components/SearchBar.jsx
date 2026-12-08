import { useState } from 'react'

// Barre de recherche : la recherche part quand on appuie sur Entrée (envoi du formulaire)
function SearchBar({ onSearch }) {
  const [text, setText] = useState('')

  function handleChange(event) {
    setText(event.target.value)
  }

  function handleSubmit(event) {
    event.preventDefault() // empêche le navigateur de recharger la page
    const key = text.trim()
    if (key !== '') {
      onSearch(key)
    }
  }

  return (
    <form className="search-bar" role="search" onSubmit={handleSubmit}>
      <input
        type="search"
        value={text}
        onChange={handleChange}
        placeholder="Titre ou réalisateur…"
        aria-label="Rechercher un film par titre ou par réalisateur"
      />
    </form>
  )
}

export default SearchBar

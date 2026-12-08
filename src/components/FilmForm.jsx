import { useState } from 'react'
import Poster from './Poster'
import { useRealisateurs } from '../hooks/useRealisateurs'

// Formulaire d'un film, partagé par l'ajout et la modification.
// film = valeurs de départ ; onSubmit reçoit les valeurs du formulaire ; error = message de l'API.
function FilmForm({ film, submitLabel, error, onSubmit }) {
  const { realisateurs } = useRealisateurs() // pour la liste déroulante

  // Un seul state pour tous les champs : un objet { titre, annee, … }
  const [values, setValues] = useState({
    titre: film.titre,
    annee: film.annee,
    genre: film.genre,
    realisateur_id: film.realisateur_id ?? '',
    affiche: film.affiche ?? '', // ?? '' : une valeur null de la base devient un champ vide
    synopsis: film.synopsis ?? '',
  })

  // Un seul gestionnaire pour tous les champs : event.target.name dit quel champ a changé
  function handleChange(event) {
    // On crée un NOUVEL objet (copie de values avec ...) au lieu de modifier l'ancien
    setValues({ ...values, [event.target.name]: event.target.value })
  }

  function handleSubmit(event) {
    event.preventDefault() // pas de rechargement de la page
    onSubmit(values)
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      {/* Aperçu de l'affiche : il suit le champ « URL de l'affiche » pendant qu'on tape */}
      <div className="form-preview">
        <Poster film={{ titre: values.titre || 'Aperçu', affiche: values.affiche }} />
      </div>

      <div className="form-fields">
        <label>
          Titre
          <input name="titre" value={values.titre} onChange={handleChange} required />
        </label>

        <div className="form-row">
          <label>
            Année
            <input type="number" name="annee" min="1888" max="2100" value={values.annee} onChange={handleChange} required />
          </label>
          <label>
            Genre
            <input name="genre" value={values.genre} onChange={handleChange} required />
          </label>
        </div>

        <label>
          Réalisateur
          <select name="realisateur_id" value={values.realisateur_id} onChange={handleChange} required>
            <option value="">Choisir…</option>
            {realisateurs.map((realisateur) => (
              <option key={realisateur.id} value={realisateur.id}>{realisateur.nom}</option>
            ))}
          </select>
        </label>

        <label>
          URL de l'affiche (facultatif)
          <input type="url" name="affiche" value={values.affiche} onChange={handleChange} placeholder="https://…" />
        </label>

        <label>
          Synopsis (facultatif)
          <textarea name="synopsis" rows="4" value={values.synopsis} onChange={handleChange} />
        </label>

        {error && <p className="form-error" role="alert">{error}</p>}

        <div className="actions">
          <button type="submit" className="button-primary">{submitLabel}</button>
        </div>
      </div>
    </form>
  )
}

export default FilmForm

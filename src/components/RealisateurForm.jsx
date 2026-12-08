import { useState } from 'react'

// Formulaire d'un réalisateur, partagé par l'ajout et la modification (même principe que FilmForm)
function RealisateurForm({ realisateur, submitLabel, error, onSubmit }) {
  const [values, setValues] = useState({
    nom: realisateur.nom,
    nationalite: realisateur.nationalite ?? '',
    photo: realisateur.photo ?? '',
  })

  function handleChange(event) {
    setValues({ ...values, [event.target.name]: event.target.value })
  }

  function handleSubmit(event) {
    event.preventDefault()
    onSubmit(values)
  }

  return (
    <form className="form form-single" onSubmit={handleSubmit}>
      <div className="form-fields">
        <label>
          Nom
          <input name="nom" value={values.nom} onChange={handleChange} required />
        </label>
        <label>
          Nationalité (facultatif)
          <input name="nationalite" value={values.nationalite} onChange={handleChange} placeholder="Ex. Britannique" />
        </label>
        <label>
          URL de la photo (facultatif)
          <input type="url" name="photo" value={values.photo} onChange={handleChange} placeholder="https://…" />
        </label>

        {error && <p className="form-error" role="alert">{error}</p>}

        <div className="actions">
          <button type="submit" className="button-primary">{submitLabel}</button>
        </div>
      </div>
    </form>
  )
}

export default RealisateurForm

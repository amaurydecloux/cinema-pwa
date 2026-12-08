import Layout from '../components/Layout'

// Ajouter un film (POST addFilm, étape 4)
function FilmAddPage() {
  return (
    <Layout showBack>
      <h1>Ajouter un film</h1>
      <p className="message">Le formulaire (POST addFilm) arrivera à l'étape 4.</p>
    </Layout>
  )
}

export default FilmAddPage

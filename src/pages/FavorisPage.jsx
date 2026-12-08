import Layout from '../components/Layout'

// Ma liste à voir (bonus) : les films dont l'id est enregistré dans le localStorage
function FavorisPage() {
  return (
    <Layout showBack>
      <h1>Ma liste à voir</h1>
      <p className="message">Les films enregistrés (localStorage) arriveront à l'étape 4.</p>
    </Layout>
  )
}

export default FavorisPage

import Sidebar from './Sidebar'
import Header from './Header'

// Structure commune à toutes les pages : la colonne de gauche, la barre du haut, puis le contenu.
// Chaque page affiche son propre Layout : quand on passe à une autre page (ex. du formulaire
// d'ajout à la fiche), la Sidebar est recréée et recharge la liste des réalisateurs.
// Un réalisateur qu'on vient d'ajouter y apparaît donc tout de suite.
function Layout({ showBack, children }) {
  return (
    <div className="app">
      <Sidebar />
      <div className="main">
        <Header showBack={showBack} />
        <main className="content">{children}</main>
      </div>
    </div>
  )
}

export default Layout

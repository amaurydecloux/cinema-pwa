import Sidebar from './Sidebar'
import Header from './Header'

// Structure commune à toutes les pages : la colonne de gauche, la barre du haut, puis le contenu.
// Chaque page affiche son propre Layout : quand on change de page, la Sidebar est recréée
// et recharge donc la liste des réalisateurs (un réalisateur ajouté apparaît tout de suite).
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

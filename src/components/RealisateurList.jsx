import { NavLink } from 'react-router-dom'

// La liste des réalisateurs de la sidebar, chacun avec son nombre de films.
// NavLink = un Link qui reçoit la classe « active » quand on est sur sa page.
function RealisateurList({ realisateurs, films }) {
  return (
    <nav className="realisateur-list" aria-label="Réalisateurs">
      {realisateurs.map((realisateur) => {
        // Donnée dérivée : on compte les films de ce réalisateur dans la liste de tous les films
        const count = films.filter((film) => film.realisateur_id === realisateur.id).length

        return (
          <NavLink key={realisateur.id} to={`/realisateurs/${realisateur.id}`} className="sidebar-link">
            <span className="sidebar-link-name">{realisateur.nom}</span>
            <span className="count">{count}</span>
          </NavLink>
        )
      })}
    </nav>
  )
}

export default RealisateurList

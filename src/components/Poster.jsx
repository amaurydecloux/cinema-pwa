// L'affiche d'un film, ou son titre écrit en grand s'il n'a pas d'affiche
function Poster({ film }) {
  return (
    <div className="poster">
      {film.affiche ? (
        <img src={film.affiche} alt={`Affiche de ${film.titre}`} loading="lazy" />
      ) : (
        <span className="poster-empty">{film.titre}</span>
      )}
    </div>
  )
}

export default Poster

import { Link } from 'react-router-dom'
import { isInEra } from '../eras'

// La frise : un point par film, placé à son année de sortie ; les films d'une même année s'empilent.
// era (facultatif) : seuls les films de cette époque sont des liens ambre, les autres restent gris.
function Timeline({ films, era }) {
  if (films.length === 0) {
    return null
  }

  const years = films.map((film) => film.annee)
  // La frise commence à la décennie du plus ancien film (1950 pour le catalogue, 2000 pour Nolan)
  // et va au moins jusqu'en 2030
  const start = Math.floor(Math.min(...years) / 10) * 10
  const end = Math.max(2030, Math.ceil((Math.max(...years) + 1) / 10) * 10)

  // Position d'une année, en % de la largeur de la frise
  function position(year) {
    return ((year - start) / (end - start)) * 100
  }

  const decades = []
  for (let decade = start; decade < end; decade += 10) {
    decades.push(decade)
  }

  // Pour chaque année, combien de points sont déjà posés : le suivant se met au-dessus
  const stacks = {}
  const points = films.map((film) => {
    const level = stacks[film.annee] || 0
    stacks[film.annee] = level + 1
    return { film, level }
  })
  const highestStack = Math.max(...Object.values(stacks))

  return (
    <section className="timeline-card" aria-labelledby="timeline-title">
      <div className="timeline-head">
        <h2 id="timeline-title">Un point par film, à son année de sortie</h2>
        <p className="timeline-info">Cliquez sur un point pour ouvrir la fiche du film</p>
      </div>
      <div className="timeline-scroll">
        <div className="timeline" style={{ height: 40 + highestStack * 14 }}>
          {decades.map((decade) => (
            // « minor » = 1950, 1970, 1990… : leur année est cachée sur petit écran
            <div key={decade} className={(decade / 10) % 2 === 1 ? 'tick minor' : 'tick'} style={{ left: position(decade) + '%' }}>
              <span>{decade}</span>
            </div>
          ))}

          {points.map(({ film, level }) => {
            const style = { left: position(film.annee) + '%', bottom: 26 + level * 14 }
            const label = `${film.titre} (${film.annee})`

            if (era && !isInEra(film, era)) {
              return <span key={film.id} className="point point-out" style={style} title={label} />
            }
            return <Link key={film.id} to={`/films/${film.id}`} className="point" style={style} title={label} aria-label={label} />
          })}
        </div>
      </div>
    </section>
  )
}

export default Timeline

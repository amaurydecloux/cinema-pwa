// Petites fonctions de mise en forme des textes

// « 1 film », « 3 films »
export function plural(count, word) {
  return count + ' ' + word + (count > 1 ? 's' : '')
}

// « de 1954 à 2023 » (ou « en 2019 » s'il n'y a qu'une année) : à appeler avec au moins un film
export function period(films) {
  const years = films.map((film) => film.annee)
  const first = Math.min(...years)
  const last = Math.max(...years)
  if (first === last) {
    return 'en ' + first
  }
  return 'de ' + first + ' à ' + last
}

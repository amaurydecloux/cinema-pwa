// Les époques du filtre de l'accueil : un nom et les années qu'elles couvrent
export const ERAS = [
  { id: 'toutes', label: 'Toutes', from: 0, to: 9999 },
  { id: 'avant-1970', label: 'Avant 1970', from: 0, to: 1969 },
  { id: '70', label: 'Années 70', from: 1970, to: 1979 },
  { id: '80-90', label: 'Années 80-90', from: 1980, to: 1999 },
  { id: '2000', label: 'Années 2000', from: 2000, to: 2009 },
  { id: '2010', label: 'Depuis 2010', from: 2010, to: 9999 },
]

// Vrai si le film est sorti pendant cette époque
export function isInEra(film, era) {
  return film.annee >= era.from && film.annee <= era.to
}

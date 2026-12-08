import { API_URL } from './config'

// Envoie une requête qui modifie les données (POST, PUT ou DELETE) et renvoie la réponse JSON de l'API.
// Si l'API répond une erreur (400, 404), on lance une Error avec SON message,
// par exemple « Impossible : ce réalisateur a encore des films ».
function send(method, query, data) {
  const options = { method: method }
  if (data) {
    // Même format que « Form encoded » dans Thunder Client :
    // l'API lit $_POST pour un POST, et php://input + parse_str pour un PUT
    options.body = new URLSearchParams(data)
  }

  return fetch(API_URL + query, options).then((response) => {
    // On lit d'abord le JSON (il contient le message), puis on regarde si la réponse était un succès
    return response.json().then((json) => {
      if (!response.ok) {
        throw new Error(json.message)
      }
      return json
    })
  })
}

// ----- Films -----
export function addFilm(film) {
  return send('POST', '?action=addFilm', film) // réponse : { message, id }
}

export function updateFilm(film) {
  return send('PUT', '?action=updateFilm', film) // film doit contenir son id
}

export function deleteFilm(id) {
  return send('DELETE', '?action=deleteFilm&id=' + id)
}

// ----- Réalisateurs -----
export function addRealisateur(realisateur) {
  return send('POST', '?action=addRealisateur', realisateur) // réponse : { message, id }
}

export function updateRealisateur(realisateur) {
  return send('PUT', '?action=updateRealisateur', realisateur)
}

export function deleteRealisateur(id) {
  return send('DELETE', '?action=deleteRealisateur&id=' + id)
}

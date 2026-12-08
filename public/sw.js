// Service worker de la Cinémathèque — écrit à la main, sur le modèle des notes du cours.
// Il se place entre l'application et le réseau : chaque requête de l'app passe par l'événement « fetch ».

// À chaque nouvelle version de l'app, on change le numéro (v1 → v2) :
// l'événement « activate » supprimera alors l'ancien cache.
const CACHE_NAME = 'cinemaCache-v1'

// Fichiers essentiels mis en cache dès l'installation.
// Les fichiers JS/CSS de Vite n'y sont pas : leur nom contient un hash qui change à chaque build
// (ex. index-BPULbkDF.js), on ne peut donc pas les écrire ici. Ils entrent dans le cache « au fil
// de l'eau », la première fois qu'ils sont demandés (voir cacheFirst plus bas).
const APP_FILES = [
  '/index.html',
  '/manifest.json',
  '/favicon.svg',
  '/images/icons/icon-192x192.png',
  '/images/icons/icon-512x512.png',
]

// ----- 1. Installation : on remplit le cache avec les fichiers essentiels -----
self.addEventListener('install', function (event) {
  console.log('[Service Worker] Installation')
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('[Service Worker] Mise en cache des fichiers essentiels')
      return cache.addAll(APP_FILES)
    })
  )
})

// ----- 2. Activation : on supprime les anciens caches et on prend le contrôle des pages ouvertes -----
self.addEventListener('activate', function (event) {
  console.log('[Service Worker] Activation')
  event.waitUntil(
    caches.keys()
      .then((names) => Promise.all(
        names
          .filter((name) => name !== CACHE_NAME)
          .map((name) => {
            console.log('[Service Worker] Suppression de l\'ancien cache :', name)
            return caches.delete(name)
          })
      ))
      .then(() => self.clients.claim())
  )
})

// ----- 3. Chaque requête de l'application passe par ici -----
self.addEventListener('fetch', function (event) {
  const request = event.request

  // POST, PUT, DELETE : jamais de cache, la requête part normalement vers l'API.
  // (On ignore aussi les adresses qui ne sont pas http, comme celles des extensions du navigateur.)
  if (request.method !== 'GET' || !request.url.startsWith('http')) {
    return
  }

  if (request.url.includes('/api.php')) {
    event.respondWith(networkFirst(request)) // les données de l'API
  } else if (request.mode === 'navigate') {
    event.respondWith(pageNetworkFirst(request)) // une adresse de l'app (ex. /films/12)
  } else {
    event.respondWith(cacheFirst(request)) // JS, CSS, icônes, affiches, police
  }
})

// Network First (pour l'API) : d'abord le réseau, pour avoir des données à jour.
// On garde une copie de la réponse ; hors ligne, on renvoie la dernière copie gardée.
function networkFirst(request) {
  return fetch(request)
    .then((response) => {
      const copy = response.clone() // une réponse ne se lit qu'une fois : on la copie pour le cache
      caches.open(CACHE_NAME).then((cache) => cache.put(request, copy))
      return response
    })
    .catch(() => {
      console.log('[Service Worker] Hors ligne, réponse de l\'API prise dans le cache :', request.url)
      return caches.match(request)
    })
}

// Pages : toutes les adresses de l'app reçoivent le même index.html (React Router choisit ensuite la page).
// Réseau d'abord, car index.html change à chaque build ; hors ligne, l'index.html gardé en cache.
function pageNetworkFirst(request) {
  return fetch(request)
    .then((response) => {
      if (response.ok) {
        const copy = response.clone()
        caches.open(CACHE_NAME).then((cache) => cache.put('/index.html', copy))
      }
      return response
    })
    .catch(() => {
      console.log('[Service Worker] Hors ligne, page servie depuis le cache')
      return caches.match('/index.html')
    })
}

// Cache First (le modèle du cours) : d'abord le cache, sinon le réseau… et on garde une copie.
// Parfait pour les fichiers dont le contenu ne change jamais sous le même nom (JS/CSS avec hash, images).
function cacheFirst(request) {
  return caches.match(request).then((resp) => {
    return resp || fetch(request).then((response) => {
      // ok = réponse 200. opaque = image d'un autre site (affiche TMDB) : le navigateur
      // nous cache son statut, mais on peut quand même la garder pour l'afficher hors ligne.
      if (response.ok || response.type === 'opaque') {
        const copy = response.clone()
        caches.open(CACHE_NAME).then((cache) => cache.put(request, copy))
      }
      return response
    })
  })
}

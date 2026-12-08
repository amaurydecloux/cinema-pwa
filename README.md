# Cinémathèque — PWA React

Application web progressive (PWA) qui exploite l'API REST **cinema-api** (PHP + MySQL) : catalogue de films, fiches des films et des réalisateurs, recherche, filtres par époque, frise chronologique, ajout / modification / suppression, liste « à voir » enregistrée sur l'appareil.

Projet d'examen — HEPL, Écriture multimédia (EMMU3), cours « Techniques de développement d'applications web et mobiles ».

> README provisoire : il sera complété à la fin du projet (import de la base, configuration de l'URL de l'API, test de la PWA).

## Prérequis

- [Node.js](https://nodejs.org/) 20.19 ou plus récent (testé avec Node 24)
- [XAMPP](https://www.apachefriends.org/) (Apache + MySQL) avec l'API `cinema-api` dans `C:\xampp\htdocs\cinema-api`

## Installation

```powershell
npm install
```

## Lancement en développement

```powershell
npm run dev
```

Puis ouvrir `http://localhost:5173`. Le service worker n'est **pas** actif dans ce mode (il garderait en cache le code en cours de modification).

## Version PWA (service worker, installation, hors ligne)

```powershell
npm run build
```

```powershell
npm run preview
```

Puis ouvrir `http://localhost:4173` dans Chrome ou Edge : l'icône « Installer » apparaît dans la barre d'adresse.

Vérifications dans les DevTools (F12) → onglet **Application** : *Manifest*, *Service workers* (cocher « Update on reload » pendant le développement), *Cache storage* → `cinemaCache-v1`. Pour tester hors ligne : cocher « Offline » dans *Application → Service workers*, ou arrêter Apache dans XAMPP.

## Régénérer les icônes

Les icônes de `public/images/icons/` sont créées à partir du logo par `scripts/generate-icons.js` :

```powershell
npm run icons
```

## Tester sur un téléphone (même réseau Wi-Fi)

```powershell
npm run preview -- --host
```

Ouvrir sur le téléphone l'adresse « Network » affichée (ex. `http://192.168.1.20:4173`). L'API est appelée à la même adresse IP (voir `src/config.js`). Sur HTTP via une adresse IP, le navigateur refuse le service worker (il exige HTTPS ou `localhost`) : l'application fonctionne et peut être ajoutée à l'écran d'accueil, mais sans mode hors ligne.

## Technologies

React 19, Vite 8, React Router 7, CSS maison, service worker écrit à la main, sharp (génération des icônes).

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

Puis ouvrir `http://localhost:5173`.

## Technologies

React 19, Vite 8, React Router 7, CSS maison.

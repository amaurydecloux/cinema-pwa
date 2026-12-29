# Cinémathèque — PWA React

Application web progressive (PWA) qui exploite l'API REST **cinema-api** (PHP + MySQL) : catalogue de films, fiches des films et des réalisateurs, recherche, filtres par époque, frise chronologique, ajout / modification / suppression, liste « à voir » enregistrée sur l'appareil.

Projet d'examen d'Amaury Decloux — HEPL, Écriture multimédia (EMMU3), cours « Techniques de développement d'applications web et mobiles ».

![Page d'accueil de la Cinémathèque](docs/captures/01-accueil-ordinateur.png)

## Prérequis

- [Node.js](https://nodejs.org/) 20.19 ou plus récent (testé avec Node 24)
- [XAMPP](https://www.apachefriends.org/) (Apache + MySQL, PHP 8)

L'API et la base de données (`cinema.sql`) sont fournies dans le dossier `api/cinema-api` de ce dépôt.

## 1. Installer et lancer l'API

1. Copier le dossier `api/cinema-api` de ce dépôt dans `C:\xampp\htdocs\`, pour obtenir `C:\xampp\htdocs\cinema-api`.
2. Dans le panneau XAMPP, démarrer **Apache** et **MySQL**.
3. Ouvrir <http://localhost/phpmyadmin>, onglet **Importer**, choisir `C:\xampp\htdocs\cinema-api\cinema.sql`, puis **Importer**. Le fichier crée la base `cinema` (16 réalisateurs, 42 films). Si une base `cinema` existe déjà, la supprimer avant.
4. Vérifier : <http://localhost/cinema-api/api.php?action=getFilms> doit afficher du JSON.

La connexion à MySQL (utilisateur `root`, sans mot de passe) se règle dans `cinema-api/db.php`.

## 2. Installer l'application

Dans le dossier `cinema-pwa` :

```powershell
npm install
```

### URL de l'API

Elle est définie à un seul endroit, dans `src/config.js` :

```js
export const API_URL = `http://${window.location.hostname}/cinema-api/api.php`
```

Il n'y a rien à changer si l'API est dans `htdocs/cinema-api` sur la même machine. Sinon, remplacer cette valeur puis relancer `npm run build`.

## 3. Lancer l'application

### Version PWA (à utiliser pour tester le projet)

```powershell
npm run build
```

```powershell
npm run preview
```

Ouvrir <http://localhost:4173> dans Chrome ou Edge. L'icône d'installation apparaît dans la barre d'adresse.

### Version de développement

```powershell
npm run dev
```

Ouvrir <http://localhost:5173>. Le service worker n'est **pas** actif dans ce mode : il garderait en cache le code en cours de modification.

## 4. Vérifier la PWA

Dans les DevTools (F12), onglet **Application** :

- *Manifest* : nom, icônes, couleurs ;
- *Service workers* : `sw.js` activé (cocher « Update on reload » pendant le développement) ;
- *Cache storage* : `cinemaCache-v1`.

Pour tester hors ligne : visiter quelques pages, cocher « Offline » dans *Application → Service workers*, puis recharger. Les pages déjà visitées s'affichent avec leurs données.

## 5. Tester sur un téléphone (même réseau)

```powershell
npm run preview -- --host
```

Ouvrir sur le téléphone l'adresse « Network » affichée. L'API est appelée à la même adresse IP. En HTTP sur une adresse IP, le navigateur refuse le service worker (il exige HTTPS ou `localhost`) : l'application fonctionne et peut être ajoutée à l'écran d'accueil, mais sans mode hors ligne.

## Commandes

| Commande | Rôle |
|---|---|
| `npm run dev` | serveur de développement |
| `npm run build` | version finale dans `dist/` |
| `npm run preview` | sert la version finale |
| `npm run lint` | vérifie le code avec oxlint |
| `npm run icons` | régénère les icônes à partir du logo |

## Organisation du code

```
api/cinema-api/  copie de l'API PHP et de la base (cinema.sql)
public/          manifest.json, sw.js, icônes
scripts/         génération des icônes
src/config.js    URL de l'API
src/api.js       POST, PUT, DELETE
src/hooks/       un hook par endpoint GET + useFavoris (localStorage)
src/components/  petits composants réutilisables
src/pages/       un composant par écran
docs/            conception et captures d'écran
NOTES_IA.md      journal d'utilisation de l'IA
```

## Technologies

React 19, React Router 7, Vite 8, CSS et service worker écrits à la main, sharp (génération des icônes).

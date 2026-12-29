# Projet d'examen — PWA React « Cinémathèque » (HEPL, EMMU3)

Étudiant : Amaury Decloux (3e Écriture multimédia), projet réalisé **seul**. Une UE, deux cours :
- **Cours A — Interfaces de programmation d'applications** (M. Mattioli) : l'API REST PHP/MySQL `cinema-api` (terminée, dossier voisin `C:\xampp\htdocs\cinema-api`, voir son CLAUDE.md).
- **Cours B — Techniques de développement d'applications web et mobiles** (M. Ernotte) : cette PWA React qui exploite l'API.

L'IA est autorisée, mais Amaury doit **pouvoir expliquer chaque ligne à l'oral** : on construit *avec* lui, pas à sa place.

## Mode de travail (IMPORTANT)
- Suivre la méthodologie des consignes : 1. conception → 2. environnement + dépôt → 3. communication avec l'API → 4. interface → 5. PWA et tests → 6. rapports. **Attendre « je valide » avant de passer à l'étape suivante.**
- Avant chaque étape : 2-3 phrases sur ce qu'on fait et pourquoi. Après chaque fichier : expliquer en français simple les lignes importantes, comme pour l'oral.
- Windows, PowerShell, VS Code. Donner les commandes **une par une** (un bloc chacune). Il peut demander à Claude de les lancer.
- Commits Git réguliers, messages clairs en français (faits par Claude). **Amaury pousse lui-même sur GitHub.**
- Tenir à jour `NOTES_IA.md` à chaque étape (ce que l'IA a fait, ce qu'Amaury a vérifié ou modifié) → rubrique « utilisation de l'IA » du rapport.
- Ne pas sur-ingénierer : la solution la plus simple qui satisfait les consignes.
- Commentaires courts en français.

## Consignes du cours B (consignes_projet.pdf)
Obligatoire :
- Utiliser **tous les endpoints GET** de l'API, chacun associé à une vue/fonctionnalité identifiable.
- `manifest.json` correct, service worker enregistré, icônes à toutes les tailles, app installable.
- Responsive : ordinateur, tablette, smartphone.

Conseillé (on le fait) : React, POST/PUT/DELETE, cache via le service worker, gestion des erreurs de l'API, bonne UX (navigation, recherche, filtres, formulaires).

Rendu : code sur GitHub (README d'installation/exécution) + sur Moodle un `.txt` avec l'URL du dépôt et le rapport PDF. Dépôt conseillé **lundi 4 janvier 2027**, limite **lundi 11 janvier 2027 à 23h59**. Oral **lundi 18 janvier 2027** sur le PC d'Amaury (démo + discussion, questions générales possibles).

Rapport PWA : 1) sujet, contexte, objectifs ; 2) schéma relationnel ; 3) doc des endpoints utilisés (URL, paramètres, données renvoyées, exemples de réponses) ; 4) fonctionnalités avec captures d'écran (desktop / tablette / mobile) ; 5) environnement technique ; 6) utilisation de l'IA (outils, tâches, vérifications et adaptations).

Rapport API (Teams, cours A) : présentation, difficultés, structure du code (classes PHP, routes, code en annexe), schéma BDD (tables, requêtes SQL), ressources. Le PDF parle de « routes avec Slim » mais l'API n'utilise pas Slim (comme le projet « Article » du cours) : décrire les routes du `switch` de `api.php`. + zip (code API + `cinema.sql`).

## L'API cinema-api (ne pas modifier son architecture)
- `http://localhost/cinema-api/api.php?action=...` (XAMPP, MySQL root sans mot de passe).
- Base `cinema` : `realisateurs` (id, nom, nationalite, photo — toutes les photos sont NULL) 1—N `films` (id, titre, annee, genre, synopsis, affiche URL TMDB, realisateur_id FK). 16 réalisateurs, 42 films.
- Les GET de films renvoient aussi `realisateur` (nom, via LEFT JOIN).
- POST lit `$_POST` (body form-encoded), PUT lit `php://input` + `parse_str` (form-encoded) → côté React : `body: new URLSearchParams(...)`.
- Statuts : 200, 201 (ajout), 400 (champ manquant, action inconnue, « Impossible : ce réalisateur a encore des films »), 404 (« Film introuvable », « Réalisateur introuvable »). Réponses d'erreur : `{ "message": "..." }`.
- **Seule retouche autorisée** : en-têtes CORS en haut de `api.php` (Allow-Origin, Allow-Methods GET POST PUT DELETE OPTIONS, Allow-Headers Content-Type) + répondre 200 à OPTIONS — à expliquer à Amaury **avant** de le faire (étape 3).

| Action | Méthode | URL / body |
|---|---|---|
| getFilms | GET | `?action=getFilms` |
| getFilm | GET | `?action=getFilm&id=1` |
| getRealisateurs | GET | `?action=getRealisateurs` |
| getRealisateur | GET | `?action=getRealisateur&id=1` |
| getFilmsByRealisateur | GET | `?action=getFilmsByRealisateur&id=1` |
| searchFilms | GET | `?action=searchFilms&q=nolan` (titre OU nom du réalisateur) |
| addFilm / addRealisateur | POST | body : titre, annee, genre, synopsis, affiche, realisateur_id / nom, nationalite, photo |
| updateFilm / updateRealisateur | PUT | body form-encoded avec id |
| deleteFilm / deleteRealisateur | DELETE | `&id=1` |

## Conventions du cours de M. Ernotte (students-app, notes React parties 1-2)
- Projet créé avec `npm create vite@latest . -- --template react` (JavaScript, pas de TypeScript), lancé avec `npm run dev`. Vite 8, React 19, oxlint (règle `react/rules-of-hooks`).
- `src/components/` = petits morceaux réutilisables ; `src/pages/` = écrans complets ; `App.jsx` reste simple (uniquement les routes).
- Composants : `function NomDuComposant({ props }) { ... }` (pas de fonction fléchée), majuscule, `export default` en bas.
- Props déstructurées ; gestionnaires `handleXxx` ; callbacks en props `onXxx` (`<SearchBar onSearch={handleSearch} />`).
- `useState`, jamais de mutation directe ; données dérivées avec `filter()` / `map()` ; listes avec `key={item.id}`.
- Style des notes : 2 espaces, guillemets simples, **pas de point-virgule**, fonctions fléchées seulement pour les callbacks (`.then((data) => ...)`, `.map(...)`). (Le dépôt du prof met des `;` et 4 espaces dans ses composants, ses notes non : on suit les notes.)
- Messages dans les pages : `{loading && <p className="message">Chargement…</p>}`, `{error && <p className="message">Erreur : {error}</p>}`, « … introuvable » si l'élément n'existe pas.
- Hooks **toujours en haut du composant**, jamais après un `return` ni dans un `if`.
- Un hook personnalisé par ressource dans `src/hooks/` (`useFilms`, `useFilm(id)`, `useRealisateurs`, `useRealisateur(id)`, `useFilmsByRealisateur(id)`, `useSearchFilms(q)`), sur le modèle `useStudents.js` : `useState` (données, loading = true, error = null) + `useEffect` avec `fetch(...).then(response => { if (!response.ok) throw new Error(\`Erreur HTTP ${response.status}\`); return response.json() }).then(setData).catch(err => setError(err.message)).finally(() => setLoading(false))`, id ou q dans le tableau de dépendances. URL de base dans une seule constante : `src/config.js`.
- Routage (étape 8 du cours) : `react-router-dom`, `<BrowserRouter>` dans `main.jsx`, `<Routes>/<Route>` dans `App.jsx`, `useParams()` (les paramètres sont des **textes**), `<Link to>`, `useNavigate()` (`navigate(-1)` pour « Retour » via la prop `showBack` de Header ; retour à la liste après ajout/suppression).
- CSS maison dans `src/index.css` avec variables (`--primary`, …) et `className`. Pas de librairie UI, pas de TypeScript, pas de gestionnaire d'état externe.

## PWA (notes « Introduction aux PWA », démo expense_pwa)
- `public/manifest.json` : name, short_name, start_url, `display: "standalone"`, background_color, theme_color, orientation, icons 72, 96, 128, 144, 152, 192, 384, 512 (`public/images/icons/icon-NNNxNNN.png`) + une maskable. `index.html` : `<link rel="manifest">`, `<meta name="theme-color">`, apple-touch-icon.
- Icônes générées à partir du logo (bobine, `public/favicon.svg`) par un petit script relançable.
- `public/sw.js` écrit à la main, style du cours (`self.addEventListener('install' | 'activate' | 'fetch', function (event) {...})`, `console.log('[Service Worker] ...')`) :
  - install : `caches.open('cinemaCache-v1').then((cache) => cache.addAll([...]))` pour les fichiers essentiels ;
  - activate : `self.clients.claim()` + suppression des anciens caches ;
  - fetch : **Cache First** pour les fichiers de l'app (`caches.match(...).then((resp) => resp || fetch(...))`), **Network First** pour `api.php` (copie en cache, dernière version si hors ligne). **Jamais de cache pour POST/PUT/DELETE.** Fichiers du build Vite avec hash → mise en cache au fil de l'eau dans fetch. Navigations hors ligne (ex. `/films/12`) → renvoyer `index.html` en cache.
- Enregistrement dans `main.jsx` : `if ('serviceWorker' in navigator) { navigator.serviceWorker.register('/sw.js').then(...).catch(...) }`.
- Tester avec `npm run build` puis `npm run preview` (pas `npm run dev`). DevTools → Application (Manifest, Service workers, « Update on reload », Cache storage), Network → « Disable cache » + « Offline ». Lighthouse n'a plus d'audit PWA.
- Bonus : favoris « Ma liste à voir » dans `localStorage`.
- Mobile : un service worker exige HTTPS ou `localhost`. Via `http://IP-du-PC` il ne s'enregistre pas → Android : port forwarding de `chrome://inspect` (USB). Question à Amaury : Android ou iPhone ? (pas encore répondu).

## Conception validée (étape 1, le 8 décembre 2026) — détail dans docs/conception.md
- Routes : `/` (HomePage), `/films/:filmId`, `/films/nouveau`, `/films/:filmId/modifier`, `/realisateurs/:realisateurId`, `/realisateurs/nouveau`, `/realisateurs/:realisateurId/modifier`, `/recherche/:q`, `/ma-liste`, `*`.
- Chaque page rend `<Layout showBack?>` (Sidebar + Header + children) : la Sidebar est recréée à chaque navigation → données à jour, menu mobile refermé.
- Sidebar : liens + liste des réalisateurs (getRealisateurs) avec compteur dérivé de getFilms ; menu repliable ☰ sur mobile (state local à la Sidebar).
- Recherche lancée sur Entrée → `/recherche/:q`. Ajout/modif = deux pages qui partagent `FilmForm` / `RealisateurForm`. Cartes = liens vers la fiche ; Modifier/Supprimer sur la fiche (`confirm()`).
- GET via hooks ; POST/PUT/DELETE via `src/api.js`. Succès → `navigate` ; erreur 400/404 → message de l'API affiché dans la page.
- Favoris : étoile sur la fiche film + page Ma liste, pas de compteur dans la sidebar.
- Frise (`Timeline`) réutilisée sur la fiche réalisateur, ses points sont des `<Link>`.
- Breakpoints repris de cinema-api/style.css : < 760 px mobile, 760–1100 tablette, > 1100 desktop. Thème noir, accent ambre `#f2b33d`, police Archivo.

## Livrables finaux
README (prérequis XAMPP + Node, import de cinema.sql, lancement de l'API, `npm install`, `npm run dev`, build/preview, URL de l'API), rapport API (Teams) + zip, rapport PWA (Moodle) + `.txt` avec l'URL du dépôt, fiche de préparation à l'oral (REST, CRUD, statuts HTTP, PDO/requêtes préparées, JOIN, clé étrangère, CORS, composants/props/state/hooks, useEffect, fetch/promesses, routing/SPA, manifest, service worker et stratégies de cache, installabilité — avec la ligne de code qui illustre chaque notion).

## Décisions techniques prises en route
- Hooks GET = modèle `useStudents` **exact** (pas de `setLoading(true)` au début de l'effet : oxlint signale `set-state-in-effect`). Seule adaptation : `useFilm` / `useRealisateur` renvoient `null` sur un 404 → la page affiche « … introuvable ». Conséquence connue : en passant d'un réalisateur à un autre (même page), l'ancien reste affiché jusqu'à la réponse suivante.
- Les pages affichent le contenu seulement si `!loading && !error && donnée`.
- Composant `Poster` (affiche ou titre) partagé par `FilmCard` et `FilmPage`. `NavLink` (classe `active`) dans la sidebar ; `end` sur le lien `/`.
- La Sidebar n'est recréée que si on change de *type* de page (pas entre deux fiches réalisateur) → à l'étape 4, fermer le menu mobile explicitement au clic sur un lien.
- CORS ajouté dans `cinema-api/api.php` le 8 décembre 2026 (3 en-têtes + OPTIONS → 200).
- `src/api.js` : `send(method, query, data)` → `fetch` avec `body: new URLSearchParams(data)`, lit le JSON puis `throw new Error(json.message)` si `!response.ok`. Les pages appellent `addFilm(...).then(navigate).catch(setError)`. Après ajout/modif/suppression : `navigate(..., { replace: true })`.
- Formulaires : un `useState` objet + `handleChange` générique (`[event.target.name]`), valeurs `null` → `''`. La page de modification n'affiche le formulaire qu'une fois la donnée chargée.
- `src/eras.js` (ERAS, isInEra) et `src/format.js` (plural, period). Timeline : début = décennie du 1er film, fin ≥ 2030.
- Favoris : `useFavoris` lit le localStorage au départ et écrit dans `toggleFavori` (pas d'effet). Un seul consommateur par écran (fiche film ou /ma-liste).
- Menu mobile : `open` dans la Sidebar, `onClick={handleClose}` sur la div du menu (le clic d'un lien remonte jusqu'à elle).
- Tests de suppression : ne jamais tenter de supprimer une vraie donnée (refusé par le classifieur) → créer des données de test.
- Données de l'API : les `id` sont des nombres en JSON (PHP 8.2 + PDO) → comparer avec `===` côté JS fonctionne, mais `useParams` donne des textes.

## Avancement
- [x] Étape 1 — Conception (validée le 8 décembre 2026)
- [x] Étape 2 — Environnement (validée le 8 décembre 2026). Dépôt GitHub : à créer/pousser par Amaury.
- [x] Étape 3 — Communication avec l'API (validée le 8 décembre 2026).
- [x] Étape 4 — Interface (validée le 8 décembre 2026).
- [ ] Étape 5 — PWA : icônes (`npm run icons`, sharp), manifest.json, sw.js (Network First API, réseau d'abord pour les pages + index.html en secours, Cache First pour le reste), enregistrement si `import.meta.env.PROD`. Testé dans Chrome (build + preview, cache, serveur arrêté). Installée par Amaury dans Edge le 10 décembre 2026 ; hors ligne OK ; iPhone OK (Safari via le partage de connexion, PC en 172.20.10.2). Terminée.

## PWA — points techniques
- Téléphone d'Amaury : **iPhone**. En `http://IP-du-PC:4173` le service worker est refusé (contexte non sécurisé) : app OK + « Sur l'écran d'accueil » OK, mais pas de hors-ligne. Installation + hors-ligne démontrés sur PC (Chrome/Edge, localhost = sécurisé). HTTPS sur iPhone non retenu (tunnel public + mixed content avec l'API en HTTP).
- Le navigateur intégré de l'application Claude bloque les requêtes du service worker vers `localhost:80` → tester la PWA dans le vrai Chrome (outil chrome-devtools) ou laisser Amaury tester.
- L'émulation « Offline » de la page ne coupe pas le service worker : pour tester, arrêter le serveur preview ou cocher Offline dans Application → Service workers.
- Changer `CACHE_NAME` (v1 → v2) à chaque nouvelle version livrée.
- [ ] Étape 6 — Fait : README, copie de l'API dans `api/cinema-api/` (à refaire si `htdocs/cinema-api` change), captures, rapport PWA v1 (`docs/rapport/rapport-pwa.html` → PDF avec Edge headless `--print-to-pdf`). Reste : encadré rouge de la rubrique 6 (Amaury), rapport API + zip Teams, fiche oral, `.txt` avec URL du dépôt.

## Dépannage XAMPP
- 8 décembre 2026 : MySQL refusait de démarrer (`Incorrect file format 'proxies_priv'`, table système Aria abîmée après un arrêt brutal). Réparé en copiant `C:\xampp\mysql\backup\mysql\proxies_priv.MAD/.MAI` dans `data\mysql\` (fichiers abîmés gardés dans `C:\xampp\mysql\backup_proxies_priv_2026-12-08\`). Pour voir l'erreur réelle : `C:\xampp\mysql\bin\mysqld.exe --defaults-file=C:\xampp\mysql\bin\my.ini --standalone --console`.
- Conseil donné à Amaury : toujours cliquer Stop sur MySQL dans XAMPP avant d'éteindre le PC.
- 10 décembre 2026 : `Table 'cinema.realisateurs' doesn't exist in engine` (realisateurs.ibd abîmé lors d'un arrêt brutal le 8/12 à 22h30 ; aucun arrêt propre dans le journal depuis). Fichiers sauvegardés dans `C:\xampp\mysql\backup_cinema_2026-12-10\`, base supprimée et `cinema.sql` réimporté (accord d'Amaury). Symptôme côté PWA : « Unexpected token '<' … is not valid JSON » (l'API renvoie une erreur PHP en HTML) → regarder d'abord la réponse brute de l'API avec curl.
- Toujours lancer npm depuis `C:\xampp\htdocs\cinema-pwa` (sinon ENOENT package.json).
- Le Chrome de l'outil chrome-devtools (contexte isolé) ne permet pas d'installer la PWA ni ne déclenche `beforeinstallprompt` : l'installation se teste dans le Chrome/Edge d'Amaury.

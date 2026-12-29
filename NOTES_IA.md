# Utilisation de l'IA — journal de bord

Ce fichier sert à la rubrique 6 du rapport PWA (« utilisation de l'IA : outils utilisés, tâches réalisées avec leur assistance, vérifications et adaptations effectuées »).

**Outil utilisé :** Claude Code (application de bureau Claude, modèle Claude Opus 5.5), dans le dossier du projet. L'IA lit les fichiers, propose, écrit le code et fait les commits Git ; je valide chaque étape avant de passer à la suivante et je pousse moi-même sur GitHub.

**Règle que je me suis fixée :** l'IA construit avec moi, pas à ma place. Après chaque fichier, elle m'explique les lignes importantes pour que je puisse les défendre à l'oral.

---

## Étape 1 — Conception (8 décembre 2026)

**Ce que l'IA a fait**
- Lu les deux PDF de consignes (Mattioli et Ernotte), le CLAUDE.md et le code de mon API `cinema-api` (api.php, FilmService.php, RealisateurService.php, db.php, cinema.sql) et mon ancien front (index.html, app.js, style.css).
- Cloné le dépôt du cours `rolandernotte/students-app` pour relever les conventions (structure components/pages, style d'écriture).
- Proposé : la liste des vues et des routes, le tableau vue ↔ endpoint, l'arborescence des composants, les croquis de navigation et les wireframes desktop / mobile (→ `docs/conception.md`).
- Signalé : le dépôt du prof s'arrête à la séance 6 (pas encore de router ni de hook) ; ses composants utilisent `;` et 4 espaces alors que les notes non ; le PDF de M. Mattioli parle de Slim alors que mon API n'en utilise pas ; un service worker ne fonctionne pas sur `http://IP-du-PC` (HTTPS ou localhost obligatoire).

**Ce que j'ai vérifié / décidé**
- Validé la conception telle quelle.
- _À compléter : ce que j'ai relu ou vérifié moi-même._

## Étape 2 — Environnement (8 décembre 2026)

**Ce que l'IA a fait** (à ma demande, elle a lancé les commandes elle-même)
- `npm create vite@latest . -- --template react`, `npm install`, `npm install react-router-dom`.
- `git init -b main` et un premier commit avec le modèle Vite **non modifié**, pour qu'on voie dans l'historique ce qui est généré par Vite et ce qui a été écrit ensuite.
- Supprimé les fichiers de démo de Vite (App.css, images, icons.svg).
- Écrit : `main.jsx` (BrowserRouter), `App.jsx` (les 10 routes), `Layout.jsx`, `Sidebar.jsx`, `Header.jsx` (bouton Retour avec `useNavigate`), 10 pages vides qui affichent leur paramètre d'URL (`useParams`), `index.css` (variables reprises de mon ancien style.css), le favicon (la bobine de mon logo), `CLAUDE.md`, ce fichier, `docs/conception.md`, un README provisoire.
- Vérifié : `npm run lint`, `npm run build`, et la navigation entre les routes dans le navigateur.

**Ce que j'ai vérifié / modifié**
- _À compléter : lancer `npm run dev`, cliquer sur les liens de test, essayer le bouton Retour, regarder une adresse inconnue._

## Étape 3 — Communication avec l'API (8 décembre 2026)

**Ce que l'IA a fait**
- Écrit `src/config.js` (une seule constante `API_URL`, qui utilise `window.location.hostname` pour marcher aussi depuis un téléphone).
- Écrit les 6 hooks GET dans `src/hooks/` sur le modèle `useStudents.js` du cours. Seule adaptation : `useFilm` et `useRealisateur` renvoient `null` quand l'API répond 404, pour que la page affiche « … introuvable » comme au cours au lieu de « Erreur HTTP 404 ».
- Première version des hooks avec `setLoading(true)` au début de l'effet → l'outil oxlint du projet a signalé 4 avertissements `set-state-in-effect`. L'IA a retiré ces lignes : les hooks sont redevenus identiques au modèle du cours.
- Branché les hooks : catalogue (HomePage), fiche film, fiche réalisateur + ses films, page de recherche, liste des réalisateurs avec compteur dans la sidebar. Composants `FilmList`, `FilmCard`, `Poster`, `RealisateurList`, `SearchBar`.
- **CORS** : montré l'erreur dans la console du navigateur (« blocked by CORS policy », puis « Response to preflight request doesn't pass access control check » pour le DELETE), expliqué la notion d'origine et la requête OPTIONS, puis ajouté 3 en-têtes et la réponse 200 à OPTIONS en haut de `cinema-api/api.php`. Vérifié ensuite que GET, PUT et DELETE passent depuis `localhost:5173`.
- **Problème rencontré : MySQL en panne.** D'abord figé (connexions acceptées, aucune réponse), puis il refusait de redémarrer depuis le panneau XAMPP. L'IA l'a lancé une fois en mode console pour lire l'erreur : `Fatal error: Can't open and lock privilege tables: Incorrect file format 'proxies_priv'`. Les fichiers de cette table système (base interne `mysql`) étaient abîmés depuis le 4 décembre (arrêt brutal). Réparation : fichiers abîmés mis de côté dans `C:\xampp\mysql\backup_proxies_priv_2026-12-08\`, puis remplacés par la copie d'origine fournie par XAMPP (`C:\xampp\mysql\backup\mysql\proxies_priv.MAD` et `.MAI`). La base `cinema` n'a pas été touchée (42 films, 16 réalisateurs).
- Vérifié dans le navigateur avec les vraies données : 42 affiches au catalogue ; sidebar avec les 16 réalisateurs et leurs compteurs (Spielberg 4, Tarantino 3…) ; fiche « Inception » → lien vers Christopher Nolan → ses 3 films par année, son nom surligné dans la sidebar ; recherche tapée « spielberg » + Entrée → 4 films ; « zzz » → « Aucun film ne correspond » ; `/films/999` → « Film introuvable » ; `/realisateurs/999` → « Réalisateur introuvable ». Onglet Network : les 6 actions GET sont bien appelées (chacune deux fois en développement à cause de StrictMode).

**Ce que j'ai vérifié / modifié**
- _À compléter : refaire le parcours moi-même, et arrêter Apache dans XAMPP pour voir le message « Erreur : Failed to fetch »._

## Étape 4 — Interface (8 décembre 2026)

**Ce que l'IA a fait**
- Accueil : résumé calculé (« 42 films de 16 réalisateurs, de 1954 à 2023 »), filtres par époque (`EraFilter` + `src/eras.js`), frise (`Timeline`) dont les points sont des liens vers les fiches. Le filtrage est une donnée dérivée (`films.filter(...)`), sans nouvel appel à l'API.
- `src/api.js` : une fonction `send()` pour POST / PUT / DELETE (body `URLSearchParams`, comme « Form encoded » dans Thunder Client) qui lance une erreur avec le message de l'API en cas de 400/404, et 6 petites fonctions (`addFilm`, `updateFilm`, `deleteFilm`, …).
- Formulaires `FilmForm` et `RealisateurForm` (un seul `useState` objet, un seul `handleChange`, copie avec `...values`), partagés par les pages d'ajout et de modification. Aperçu de l'affiche en direct.
- Fiches : Modifier, Supprimer (avec `confirm()`), message de l'API si elle refuse ; fiche réalisateur avec initiales, résumé, frise et filmographie.
- Favoris « Ma liste à voir » : hook `useFavoris` (localStorage + JSON), bouton ☆/★ sur la fiche, page `/ma-liste`. Un film supprimé est aussi retiré de la liste.
- Menu ☰ repliable sur téléphone (state `open` dans la Sidebar ; un clic sur un lien du menu le referme). Barre du haut sur deux lignes sur téléphone. Réglages tablette.
- Tests faits dans le navigateur, uniquement avec des données de test créées puis supprimées : ajout d'un film (→ fiche n° 44, compteur de Nolan passé à 4), Ma liste, modification (titre + affiche), suppression (Annuler puis OK) ; ajout / modification d'une réalisatrice de test, ajout d'un film à son nom, **tentative de suppression refusée par l'API avec « Impossible : ce réalisateur a encore des films »**, puis suppression du film et de la réalisatrice. La base est revenue à 42 films / 16 réalisateurs (les prochains id seront 46 et 18, c'est normal avec AUTO_INCREMENT).
- Remarque : l'outil de sécurité de Claude a refusé que l'IA tente de supprimer un vrai réalisateur (Christopher Nolan) pour tester le refus ; le test a été refait avec des données de test.
- Corrections après test : frise qui commençait toujours en 1950 (les films de Nolan étaient hors écran sur téléphone) → elle commence maintenant à la décennie du premier film ; fiche film trop serrée sur tablette → affiche réduite à 200 px.

**Ce que j'ai vérifié / modifié**
- _À compléter : ajouter / modifier / supprimer un film moi-même, essayer de supprimer un réalisateur qui a des films, tester le menu ☰ sur la taille « Mobile » des DevTools._

## Étape 5 — PWA (8 décembre 2026)

**Ce que l'IA a fait**
- Script `scripts/generate-icons.js` (`npm run icons`, avec la bibliothèque sharp) : génère les icônes 72 → 512 px, une icône maskable et l'apple-touch-icon à partir du dessin de la bobine.
- `public/manifest.json` (name, short_name, start_url, display standalone, couleurs, orientation, 9 icônes) ; balises `manifest`, `theme-color` et `apple-touch-icon` dans `index.html`.
- `public/sw.js` écrit à la main : install (fichiers essentiels), activate (suppression des anciens caches + `clients.claim()`), fetch avec 3 cas : API → Network First ; pages de l'app → réseau d'abord avec `index.html` en secours ; autres fichiers (JS/CSS avec hash, icônes, affiches, police) → Cache First avec mise en cache au fil de l'eau. Les POST/PUT/DELETE ne passent jamais par le cache.
- Enregistrement dans `main.jsx`, seulement si `import.meta.env.PROD` (pas en `npm run dev`).
- Tests (build + preview) : service worker enregistré et actif, manifeste valide, 9 icônes en 200. Dans Chrome : après un rechargement, le cache contient les fichiers avec hash, les réponses de l'API visitées et les affiches. **Serveur preview arrêté** : l'app s'ouvre quand même, y compris une fiche jamais visitée (index.html + JS/CSS servis par le cache).
- Problèmes rencontrés : (1) dans le navigateur intégré à l'application Claude, le service worker ne pouvait pas joindre l'API (`ERR_FAILED`) → test refait dans un vrai Chrome, où tout fonctionne : c'était une limite de cet outil, pas du code. (2) La case « Offline » émulée coupe la page mais pas le service worker → pour un vrai test hors ligne, il faut couper le serveur (ou cocher « Offline » dans Application → Service workers).
- Téléphone : iPhone → explication du « contexte sécurisé » (service worker seulement en HTTPS ou sur localhost) et procédure de test via `npm run preview -- --host`.

**10 décembre 2026 — deux problèmes rencontrés en testant**
- `localhost:4173` refusait la connexion : j'avais lancé `npm run build` et `npm run preview` depuis `C:\xampp\htdocs` au lieu de `C:\xampp\htdocs\cinema-pwa` (npm cherche `package.json` dans le dossier courant). L'IA a relancé les commandes dans le bon dossier.
- L'app affichait « Unexpected token '<' … is not valid JSON » : l'API renvoyait une erreur PHP (`Table 'cinema.realisateurs' doesn't exist in engine`). Le journal de MySQL montrait qu'il n'avait plus été arrêté proprement depuis le 8 décembre (crash recovery à chaque démarrage) et le fichier `realisateurs.ibd` était abîmé. Avec mon accord, l'IA a sauvegardé les fichiers de la base (`C:\xampp\mysql\backup_cinema_2026-12-10\`), supprimé la base `cinema` et réimporté `cinema.sql` (16 réalisateurs, 42 films, `CHECK TABLE` OK). Leçon : arrêter MySQL proprement avant d'éteindre le PC (`mysqladmin -u root shutdown` ou Stop dans XAMPP).
- Vérification dans Chrome après réparation : 42 films, service worker actif, critères du manifeste remplis, fichiers avec hash et réponses de l'API dans le cache (capture : `docs/captures/01-accueil-ordinateur.png`). Dans Edge, l'icône « Application disponible » apparaît dans la barre d'adresse.

**Ce que j'ai vérifié / modifié**
- 10 décembre 2026 : application installée dans Edge (icône « Application disponible » de la barre d'adresse) : elle s'ouvre dans sa propre fenêtre avec l'icône de la bobine.
- 10 décembre 2026 : test hors ligne réussi (les pages déjà visitées s'affichent avec leurs données).
- iPhone : `npm run preview -- --host` refusait de démarrer (« Found another Vite preview process for this project ») car un preview tournait déjà dans un autre terminal → l'arrêter d'abord (Ctrl+C). Le PC est relié au partage de connexion de l'iPhone (adresse 172.20.10.2).
- 10 décembre 2026 : test sur iPhone réussi (Safari sur `http://172.20.10.2:4173`, données de l'API chargées, ajout sur l'écran d'accueil). Comme prévu, pas de service worker sur iPhone en HTTP (contexte non sécurisé) : le hors-ligne se démontre sur le PC.

## Étape 6 — Rapports et livrables (à partir du 29 décembre 2026)

**Ce que l'IA a fait** (modèle Claude Opus 5.6)
- README complet : installation de l'API et de la base, lancement, vérification de la PWA, test sur téléphone.
- Copie de l'API et de `cinema.sql` dans `api/cinema-api/`, pour que le projet puisse être lancé à partir du seul dépôt.
- 11 captures d'écran (ordinateur, tablette, smartphone) dans `docs/captures/`.
- Première version du rapport PWA (`docs/rapport/rapport-pwa.html`, exporté en PDF), avec les 6 rubriques des consignes.

**Ce que j'ai vérifié / modifié**
- _À compléter : relecture du rapport et rubrique 6._

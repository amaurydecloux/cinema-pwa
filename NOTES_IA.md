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

## Étape 3 — Communication avec l'API (8 décembre 2026, en cours)

**Ce que l'IA a fait**
- Écrit `src/config.js` (une seule constante `API_URL`, qui utilise `window.location.hostname` pour marcher aussi depuis un téléphone).
- Écrit les 6 hooks GET dans `src/hooks/` sur le modèle `useStudents.js` du cours. Seule adaptation : `useFilm` et `useRealisateur` renvoient `null` quand l'API répond 404, pour que la page affiche « … introuvable » comme au cours au lieu de « Erreur HTTP 404 ».
- Première version des hooks avec `setLoading(true)` au début de l'effet → l'outil oxlint du projet a signalé 4 avertissements `set-state-in-effect`. L'IA a retiré ces lignes : les hooks sont redevenus identiques au modèle du cours.
- Branché les hooks : catalogue (HomePage), fiche film, fiche réalisateur + ses films, page de recherche, liste des réalisateurs avec compteur dans la sidebar. Composants `FilmList`, `FilmCard`, `Poster`, `RealisateurList`, `SearchBar`.
- **CORS** : montré l'erreur dans la console du navigateur (« blocked by CORS policy », puis « Response to preflight request doesn't pass access control check » pour le DELETE), expliqué la notion d'origine et la requête OPTIONS, puis ajouté 3 en-têtes et la réponse 200 à OPTIONS en haut de `cinema-api/api.php`. Vérifié ensuite que GET, PUT et DELETE passent depuis `localhost:5173`.
- Problème rencontré : MySQL (XAMPP) figé depuis son démarrage (connexions acceptées mais aucune réponse, 0,1 s de processeur utilisée) → toutes les requêtes qui touchent la base restent bloquées. Diagnostic fait avec curl et le journal `mysql_error.log`. Il faut redémarrer MySQL dans le panneau XAMPP.

**Ce que j'ai vérifié / modifié**
- _À compléter après le redémarrage de MySQL : catalogue, fiche film, fiche réalisateur, recherche, compteurs, « Film introuvable » sur /films/999, message d'erreur quand Apache est arrêté._

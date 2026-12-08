# Étape 1 — Conception de la PWA « Cinémathèque »

Validée le 8 décembre 2026. Sert aux rubriques 3 (endpoints) et 4 (fonctionnalités) du rapport.

## Sujet

Un catalogue de films et de leurs réalisateurs (16 réalisateurs, 42 films, de 1954 à 2023). L'utilisateur peut parcourir le catalogue, le filtrer par époque, le voir sur une frise chronologique, chercher un film par titre ou par réalisateur, consulter la fiche d'un film ou d'un réalisateur, gérer le catalogue (ajouter, modifier, supprimer) et garder une « liste à voir » sur son appareil.

## 1. Les vues et leurs endpoints

| Vue | Route | Endpoint(s) | Méthode | Dans le code |
|---|---|---|---|---|
| **Catalogue** : grille, filtres par époque, frise | `/` | `getFilms` | GET | `useFilms()` |
| **Liste des réalisateurs** (sidebar, sur toutes les pages) | — | `getRealisateurs` (+ `getFilms` pour les compteurs) | GET | `useRealisateurs()` |
| **Fiche film** | `/films/:filmId` | `getFilm` | GET | `useFilm(id)` |
| **Fiche réalisateur** : en-tête + filmographie | `/realisateurs/:realisateurId` | `getRealisateur` + `getFilmsByRealisateur` | GET | `useRealisateur(id)`, `useFilmsByRealisateur(id)` |
| **Recherche** | `/recherche/:q` | `searchFilms` | GET | `useSearchFilms(q)` |
| Ajouter un film | `/films/nouveau` | `addFilm` (+ `getRealisateurs` pour le menu déroulant) | POST | `api.js` |
| Modifier un film | `/films/:filmId/modifier` | `getFilm` puis `updateFilm` | GET + PUT | `useFilm` + `api.js` |
| Supprimer un film | bouton sur la fiche | `deleteFilm` | DELETE | `api.js` |
| Ajouter un réalisateur | `/realisateurs/nouveau` | `addRealisateur` | POST | `api.js` |
| Modifier un réalisateur | `/realisateurs/:realisateurId/modifier` | `getRealisateur` puis `updateRealisateur` | GET + PUT | `useRealisateur` + `api.js` |
| Supprimer un réalisateur | bouton sur la fiche | `deleteRealisateur` (400 s'il a encore des films) | DELETE | `api.js` |
| **Ma liste à voir** (bonus) | `/ma-liste` | `getFilms` filtré par les id du localStorage | GET | `useFilms()` + `useFavoris()` |
| Page introuvable | `*` | — | — | — |

Contrôle de la consigne : les 6 GET ont chacun une vue identifiable ; les 6 POST/PUT/DELETE sont aussi utilisés.

## 2. Arborescence des composants

```
src/
├── main.jsx            <BrowserRouter> autour de <App />, enregistrement du SW
├── App.jsx             uniquement <Routes> / <Route>
├── config.js           API_URL (une seule constante)
├── api.js              fonctions POST / PUT / DELETE
├── eras.js             les époques du filtre (ERAS, isInEra)
├── format.js           plural(), period() pour les textes calculés
├── index.css           variables (--primary, --surface…) reprises de cinema-api/style.css
├── hooks/
│   ├── useFilms.js                 useFilm.js
│   ├── useRealisateurs.js          useRealisateur.js
│   ├── useFilmsByRealisateur.js    useSearchFilms.js
│   └── useFavoris.js               (bonus localStorage)
├── components/
│   ├── Layout.jsx           Sidebar + Header + {children}
│   ├── Sidebar.jsx          logo, bouton ☰ (mobile), liens, RealisateurList
│   ├── RealisateurList.jsx  un <Link> par réalisateur + compteur
│   ├── Header.jsx           ← Retour (prop showBack), SearchBar, « Ajouter un film »
│   ├── SearchBar.jsx        formulaire → onSearch
│   ├── EraFilter.jsx        boutons d'époque → onSelect
│   ├── Timeline.jsx         la frise (un point = <Link> vers la fiche)
│   ├── FilmList.jsx         la grille → FilmCard key={film.id}
│   ├── FilmCard.jsx         Poster + infos (toute la carte est un lien)
│   ├── Poster.jsx           affiche, ou titre si pas d'affiche (carte + fiche film)
│   ├── FilmForm.jsx         champs contrôlés + aperçu de l'affiche → onSubmit
│   └── RealisateurForm.jsx
└── pages/
    ├── HomePage.jsx           FilmPage.jsx           RealisateurPage.jsx
    ├── FilmAddPage.jsx        FilmEditPage.jsx       SearchPage.jsx
    ├── RealisateurAddPage.jsx RealisateurEditPage.jsx
    ├── FavorisPage.jsx        NotFoundPage.jsx
public/
├── manifest.json    sw.js    images/icons/icon-72x72.png … icon-512x512.png + maskable
```

## 3. Navigation

```
Sur toutes les pages :  Sidebar [Tous les films · ★ Ma liste · réalisateurs… · + Nouveau réalisateur]
                        Header  [← Retour]  [Titre ou réalisateur… ⏎]  [+ Ajouter un film]

 /  Catalogue ──clic affiche ou point de frise──▶ /films/:id  Fiche film
                                                   ├─ nom du réalisateur ──▶ /realisateurs/:id
                                                   ├─ Modifier ──▶ /films/:id/modifier ──ok──▶ /films/:id
                                                   ├─ Supprimer ──confirm()──▶ /
                                                   └─ ☆ Ajouter à ma liste (localStorage)
 Sidebar ──clic réalisateur──▶ /realisateurs/:id ──clic affiche──▶ /films/:id
                                ├─ Modifier ──▶ /realisateurs/:id/modifier ──ok──▶ /realisateurs/:id
                                └─ Supprimer ──▶ ok : /   |  400 : « Impossible : ce réalisateur a encore des films »
 Header ──Entrée──▶ /recherche/:q ──▶ /films/:id
 Header ──+ Ajouter un film──▶ /films/nouveau ──ok──▶ /films/:nouvelId
 Sidebar ──★ Ma liste──▶ /ma-liste ──▶ /films/:id
```

## 4. Wireframes

Catalogue, ordinateur (> 1100 px) :
```
┌────────────────┬───────────────────────────────────────────────────────────┐
│ ◉ Cinémathèque │ [ Titre ou réalisateur…              ⏎ ]  [+ Ajouter un film]│
│                ├───────────────────────────────────────────────────────────┤
│ Tous les films │ Tous les films                                            │
│ ★ Ma liste     │ 42 films de 16 réalisateurs, de 1954 à 2023               │
│ Réalisateurs   │ [Toutes 42][Avant 1970 6][70 6][80-90 14][2000 5][2010+ 11]│
│ C. Nolan     3 │ ┌ Un point par film, à son année de sortie ────────────┐  │
│ D. Villeneuve 3│ │   •  • •  ••  • •••  ••• •  ••• •  •  ••  •           │  │
│ …              │ │ 1950  1960  1970  1980  1990  2000  2010  2020        │  │
│ + Nouveau      │ └──────────────────────────────────────────────────────┘  │
│   réalisateur  │ ┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐   clic = fiche film│
│                │ │ 2:3 │ │     │ │     │ │     │ │     │                   │
│                │ └─────┘ └─────┘ └─────┘ └─────┘ └─────┘                   │
└────────────────┴───────────────────────────────────────────────────────────┘
```

Fiche film et fiche réalisateur, ordinateur :
```
│ [← Retour] [Recherche…] [+ Film] │      │ (CN)  Christopher Nolan   [Modifier][Supprimer]│
│ ┌────────┐ Inception             │      │       Britannique · 3 films, de 2008 à 2014    │
│ │        │ Christopher Nolan ↗   │      │ ⚠ message de l'API si la suppression est refusée│
│ │affiche │ 2010 · Science-fiction│      │ [ frise de ses films ]                         │
│ │        │ Synopsis complet…     │      │ ┌────┐ ┌────┐ ┌────┐                           │
│ └────────┘ [☆ Ma liste][Modifier][Supprimer]   │ └────┘ └────┘ └────┘                           │
```

Smartphone (< 760 px), menu fermé puis ouvert :
```
┌───────────────────────┐   ┌───────────────────────┐
│ ◉ Cinémathèque      ☰ │   │ ◉ Cinémathèque      ✕ │
│ [Titre ou réal… ⏎][+] │   │ Tous les films        │
│ Tous les films        │   │ ★ Ma liste            │
│ 42 films…             │   │ Christopher Nolan   3 │
│ [Toutes][<1970][70]   │   │ Denis Villeneuve    3 │
│ [80-90][2000][2010+]  │   │ …                     │
│ [frise qui défile →]  │   │ + Nouveau réalisateur │
│ ┌────┐ ┌────┐         │   └───────────────────────┘
│ └────┘ └────┘ 2 col.  │
└───────────────────────┘
```
Tablette (760 à 1100 px) : sidebar visible, époques sur 3 colonnes.

## 5. Choix validés (et pourquoi)

1. **Chaque page affiche `<Layout>`** (et non une seule fois dans App) : la sidebar est recréée à chaque changement de page, donc elle recharge les réalisateurs. Un réalisateur ajouté y apparaît tout de suite, et le menu mobile se referme tout seul.
2. **Recherche lancée sur Entrée** → route `/recherche/:q`, lue avec `useParams` comme au cours. Une requête par recherche, pas une par lettre (sinon il faudrait gérer des réponses qui arrivent dans le désordre).
3. **Ajout et modification = deux pages qui partagent `FilmForm`** : jamais de hook dans un `if` ; la page de modification n'affiche le formulaire qu'une fois le film chargé. Aperçu de l'affiche en direct grâce au `useState` de l'URL.
4. **Les cartes sont des liens vers la fiche** ; Modifier / Supprimer sont sur la fiche, avec `confirm()` avant de supprimer.
5. **GET → hooks ; POST/PUT/DELETE → `api.js`**, appelé dans `handleSubmit` / `handleDelete`. Succès → `navigate` (le résultat se voit) ; erreur 400/404 → message de l'API affiché dans la page.
6. **Favoris** : étoile sur la fiche film + page « Ma liste ». Pas de compteur dans la sidebar (sinon deux composants affichés en même temps devraient partager le même état).
7. **La frise est réutilisée** sur la fiche réalisateur.

// Adresse de l'API (dans le même dossier que cette page)
const API = 'api.php';

// Les éléments de la page dont on a besoin
const recherche = document.getElementById('recherche');
const listeRealisateurs = document.getElementById('listeRealisateurs');
const titrePage = document.getElementById('titrePage');
const resume = document.getElementById('resume');
const epoquesBloc = document.getElementById('epoques');
const frise = document.getElementById('frise');
const friseInfo = document.getElementById('friseInfo');
const grille = document.getElementById('grille');
const fenetre = document.getElementById('fenetre');
const formulaire = document.getElementById('formulaire');
const champRealisateur = document.getElementById('champRealisateur');
const titreFormulaire = document.getElementById('titreFormulaire');
const boutonNouveau = document.getElementById('boutonNouveau');
const boutonEnvoyer = document.getElementById('boutonEnvoyer');
const boutonAnnuler = document.getElementById('boutonAnnuler');
const apercuTexte = document.getElementById('apercuTexte');
const erreurFormulaire = document.getElementById('erreurFormulaire');
const message = document.getElementById('message');


// ===== Ce que l'écran garde en mémoire =====
let realisateurs = [];        // la liste reçue de getRealisateurs
let tousLesFilms = [];        // tous les films (getFilms), pour compter les films de chaque réalisateur
let filmsCharges = [];        // les films affichés en ce moment (tous, un réalisateur ou une recherche)
let realisateurChoisi = '';   // '' = tous les réalisateurs
let epoqueChoisie = 'toutes';

// Les époques du filtre : un nom et les années qu'elles couvrent
const EPOQUES = [
    { id: 'toutes', nom: 'Toutes',       de: 0,    a: 9999 },
    { id: '50-60',  nom: 'Avant 1970',   de: 0,    a: 1969 },
    { id: '70',     nom: 'Années 70',    de: 1970, a: 1979 },
    { id: '80-90',  nom: 'Années 80-90', de: 1980, a: 1999 },
    { id: '2000',   nom: 'Années 2000',  de: 2000, a: 2009 },
    { id: '2010',   nom: 'Depuis 2010',  de: 2010, a: 9999 }
];


// ===== Petits outils =====

// Empêche qu'un texte venant de la base soit lu comme du HTML (ex : un titre contenant <script>)
function echapper(texte){
    return String(texte ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

// « 1 film », « 3 films »
function pluriel(nombre, mot){
    return nombre + ' ' + mot + (nombre > 1 ? 's' : '');
}

function epoqueActuelle(){
    return EPOQUES.find(epoque => epoque.id == epoqueChoisie);
}

function dansEpoque(film, epoque){
    return film.annee >= epoque.de && film.annee <= epoque.a;
}

// Affiche le message renvoyé par l'API en bas de l'écran pendant 4 secondes
let minuteurMessage;
function afficherMessage(texte, ok){
    message.textContent = texte;
    message.className = ok ? 'message visible' : 'message visible erreur';
    clearTimeout(minuteurMessage);
    minuteurMessage = setTimeout(() => message.classList.remove('visible'), 4000);
}


// ===== 1. Les réalisateurs (route getRealisateurs) =====
function chargerRealisateurs(){
    fetch(API + '?action=getRealisateurs')
        .then(r => r.json())
        .then(data => {
            realisateurs = data;

            // La liste déroulante du formulaire
            let options = '<option value="">Choisir…</option>';
            data.forEach(realisateur => {
                options += `<option value="${realisateur.id}">${echapper(realisateur.nom)}</option>`;
            });
            champRealisateur.innerHTML = options;

            afficherRealisateurs();
        })
        .catch(() => afficherMessage("Impossible de charger les réalisateurs", false));
}

// Tous les films, uniquement pour les compteurs de la colonne de gauche (route getFilms)
function chargerCompteurs(){
    fetch(API + '?action=getFilms')
        .then(r => r.json())
        .then(data => {
            tousLesFilms = data;
            afficherRealisateurs();
        })
        .catch(() => afficherMessage("Impossible de compter les films", false));
}

// La colonne de gauche : « Tous les films » puis un bouton par réalisateur, avec son nombre de films
function afficherRealisateurs(){
    let html = boutonRealisateur('', 'Tous les films', tousLesFilms.length);
    realisateurs.forEach(realisateur => {
        const nombre = tousLesFilms.filter(film => film.realisateur_id == realisateur.id).length;
        html += boutonRealisateur(realisateur.id, realisateur.nom, nombre);
    });
    listeRealisateurs.innerHTML = html;
}

function boutonRealisateur(id, nom, nombre){
    // aria-pressed="true" marque le réalisateur choisi (le CSS le passe en blanc)
    const choisi = String(id) == realisateurChoisi ? 'true' : 'false';
    return `<button type="button" class="realisateur" aria-pressed="${choisi}" onclick="choisirRealisateur('${id}')">
                <span>${echapper(nom)}</span><span class="nombre">${nombre}</span>
            </button>`;
}

function choisirRealisateur(id){
    realisateurChoisi = String(id);
    recherche.value = '';   // choisir un réalisateur efface la recherche
    afficherRealisateurs();
    chargerFilms();
}


// ===== 2. Les films : recherche (searchFilms), un réalisateur (getFilmsByRealisateur) ou tous (getFilms) =====
function chargerFilms(){
    const texte = recherche.value.trim();
    let url = API + '?action=getFilms';
    if(texte != ''){
        // encodeURIComponent protège les espaces, accents et caractères spéciaux dans l'URL
        url = API + '?action=searchFilms&q=' + encodeURIComponent(texte);
    } else if(realisateurChoisi != ''){
        url = API + '?action=getFilmsByRealisateur&id=' + realisateurChoisi;
    }

    fetch(url)
        .then(r => r.json())
        .then(data => {
            filmsCharges = data;
            afficherTout();
        })
        .catch(() => {
            grille.innerHTML = '<p class="vide">Impossible de contacter l\'API.</p>';
        });
}

// Redessine toutes les parties de l'écran à partir de filmsCharges
function afficherTout(){
    afficherTitre();
    afficherEpoques();
    afficherFrise();
    afficherGrille();
}

// Le titre et la phrase sous le titre, calculés à partir des films affichés
function afficherTitre(){
    const texte = recherche.value.trim();
    const annees = filmsCharges.map(film => film.annee);
    let periode = '';
    if(annees.length > 0){
        periode = ', de ' + Math.min(...annees) + ' à ' + Math.max(...annees);
    }

    if(texte != ''){
        titrePage.textContent = 'Recherche « ' + texte + ' »';
        resume.textContent = pluriel(filmsCharges.length, 'film') + ' dont le titre ou le réalisateur contient ce texte';
    } else if(realisateurChoisi != ''){
        const realisateur = realisateurs.find(r => r.id == realisateurChoisi);
        titrePage.textContent = realisateur ? realisateur.nom : 'Réalisateur';
        const nationalite = realisateur && realisateur.nationalite ? realisateur.nationalite + ' · ' : '';
        resume.textContent = nationalite + pluriel(filmsCharges.length, 'film') + periode;
    } else {
        titrePage.textContent = 'Tous les films';
        // Set garde chaque valeur une seule fois : on compte les réalisateurs différents
        const nbRealisateurs = new Set(filmsCharges.map(film => film.realisateur_id)).size;
        resume.textContent = pluriel(filmsCharges.length, 'film') + ' de ' + pluriel(nbRealisateurs, 'réalisateur') + periode;
    }
}

// Les cartes « époque » : chacune compte les films affichés qui tombent dans sa période
function afficherEpoques(){
    let html = '';
    EPOQUES.forEach(epoque => {
        const nombre = filmsCharges.filter(film => dansEpoque(film, epoque)).length;
        const choisie = epoque.id == epoqueChoisie ? 'true' : 'false';
        const zero = nombre == 0 ? ' zero' : '';
        html += `<button type="button" class="epoque${zero}" aria-pressed="${choisie}" onclick="choisirEpoque('${epoque.id}')">
                    <span>${epoque.nom}</span><strong>${nombre}</strong>
                 </button>`;
    });
    epoquesBloc.innerHTML = html;
}

function choisirEpoque(id){
    epoqueChoisie = id;
    afficherTout();   // pas besoin de rappeler l'API : on filtre les films déjà reçus
}

// La frise : un point par film, placé à son année ; les films de la même année s'empilent
function afficherFrise(){
    if(filmsCharges.length == 0){
        frise.innerHTML = '';
        friseInfo.textContent = 'Aucun film à placer';
        return;
    }

    const annees = filmsCharges.map(film => film.annee);
    const debut = Math.min(1950, Math.floor(Math.min(...annees) / 10) * 10);
    const fin = 2030;
    // Position d'une année, en % de la largeur de la frise
    const position = annee => (annee - debut) / (fin - debut) * 100;

    let html = '';
    for(let decennie = debut; decennie < fin; decennie += 10){
        // « mineur » = 1950, 1970, 1990… : leur année est cachée sur téléphone, faute de place
        const mineur = (decennie / 10) % 2 == 1 ? ' mineur' : '';
        html += `<div class="repere${mineur}" style="left:${position(decennie)}%"><span>${decennie}</span></div>`;
    }

    const epoque = epoqueActuelle();
    const dejaPoses = {};   // pour chaque année : combien de points sont déjà posés
    filmsCharges.forEach(film => {
        const etage = dejaPoses[film.annee] || 0;
        dejaPoses[film.annee] = etage + 1;
        const style = `left:${position(film.annee)}%; bottom:${26 + etage * 14}px`;
        const nom = echapper(film.titre) + ' (' + film.annee + ')';

        if(dansEpoque(film, epoque)){
            // Un lien vers la carte du film (id="film-12") : un clic fait défiler la page jusqu'à elle
            html += `<a class="point" href="#film-${film.id}" style="${style}" title="${nom}" aria-label="${nom}"></a>`;
        } else {
            html += `<span class="point hors-epoque" style="${style}" title="${nom}"></span>`;
        }
    });
    frise.innerHTML = html;
    // La frise est juste assez haute pour la plus grande pile de points
    const pileMax = Math.max(...Object.values(dejaPoses));
    frise.style.height = (40 + pileMax * 14) + 'px';
    friseInfo.textContent = Math.min(...annees) + ' → ' + Math.max(...annees) + ' · cliquez sur un point pour voir l\'affiche';
}

// La grille d'affiches (seulement les films de l'époque choisie)
function afficherGrille(){
    const films = filmsCharges.filter(film => dansEpoque(film, epoqueActuelle()));

    if(films.length == 0){
        grille.innerHTML = '<p class="vide">Aucun film ne correspond.</p>';
        return;
    }

    let html = '';
    films.forEach(film => {
        // Pas d'affiche ? On écrit le titre et l'année à la place de l'image
        let image = `<div class="sans-affiche">${echapper(film.titre)}<span>${echapper(film.annee)}</span></div>`;
        if(film.affiche){
            image = `<img src="${echapper(film.affiche)}" alt="Affiche de ${echapper(film.titre)}" loading="lazy">`;
        }

        html += `
            <article class="carte" id="film-${film.id}">
                <div class="affiche">${image}</div>
                <div class="infos">
                    <h3>${echapper(film.titre)}</h3>
                    <p class="meta">${echapper(film.realisateur)}</p>
                    <p class="meta">${echapper(film.annee)} · ${echapper(film.genre)}</p>
                    <p class="synopsis">${echapper(film.synopsis)}</p>
                    <div class="boutons">
                        <button type="button" onclick="modifierFilm(${film.id})">Modifier</button>
                        <button type="button" class="supprimer" onclick="supprimerFilm(${film.id})">Supprimer</button>
                    </div>
                </div>
            </article>`;
    });
    grille.innerHTML = html;
}


// ===== 3. La fenêtre d'ajout / de modification =====

// L'image de l'aperçu est créée ici : au départ elle n'a pas encore d'adresse
const apercuImage = new Image();
apercuImage.alt = '';
apercuImage.hidden = true;
document.getElementById('apercu').prepend(apercuImage);

// Aperçu de l'affiche pendant qu'on tape l'URL
function afficherApercu(){
    const url = formulaire.elements['affiche'].value.trim();
    apercuImage.hidden = (url == '');
    apercuTexte.hidden = (url != '');
    apercuTexte.textContent = 'L\'affiche apparaîtra ici';
    if(url != ''){
        apercuImage.src = url;
    }
}
// Si l'URL ne mène à aucune image, on le dit
apercuImage.addEventListener('error', function(){
    apercuImage.hidden = true;
    apercuTexte.hidden = false;
    apercuTexte.textContent = 'Aucune image à cette adresse';
});
formulaire.elements['affiche'].addEventListener('input', afficherApercu);

// Remet le formulaire en mode « ajout »
function viderFormulaire(){
    formulaire.reset();
    formulaire.elements['id'].value = '';
    titreFormulaire.textContent = 'Ajouter un film';
    boutonEnvoyer.textContent = 'Ajouter';
    erreurFormulaire.textContent = '';
    afficherApercu();
}

// Bouton « Ajouter un film » : fenêtre vide
boutonNouveau.addEventListener('click', function(){
    viderFormulaire();
    fenetre.showModal();
});

boutonAnnuler.addEventListener('click', function(){
    fenetre.close();
});

// Bouton « Modifier » d'une carte : on récupère le film (route getFilm) et on remplit la fenêtre
function modifierFilm(id){
    fetch(API + '?action=getFilm&id=' + id)
        .then(r => r.json())
        .then(film => {
            viderFormulaire();
            ['id', 'titre', 'annee', 'genre', 'realisateur_id', 'affiche', 'synopsis'].forEach(champ => {
                formulaire.elements[champ].value = film[champ] ?? '';
            });
            titreFormulaire.textContent = 'Modifier « ' + film.titre + ' »';
            boutonEnvoyer.textContent = 'Enregistrer';
            afficherApercu();
            fenetre.showModal();
        })
        .catch(() => afficherMessage("Impossible de charger ce film", false));
}

// Envoi du formulaire : POST addFilm (id vide) ou PUT updateFilm (id rempli)
formulaire.addEventListener('submit', function(e){
    e.preventDefault();   // empêche le rechargement de la page

    // Même format que « Form encoded » dans Thunder Client
    const donnees = new URLSearchParams(new FormData(formulaire));

    let methode = 'POST';
    let action = 'addFilm';
    if(formulaire.elements['id'].value != ''){
        methode = 'PUT';
        action = 'updateFilm';
    }

    let ok;   // true si l'API répond 200 ou 201, false si 400 ou 404
    fetch(API + '?action=' + action, { method: methode, body: donnees })
        .then(r => {
            ok = r.ok;
            return r.json();
        })
        .then(data => {
            if(ok){
                fenetre.close();
                afficherMessage(data.message, true);
                chargerFilms();
                chargerCompteurs();
            } else {
                // L'erreur s'affiche dans la fenêtre, qui reste ouverte pour corriger
                erreurFormulaire.textContent = data.message;
            }
        })
        .catch(() => { erreurFormulaire.textContent = "Impossible de contacter l'API"; });
});


// ===== 4. Supprimer (route deleteFilm), après confirmation =====
function supprimerFilm(id){
    if(!confirm('Supprimer ce film ?')){
        return;
    }

    let ok;
    fetch(API + '?action=deleteFilm&id=' + id, { method: 'DELETE' })
        .then(r => {
            ok = r.ok;
            return r.json();
        })
        .then(data => {
            afficherMessage(data.message, ok);
            chargerFilms();
            chargerCompteurs();
        })
        .catch(() => afficherMessage("Impossible de contacter l'API", false));
}


// ===== 5. La recherche =====
// On attend 300 ms après la dernière touche avant d'appeler l'API
// (sinon on enverrait une requête à chaque lettre tapée)
let minuteurRecherche;
recherche.addEventListener('input', function(){
    realisateurChoisi = '';   // la recherche se fait dans tous les films
    afficherRealisateurs();
    clearTimeout(minuteurRecherche);
    minuteurRecherche = setTimeout(chargerFilms, 300);
});


// ===== Au chargement de la page =====
chargerRealisateurs();
chargerCompteurs();
chargerFilms();

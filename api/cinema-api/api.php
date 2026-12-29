<?php
header('content-type:application/json');

// CORS : la PWA (servie par Vite sur un autre port, donc une autre « origine ») a le droit
// de lire les réponses de l'API et d'utiliser ces méthodes
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Avant un PUT ou un DELETE, le navigateur envoie une requête OPTIONS pour demander la permission :
// on répond 200 tout de suite (sinon elle tomberait sur « Action inconnue » plus bas)
if($_SERVER['REQUEST_METHOD'] == 'OPTIONS'){
    http_response_code(200);
    exit;
}

require_once 'FilmService.php';
require_once 'RealisateurService.php';

$method = $_SERVER['REQUEST_METHOD'];   // GET, POST, PUT ou DELETE
$action = $_GET['action'] ?? null;      // ex : api.php?action=getFilms
$id = $_GET['id'] ?? null;              // ex : api.php?action=getFilm&id=1

// Envoie le statut HTTP + les données en JSON, puis arrête le script
function repondre($statut, $donnees){
    http_response_code($statut);
    echo json_encode($donnees, JSON_UNESCAPED_UNICODE);   // garde les accents lisibles (é au lieu de é)
    exit;
}

// Renvoie le premier champ obligatoire vide ou absent (ou null si tout est rempli)
function champManquant($data, $champs){
    foreach($champs as $champ){
        if(empty($data[$champ])){
            return $champ;
        }
    }
    return null;
}

// Vérifications communes à addFilm et updateFilm
function verifierFilm($data){
    $champ = champManquant($data, ['titre', 'annee', 'genre', 'realisateur_id']);
    if($champ){
        repondre(400, ['message' => "Champ manquant : $champ"]);
    }
    if(!is_numeric($data['annee'])){
        repondre(400, ['message' => "L'année doit être un nombre"]);
    }
    if(!RealisateurService::getOne($data['realisateur_id'])){
        repondre(400, ['message' => "Ce réalisateur n'existe pas"]);
    }
}

switch($method){

    case 'GET':
        if($action == 'getFilms'){
            repondre(200, FilmService::getAll());
        }
        if($action == 'getFilm'){
            $film = FilmService::getOne($id);
            if(!$film){
                repondre(404, ['message' => 'Film introuvable']);
            }
            repondre(200, $film);
        }
        if($action == 'getRealisateurs'){
            repondre(200, RealisateurService::getAll());
        }
        if($action == 'getRealisateur'){
            $realisateur = RealisateurService::getOne($id);
            if(!$realisateur){
                repondre(404, ['message' => 'Réalisateur introuvable']);
            }
            repondre(200, $realisateur);
        }
        if($action == 'getFilmsByRealisateur'){
            if(!RealisateurService::getOne($id)){
                repondre(404, ['message' => 'Réalisateur introuvable']);
            }
            repondre(200, FilmService::getByRealisateur($id));
        }
        if($action == 'searchFilms'){
            $texte = trim($_GET['q'] ?? '');   // ex : api.php?action=searchFilms&q=nolan
            if($texte == ''){
                repondre(400, ['message' => 'Champ manquant : q']);
            }
            repondre(200, FilmService::search($texte));
        }
        break;

    case 'POST':
        // Les champs du formulaire arrivent dans $_POST
        if($action == 'addFilm'){
            verifierFilm($_POST);
            repondre(201, FilmService::add($_POST));
        }
        if($action == 'addRealisateur'){
            if(champManquant($_POST, ['nom'])){
                repondre(400, ['message' => 'Champ manquant : nom']);
            }
            repondre(201, RealisateurService::add($_POST));
        }
        break;

    case 'PUT':
        // PHP ne remplit pas $_POST pour un PUT : on lit le body nous-mêmes
        $raw = file_get_contents('php://input');
        parse_str($raw, $data);

        if($action == 'updateFilm'){
            if(empty($data['id'])){
                repondre(400, ['message' => 'Champ manquant : id']);
            }
            if(!FilmService::getOne($data['id'])){
                repondre(404, ['message' => 'Film introuvable']);
            }
            verifierFilm($data);
            repondre(200, FilmService::update($data));
        }
        if($action == 'updateRealisateur'){
            $champ = champManquant($data, ['id', 'nom']);
            if($champ){
                repondre(400, ['message' => "Champ manquant : $champ"]);
            }
            if(!RealisateurService::getOne($data['id'])){
                repondre(404, ['message' => 'Réalisateur introuvable']);
            }
            repondre(200, RealisateurService::update($data));
        }
        break;

    case 'DELETE':
        if($action == 'deleteFilm'){
            if(!FilmService::getOne($id)){
                repondre(404, ['message' => 'Film introuvable']);
            }
            repondre(200, FilmService::delete($id));
        }
        if($action == 'deleteRealisateur'){
            if(!RealisateurService::getOne($id)){
                repondre(404, ['message' => 'Réalisateur introuvable']);
            }
            // La clé étrangère empêche de supprimer un réalisateur qui a encore des films
            if(count(FilmService::getByRealisateur($id)) > 0){
                repondre(400, ['message' => 'Impossible : ce réalisateur a encore des films']);
            }
            repondre(200, RealisateurService::delete($id));
        }
        break;
}

// Si on arrive ici, aucune action ne correspond à la méthode demandée
repondre(400, ['message' => 'Action inconnue']);

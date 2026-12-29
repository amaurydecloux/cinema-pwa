<?php
require_once 'db.php';

class FilmService {

    // Tous les films, avec le nom du réalisateur (jointure avec la table realisateurs)
    public static function getAll(){
        $db = getDB();
        $sql = "SELECT films.*, realisateurs.nom AS realisateur
                FROM films
                LEFT JOIN realisateurs ON films.realisateur_id = realisateurs.id
                ORDER BY films.id";
        $stmt = $db->prepare($sql);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    // Un seul film grâce à son id (renvoie false si l'id n'existe pas)
    public static function getOne($id){
        $db = getDB();
        $sql = "SELECT films.*, realisateurs.nom AS realisateur
                FROM films
                LEFT JOIN realisateurs ON films.realisateur_id = realisateurs.id
                WHERE films.id = ?";
        $stmt = $db->prepare($sql);
        $stmt->execute([$id]);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    // Bonus : tous les films d'un réalisateur (sert aussi à vérifier avant de supprimer un réalisateur)
    public static function getByRealisateur($id){
        $db = getDB();
        $sql = "SELECT films.*, realisateurs.nom AS realisateur
                FROM films
                LEFT JOIN realisateurs ON films.realisateur_id = realisateurs.id
                WHERE films.realisateur_id = ?
                ORDER BY films.annee";
        $stmt = $db->prepare($sql);
        $stmt->execute([$id]);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    // Recherche : films dont le titre OU le nom du réalisateur contient le texte tapé
    public static function search($texte){
        $db = getDB();
        $sql = "SELECT films.*, realisateurs.nom AS realisateur
                FROM films
                LEFT JOIN realisateurs ON films.realisateur_id = realisateurs.id
                WHERE films.titre LIKE ? OR realisateurs.nom LIKE ?
                ORDER BY films.titre";
        $stmt = $db->prepare($sql);
        $recherche = '%' . $texte . '%';   // % = « n'importe quoi avant / après »
        $stmt->execute([$recherche, $recherche]);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    // Ajouter un film ($data = les champs envoyés dans le body, donc $_POST)
    public static function add($data){
        $db = getDB();
        $sql = "INSERT INTO films (titre, annee, genre, synopsis, affiche, realisateur_id)
                VALUES (?, ?, ?, ?, ?, ?)";
        $stmt = $db->prepare($sql);
        $stmt->execute([
            $data['titre'],
            $data['annee'],
            $data['genre'],
            $data['synopsis'] ?? null,
            $data['affiche'] ?? null,
            $data['realisateur_id']
        ]);
        return ['message' => 'Film ajouté', 'id' => $db->lastInsertId()];
    }

    // Modifier un film ($data contient aussi l'id du film à modifier)
    public static function update($data){
        $db = getDB();
        $sql = "UPDATE films
                SET titre = ?, annee = ?, genre = ?, synopsis = ?, affiche = ?, realisateur_id = ?
                WHERE id = ?";
        $stmt = $db->prepare($sql);
        $stmt->execute([
            $data['titre'],
            $data['annee'],
            $data['genre'],
            $data['synopsis'] ?? null,
            $data['affiche'] ?? null,
            $data['realisateur_id'],
            $data['id']
        ]);
        return ['message' => 'Film modifié'];
    }

    // Supprimer un film grâce à son id
    public static function delete($id){
        $db = getDB();
        $sql = "DELETE FROM films WHERE id = ?";
        $stmt = $db->prepare($sql);
        $stmt->execute([$id]);
        return ['message' => 'Film supprimé'];
    }
}

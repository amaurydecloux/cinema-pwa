<?php
require_once 'db.php';

class RealisateurService {

    // Tous les réalisateurs
    public static function getAll(){
        $db = getDB();
        $sql = "SELECT * FROM realisateurs ORDER BY id";
        $stmt = $db->prepare($sql);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    // Un seul réalisateur grâce à son id (renvoie false si l'id n'existe pas)
    public static function getOne($id){
        $db = getDB();
        $sql = "SELECT * FROM realisateurs WHERE id = ?";
        $stmt = $db->prepare($sql);
        $stmt->execute([$id]);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    // Ajouter un réalisateur ($data = les champs envoyés dans le body, donc $_POST)
    public static function add($data){
        $db = getDB();
        $sql = "INSERT INTO realisateurs (nom, nationalite, photo) VALUES (?, ?, ?)";
        $stmt = $db->prepare($sql);
        $stmt->execute([
            $data['nom'],
            $data['nationalite'] ?? null,
            $data['photo'] ?? null
        ]);
        return ['message' => 'Réalisateur ajouté', 'id' => $db->lastInsertId()];
    }

    // Modifier un réalisateur ($data contient aussi l'id du réalisateur à modifier)
    public static function update($data){
        $db = getDB();
        $sql = "UPDATE realisateurs SET nom = ?, nationalite = ?, photo = ? WHERE id = ?";
        $stmt = $db->prepare($sql);
        $stmt->execute([
            $data['nom'],
            $data['nationalite'] ?? null,
            $data['photo'] ?? null,
            $data['id']
        ]);
        return ['message' => 'Réalisateur modifié'];
    }

    // Supprimer un réalisateur grâce à son id
    // (api.php vérifiera d'abord qu'il n'a plus de films, sinon la clé étrangère bloque)
    public static function delete($id){
        $db = getDB();
        $sql = "DELETE FROM realisateurs WHERE id = ?";
        $stmt = $db->prepare($sql);
        $stmt->execute([$id]);
        return ['message' => 'Réalisateur supprimé'];
    }
}

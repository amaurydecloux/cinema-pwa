<?php
// Connexion à la base de données "cinema" (MySQL de XAMPP : utilisateur root, pas de mot de passe)
function getDB(){
    return new PDO('mysql:host=localhost;dbname=cinema;charset=utf8mb4', 'root', '');
}

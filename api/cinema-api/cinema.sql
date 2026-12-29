-- Base de données du projet API : cinéma (réalisateurs -> films)
-- Relation 1-N : un réalisateur a réalisé plusieurs films

CREATE DATABASE IF NOT EXISTS cinema CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE cinema;

-- Table "un" (comme authors dans le projet Article)
CREATE TABLE realisateurs (
  id INT NOT NULL AUTO_INCREMENT,
  nom VARCHAR(255) NOT NULL,
  nationalite VARCHAR(100) DEFAULT NULL,
  photo VARCHAR(255) DEFAULT NULL,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Table "plusieurs" (comme articles dans le projet Article)
CREATE TABLE films (
  id INT NOT NULL AUTO_INCREMENT,
  titre VARCHAR(255) NOT NULL,
  annee INT DEFAULT NULL,
  genre VARCHAR(100) DEFAULT NULL,
  synopsis TEXT DEFAULT NULL,
  affiche VARCHAR(255) DEFAULT NULL,
  realisateur_id INT DEFAULT NULL,
  PRIMARY KEY (id),
  KEY realisateur_id (realisateur_id),
  CONSTRAINT films_ibfk_1 FOREIGN KEY (realisateur_id) REFERENCES realisateurs (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Données de départ
INSERT INTO realisateurs (id, nom, nationalite, photo) VALUES
(1, 'Christopher Nolan', 'Britannique', NULL),
(2, 'Denis Villeneuve', 'Canadien', NULL),
(3, 'Quentin Tarantino', 'Américain', NULL),
(4, 'Greta Gerwig', 'Américaine', NULL),
(5, 'Steven Spielberg', 'Américain', NULL),
(6, 'Martin Scorsese', 'Américain', NULL),
(7, 'Stanley Kubrick', 'Américain', NULL),
(8, 'Hayao Miyazaki', 'Japonais', NULL),
(9, 'Bong Joon-ho', 'Sud-coréen', NULL),
(10, 'Alfred Hitchcock', 'Britannique', NULL),
(11, 'Francis Ford Coppola', 'Américain', NULL),
(12, 'Ridley Scott', 'Britannique', NULL),
(13, 'James Cameron', 'Canadien', NULL),
(14, 'Robert Zemeckis', 'Américain', NULL),
(15, 'David Fincher', 'Américain', NULL),
(16, 'Sergio Leone', 'Italien', NULL);

INSERT INTO films (titre, annee, genre, synopsis, affiche, realisateur_id) VALUES
('Inception', 2010, 'Science-fiction', 'Un voleur infiltre les rêves de ses cibles pour y implanter une idée.', 'https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg', 1),
('Interstellar', 2014, 'Science-fiction', 'Des astronautes traversent un trou de ver pour trouver une nouvelle planète habitable.', 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg', 1),
('The Dark Knight', 2008, 'Action', 'Batman affronte le Joker, qui sème le chaos à Gotham.', 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg', 1),
('Dune', 2021, 'Science-fiction', 'Paul Atréides arrive sur Arrakis, la planète la plus dangereuse de l''univers.', 'https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg', 2),
('Premier Contact', 2016, 'Science-fiction', 'Une linguiste tente de communiquer avec des extraterrestres arrivés sur Terre.', 'https://image.tmdb.org/t/p/w500/x2FJsf1ElAgr63Y3PNPtJrcmpoe.jpg', 2),
('Blade Runner 2049', 2017, 'Science-fiction', 'Un blade runner découvre un secret capable de bouleverser la société.', 'https://image.tmdb.org/t/p/w500/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg', 2),
('Pulp Fiction', 1994, 'Policier', 'Plusieurs histoires de gangsters de Los Angeles s''entremêlent.', 'https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg', 3),
('Django Unchained', 2012, 'Western', 'Un esclave affranchi part libérer sa femme avec l''aide d''un chasseur de primes.', 'https://image.tmdb.org/t/p/w500/7oWY8VDWW7thTzWh3OKYRkWUlD5.jpg', 3),
('Barbie', 2023, 'Comédie', 'Barbie quitte Barbieland pour découvrir le monde réel.', 'https://image.tmdb.org/t/p/w500/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg', 4),
('Les Filles du docteur March', 2019, 'Drame', 'Le parcours de quatre sœurs pendant la guerre de Sécession.', 'https://image.tmdb.org/t/p/w500/yn5ihODtZ7ofn8pDYfxCmxh8AXI.jpg', 4),
('Les Dents de la mer', 1975, 'Thriller', 'Un requin géant sème la terreur sur les plages d''une station balnéaire.', 'https://image.tmdb.org/t/p/w500/lxM6kqilAdpdhqUl2biYp5frUxE.jpg', 5),
('E.T. l''extra-terrestre', 1982, 'Science-fiction', 'Un petit garçon se lie d''amitié avec un extraterrestre perdu sur Terre.', 'https://image.tmdb.org/t/p/w500/an0nD6uq6byfxXCfk6lQBzdL2J1.jpg', 5),
('Jurassic Park', 1993, 'Aventure', 'Des visiteurs se retrouvent piégés dans un parc peuplé de dinosaures clonés.', 'https://image.tmdb.org/t/p/w500/oU7Oq2kFAAlGqbU4VoAE36g4hoI.jpg', 5),
('Taxi Driver', 1976, 'Drame', 'Un chauffeur de taxi insomniaque sombre peu à peu dans la violence à New York.', 'https://image.tmdb.org/t/p/w500/ekstpH614fwDX8DUln1a2Opz0N8.jpg', 6),
('Les Affranchis', 1990, 'Policier', 'L''ascension et la chute d''un jeune homme au sein de la mafia new-yorkaise.', 'https://image.tmdb.org/t/p/w500/aKuFiU82s5ISJpGZp7YkIr3kCUd.jpg', 6),
('Le Loup de Wall Street', 2013, 'Comédie', 'Un courtier fait fortune en escroquant ses clients, entre excès et démesure.', 'https://image.tmdb.org/t/p/w500/kW9LmvYHAaS9iA0tHmZVq8hQYoq.jpg', 6),
('2001 : l''Odyssée de l''espace', 1968, 'Science-fiction', 'Une mission vers Jupiter tourne mal lorsque l''ordinateur de bord HAL se rebelle.', 'https://image.tmdb.org/t/p/w500/ve72VxNqjGM69Uky4WTo2bK6rfq.jpg', 7),
('Orange mécanique', 1971, 'Drame', 'Un jeune délinquant violent subit un traitement expérimental censé le guérir.', 'https://upload.wikimedia.org/wikipedia/en/7/73/A_Clockwork_Orange_%281971%29.png', 7),
('Shining', 1980, 'Horreur', 'Un écrivain devient gardien d''un hôtel isolé pour l''hiver et sombre dans la folie.', 'https://image.tmdb.org/t/p/w500/xazWoLealQwEgqZ89MLZklLZD3k.jpg', 7),
('Mon voisin Totoro', 1988, 'Animation', 'Deux sœurs installées à la campagne découvrent les esprits de la forêt.', 'https://image.tmdb.org/t/p/w500/rtGDOeG9LzoerkDGZF9dnVeLppL.jpg', 8),
('Princesse Mononoké', 1997, 'Animation', 'Un jeune guerrier se retrouve au cœur d''une guerre entre les hommes et les dieux de la forêt.', 'https://image.tmdb.org/t/p/w500/cMYCDADoLKLbB83g4WnJegaZimC.jpg', 8),
('Le Voyage de Chihiro', 2001, 'Animation', 'Une fillette doit travailler dans des bains pour esprits afin de sauver ses parents.', 'https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg', 8),
('Memories of Murder', 2003, 'Policier', 'Deux inspecteurs enquêtent sur une série de meurtres dans la campagne coréenne.', 'https://upload.wikimedia.org/wikipedia/en/0/01/Salinui-chueok-south-korean-movie-poster-md.jpg', 9),
('Snowpiercer', 2013, 'Science-fiction', 'Les derniers survivants de l''humanité vivent dans un train qui fait le tour d''une Terre gelée.', 'https://upload.wikimedia.org/wikipedia/en/b/b4/Snowpiercer_poster.jpg', 9),
('Parasite', 2019, 'Thriller', 'Une famille pauvre s''infiltre peu à peu au service d''une famille riche.', 'https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg', 9),
('Fenêtre sur cour', 1954, 'Thriller', 'Immobilisé par une jambe cassée, un photographe soupçonne son voisin de meurtre.', 'https://image.tmdb.org/t/p/w500/ILVF0eJxHMddjxeQhswFtpMtqx.jpg', 10),
('Sueurs froides', 1958, 'Thriller', 'Un ancien policier sujet au vertige est chargé de suivre une femme mystérieuse.', 'https://image.tmdb.org/t/p/w500/15uOEfqBNTVtDUT7hGBVCka0rZz.jpg', 10),
('Psychose', 1960, 'Horreur', 'Une secrétaire en fuite s''arrête dans un motel tenu par l''étrange Norman Bates.', 'https://image.tmdb.org/t/p/w500/yz4QVqPx3h1hD1DfqqQkCq3rmxW.jpg', 10),
('Le Parrain', 1972, 'Policier', 'Le chef vieillissant d''une famille mafieuse transmet son empire à son fils cadet.', 'https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg', 11),
('Apocalypse Now', 1979, 'Guerre', 'Pendant la guerre du Viêt Nam, un capitaine remonte un fleuve pour éliminer un colonel devenu incontrôlable.', 'https://image.tmdb.org/t/p/w500/gQB8Y5RCMkv2zwzFHbUJX3kAhvA.jpg', 11),
('Alien, le huitième passager', 1979, 'Science-fiction', 'L''équipage d''un vaisseau spatial est traqué par une créature extraterrestre.', 'https://image.tmdb.org/t/p/w500/vfrQk5IPloGg1v9Rzbh2Eg3VGyM.jpg', 12),
('Gladiator', 2000, 'Action', 'Trahi et réduit en esclavage, un général romain devient gladiateur pour se venger de l''empereur.', 'https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg', 12),
('Terminator 2 : Le Jugement dernier', 1991, 'Action', 'Un cyborg venu du futur doit protéger le jeune John Connor d''un robot redoutable.', 'https://image.tmdb.org/t/p/w500/5M0j0B18abtBI5gi2RhfjjurTqb.jpg', 13),
('Titanic', 1997, 'Drame', 'Une histoire d''amour naît à bord du célèbre paquebot lors de son voyage inaugural.', 'https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg', 13),
('Retour vers le futur', 1985, 'Science-fiction', 'Un adolescent remonte le temps à bord d''une DeLorean et menace sa propre existence.', 'https://image.tmdb.org/t/p/w500/fNOH9f1aA7XRTzl1sAOx9iF553Q.jpg', 14),
('Forrest Gump', 1994, 'Drame', 'Un homme simple et attachant traverse quarante ans d''histoire américaine.', 'https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg', 14),
('Seven', 1995, 'Thriller', 'Deux inspecteurs traquent un tueur en série qui s''inspire des sept péchés capitaux.', 'https://image.tmdb.org/t/p/w500/6yoghtyTpznpBik8EngEmJskVUO.jpg', 15),
('Fight Club', 1999, 'Drame', 'Un employé de bureau insomniaque fonde un club de combat clandestin avec un mystérieux vendeur de savon.', 'https://image.tmdb.org/t/p/w500/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg', 15),
('Le Bon, la Brute et le Truand', 1966, 'Western', 'Trois hommes que tout oppose se disputent un trésor caché en pleine guerre de Sécession.', 'https://image.tmdb.org/t/p/w500/bX2xnavhMYjWDoZp1VM6VnU1xwe.jpg', 16),
('Il était une fois dans l''Ouest', 1968, 'Western', 'Un mystérieux joueur d''harmonica croise la route d''une veuve convoitée par un tueur.', 'https://image.tmdb.org/t/p/w500/qbYgqOczabWNn2XKwgMtVrntD6P.jpg', 16),
('Les Aventuriers de l''arche perdue', 1981, 'Aventure', 'L''archéologue Indiana Jones affronte les nazis pour retrouver l''Arche d''alliance.', 'https://image.tmdb.org/t/p/w500/ceG9VzoRAVGwivFU403Wc3AHRys.jpg', 5),
('Kill Bill : Volume 1', 2003, 'Action', 'Laissée pour morte le jour de son mariage, une ancienne tueuse se lance dans une vengeance sanglante.', 'https://image.tmdb.org/t/p/w500/v7TaX8kXMXs5yFFGR41guUDNcnB.jpg', 3);

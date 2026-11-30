-- =============================================================
-- TaskFlow — TP3 · Partie 2 : jeu de données de test
-- À exécuter après schema.sql : mysql -u root -p taskflow < data.sql
-- Ré-exécutable : vide les tables et remet les compteurs à 1.
-- =============================================================

USE taskflow;

SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE taches;
TRUNCATE TABLE categories;
TRUNCATE TABLE utilisateurs;
SET FOREIGN_KEY_CHECKS = 1;

-- 2 utilisateurs (mots de passe en clair provisoires : ils seront hashés au TP6)
INSERT INTO utilisateurs (nom, email, mot_de_passe, date_creation) VALUES
  ('Nabil Rihani', 'nabil.rihani@taskflow.test', 'a_hasher_au_tp6', '2026-09-01 09:00:00'),
  ('Sara Benali',  'sara.benali@taskflow.test',  'a_hasher_au_tp6', '2026-09-02 10:30:00');

-- 4 catégories (couleurs reprises de src/styles/couleurs.tsx + variantes)
INSERT INTO categories (nom, couleur) VALUES
  ('Design', '#71D2E3'),
  ('Dev',    '#44445A'),
  ('Setup',  '#8B8BA3'),
  ('QA',     '#E3A671');

-- 12 tâches réparties entre les 2 utilisateurs et les 4 catégories
-- categorie_id : 1 = Design, 2 = Dev, 3 = Setup, 4 = QA
INSERT INTO taches (titre, description, terminee, date_creation, utilisateur_id, categorie_id) VALUES
  ('Créer la maquette',         'Maquette Figma des écrans Accueil, Ajouter, Détail et Profil.', TRUE,  '2026-09-03 09:15:00', 1, 1),
  ('Installer Expo',            'Initialiser le projet avec create-expo-app.',                   TRUE,  '2026-09-03 11:00:00', 1, 3),
  ('Composant TacheCard',       'Carte réutilisable pilotée par ses props.',                     TRUE,  '2026-09-04 14:20:00', 1, 2),
  ('Écran d''accueil',          'Liste des tâches avec FlatList.',                               FALSE, '2026-09-05 10:00:00', 1, 2),
  ('Configurer la navigation',  'Tab Navigator + Stack Accueil → Ajouter → Détail.',             FALSE, '2026-09-08 16:45:00', 2, 2),
  ('Préparer la soutenance',    'Slides et démonstration de l''application.',                    FALSE, '2026-09-20 09:00:00', 1, 2),
  ('Tester sur téléphone',      'Vérifier le rendu dans Expo Go sur Android et iOS.',            FALSE, '2026-09-06 15:30:00', 2, 4),
  ('Choisir la palette',        'Valider les couleurs de couleurs.tsx.',                         TRUE,  '2026-09-02 17:00:00', 2, 1),
  ('Installer MySQL',           'Serveur MySQL 8 + client Workbench.',                           TRUE,  '2026-09-10 08:30:00', 2, 3),
  ('Tester les requêtes SQL',   'Valider le fichier requetes.sql du TP3.',                       FALSE, '2026-09-12 13:00:00', 2, 4),
  ('Icônes des onglets',        'Dessiner les icônes Tâches et Profil.',                         FALSE, '2026-09-15 11:10:00', 1, 1),
  ('Rédiger le README',         'Documenter l''installation du projet.',                         FALSE, '2026-09-18 18:00:00', 2, NULL);

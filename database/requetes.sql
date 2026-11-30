-- =============================================================
-- TaskFlow — TP3 · Parties 3 à 5 : les 10 requêtes demandées
-- À exécuter après schema.sql et data.sql :
--   mysql -u root -p taskflow < requetes.sql
-- Attention : les requêtes 8 à 10 modifient la base. Pour repartir
-- d'un état propre, ré-exécuter schema.sql puis data.sql.
-- =============================================================

USE taskflow;

-- -------------------------------------------------------------
-- PARTIE 3 — Requêtes de lecture
-- -------------------------------------------------------------

-- 1. Tâches non terminées, de la plus récente à la plus ancienne
SELECT id, titre, date_creation
FROM taches
WHERE terminee = FALSE
ORDER BY date_creation DESC;

-- 2. Titre de chaque tâche avec le nom de sa catégorie (JOIN)
--    LEFT JOIN pour garder aussi les tâches sans catégorie (categorie = NULL)
SELECT t.titre, c.nom AS categorie
FROM taches t
LEFT JOIN categories c ON t.categorie_id = c.id
ORDER BY t.id;

-- 3. Titre + catégorie + utilisateur propriétaire (double JOIN)
SELECT t.titre, c.nom AS categorie, u.nom AS utilisateur
FROM taches t
JOIN categories   c ON t.categorie_id   = c.id
JOIN utilisateurs u ON t.utilisateur_id = u.id
ORDER BY t.id;

-- 4. Tâches dont le titre contient un mot donné (LIKE) — ici « test »
--    La collation utf8mb4_unicode_ci rend la recherche insensible à la casse et aux accents.
SELECT id, titre
FROM taches
WHERE titre LIKE '%test%';

-- -------------------------------------------------------------
-- PARTIE 4 — Requêtes d'agrégation
-- -------------------------------------------------------------

-- 5. Nombre total de tâches par catégorie (GROUP BY + COUNT)
SELECT c.nom AS categorie, COUNT(t.id) AS nombre_taches
FROM categories c
LEFT JOIN taches t ON t.categorie_id = c.id
GROUP BY c.id, c.nom
ORDER BY nombre_taches DESC;

-- 6. Nombre de tâches par utilisateur
SELECT u.nom AS utilisateur, COUNT(t.id) AS nombre_taches
FROM utilisateurs u
LEFT JOIN taches t ON t.utilisateur_id = u.id
GROUP BY u.id, u.nom
ORDER BY nombre_taches DESC;

-- 7. Catégories ayant strictement plus de 2 tâches (HAVING)
SELECT c.nom, COUNT(*) AS nombre_taches
FROM taches t
JOIN categories c ON t.categorie_id = c.id
GROUP BY c.id, c.nom
HAVING COUNT(*) > 2;

-- -------------------------------------------------------------
-- PARTIE 5 — Mises à jour et suppressions
-- -------------------------------------------------------------

-- 8. Marquer une tâche précise comme terminée (UPDATE)
UPDATE taches
SET terminee = TRUE
WHERE id = 4;                          -- « Écran d'accueil »

SELECT id, titre, terminee FROM taches WHERE id = 4;   -- vérification

-- 9. Supprimer une tâche précise (DELETE), en vérifiant d'abord la cible
SELECT id, titre FROM taches WHERE id = 12;            -- doit renvoyer 1 seule ligne

DELETE FROM taches
WHERE id = 12;                         -- « Rédiger le README »

SELECT COUNT(*) AS reste FROM taches WHERE id = 12;    -- vérification : 0

-- 10. Ajouter une colonne priorite, valeur par défaut 'normale' (ALTER TABLE)
--     MySQL n'accepte pas ADD COLUMN IF NOT EXISTS : cette requête échoue
--     si elle est rejouée sans réinitialiser la base.
ALTER TABLE taches
ADD COLUMN priorite VARCHAR(20) NOT NULL DEFAULT 'normale';

DESCRIBE taches;                       -- vérification de la nouvelle structure

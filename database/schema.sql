-- =============================================================
-- TaskFlow — TP3 · Partie 1 : création de la base et des tables
-- Cible : MySQL 8+  ·  Exécution : mysql -u root -p < schema.sql
-- Le script est ré-exécutable : il supprime puis recrée les tables.
-- =============================================================

CREATE DATABASE IF NOT EXISTS taskflow
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE taskflow;

-- Suppression dans l'ordre inverse des dépendances (taches référence les deux autres)
DROP TABLE IF EXISTS taches;
DROP TABLE IF EXISTS categories;
DROP TABLE IF EXISTS utilisateurs;

-- -------------------------------------------------------------
-- utilisateurs : propriétaires des tâches
-- -------------------------------------------------------------
CREATE TABLE utilisateurs (
  id            INT          NOT NULL AUTO_INCREMENT,
  nom           VARCHAR(100) NOT NULL,
  email         VARCHAR(255) NOT NULL,
  mot_de_passe  VARCHAR(255) NOT NULL,          -- contiendra un hash bcrypt au TP6
  date_creation DATETIME     DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_utilisateurs_email (email)
) ENGINE = InnoDB;

-- -------------------------------------------------------------
-- categories : étiquettes colorées (badge de TacheCard)
-- -------------------------------------------------------------
CREATE TABLE categories (
  id      INT         NOT NULL AUTO_INCREMENT,
  nom     VARCHAR(50) NOT NULL,
  couleur CHAR(7)     NOT NULL DEFAULT '#71D2E3', -- format hexadécimal #RRGGBB
  PRIMARY KEY (id),
  UNIQUE KEY uq_categories_nom (nom)
) ENGINE = InnoDB;

-- -------------------------------------------------------------
-- taches : créée en dernier car elle référence les deux tables ci-dessus
-- -------------------------------------------------------------
CREATE TABLE taches (
  id             INT          NOT NULL AUTO_INCREMENT,
  titre          VARCHAR(200) NOT NULL,
  description    TEXT,
  terminee       BOOLEAN      DEFAULT FALSE,     -- stocké en TINYINT(1)
  date_creation  DATETIME     DEFAULT CURRENT_TIMESTAMP,
  utilisateur_id INT          NOT NULL,
  categorie_id   INT          NULL,              -- une tâche peut ne pas avoir de catégorie
  PRIMARY KEY (id),
  CONSTRAINT fk_taches_utilisateur
    FOREIGN KEY (utilisateur_id) REFERENCES utilisateurs (id)
    ON DELETE CASCADE,                           -- supprimer un utilisateur supprime ses tâches
  CONSTRAINT fk_taches_categorie
    FOREIGN KEY (categorie_id) REFERENCES categories (id)
    ON DELETE SET NULL                           -- supprimer une catégorie garde la tâche
) ENGINE = InnoDB;

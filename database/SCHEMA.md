# Base de données `taskflow` (TP3)

## Schéma relationnel

```
┌──────────────────────────┐                          ┌──────────────────────┐
│ utilisateurs             │                          │ categories           │
├──────────────────────────┤                          ├──────────────────────┤
│ PK id            INT     │                          │ PK id       INT      │
│    nom           VARCHAR │                          │    nom      VARCHAR  │ UNIQUE
│    email         VARCHAR │ UNIQUE                   │    couleur  CHAR(7)  │
│    mot_de_passe  VARCHAR │                          └──────────┬───────────┘
│    date_creation DATETIME│                                     │ 1
└────────────┬─────────────┘                                     │
             │ 1                                                 │
             │            ┌──────────────────────────────┐       │
             │       0..* │ taches                       │ 0..*  │
             └───────────►├──────────────────────────────┤◄──────┘
                          │ PK id             INT        │
                          │    titre          VARCHAR(200)│
                          │    description    TEXT       │
                          │    terminee       BOOLEAN    │ défaut FALSE
                          │    date_creation  DATETIME   │ défaut NOW
                          │ FK utilisateur_id INT NOT NULL│ → utilisateurs.id (ON DELETE CASCADE)
                          │ FK categorie_id   INT NULL   │ → categories.id   (ON DELETE SET NULL)
                          │    priorite       VARCHAR(20)│ ajoutée par requetes.sql (n°10)
                          └──────────────────────────────┘
```

- Un **utilisateur** possède 0 à n tâches ; une tâche appartient à exactement 1 utilisateur.
- Une **catégorie** regroupe 0 à n tâches ; une tâche a 0 ou 1 catégorie.
- Supprimer un utilisateur supprime ses tâches ; supprimer une catégorie laisse ses tâches sans catégorie.

## Fichiers

| Fichier | Rôle |
|---|---|
| `schema.sql` | Crée la base et les 3 tables (ré-exécutable) |
| `data.sql` | Jeu de test : 2 utilisateurs, 4 catégories, 12 tâches |
| `requetes.sql` | Les 10 requêtes du TP3, commentées |
| `resultats_requetes.txt` | Export du résultat de chaque requête |
| `init-db.ps1` | Exécute schema + data et crée le compte MySQL de l'application |
| `.env.example` | Modèle des identifiants (copier en `.env`, non versionné) |

## Installation

```powershell
Copy-Item database\.env.example database\.env   # puis éditer DB_PASSWORD
powershell -ExecutionPolicy Bypass -File database\init-db.ps1
```

Ou à la main, dans un client MySQL :

```bash
mysql -u root -p < database/schema.sql
mysql -u root -p < database/data.sql
mysql -u root -p --table --verbose taskflow < database/requetes.sql
```

## Correspondance avec l'application mobile

| App (TP1-2, `Task`) | Base (`taches`) |
|---|---|
| `title` | `titre` |
| `category` (texte) | `categorie_id` → `categories.nom` |
| `description` | `description` |
| `status` | `terminee` |
| `id` | `id` (généré par MySQL) |

Au TP4, l'API renverra `categorie` (via un JOIN) : renommer les champs du type `Task` en français alignera l'app sur l'API.

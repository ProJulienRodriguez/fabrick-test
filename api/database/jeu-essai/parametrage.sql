-- Jeu d'essai métier du lot L4 (Paramétrage) : données FICTIVES, identifiants à partir de 100.
-- Chargé avant chaque recette ; INSERT … ON CONFLICT DO NOTHING (rejouable).

-- CAMPAGNES : liste des campagnes (Table_CAMPAGNES, Fiche_CAMPAGNES). CAMPAGNE est unique :
-- 2025 est la campagne en cours de la société du jeu du socle ; recréer 2025 est refusé par la base (400).
-- 103 (2026) : campagne préparée à l'avance, sans aucune donnée : dernière ligne de la liste (triée par
-- identifiant), supprimée par « Supprimer (Suppr) — cas nominal » ; le jeu la recrée avant chaque recette.
-- Fiche campagne › OK (F5) : une campagne vide ou à 0 est refusée (« Saisie de la fiche incorrecte. Les
-- champs * sont obligatoires. ») ; 2027, absente du jeu, est acceptée.
INSERT INTO "CAMPAGNES" ("IDCAMPAGNES", "CAMPAGNE", "DATEHEURE_MODIFICATION") VALUES
  (100, 2023, '2023-09-01 08:00:00'),
  (101, 2024, '2024-09-02 08:00:00'),
  (102, 2025, '2025-09-01 08:00:00'),
  (103, 2026, '2025-11-15 10:30:00')
ON CONFLICT DO NOTHING;

-- SYS_CHAMPS_COMPLEMENTS_DEFINITION : champs complémentaires (écran Compléments).
--  100 APPORTEURS « Date d'adhésion » (DATE)  : « OK » avec un nom vide refusé par [COM-R277] ; un nom renseigné accepté.
--  101 APPORTEURS « Zone libre 1 » (TEXTE)    : affiché « (non utilisé) » dans la grille d'origine ; absent des
--      colonnes de GET /api/sys_champs_complements_definition/colonnes?table=APPORTEURS (seule 100 y figure).
--  102 DECLARATION_RECOLTE « Parcelle » (TEXTE, obligatoire, sur toutes les campagnes) : [COM-R113] — tant que la
--      liste des tables par campagne du socle (DEC-29) est vide, ValeurMultiCampagne saisie est gardée.
--  103 DECLARATION_RECOLTE « Rendement visé » (NOMBRE, 0 à 200, 2 décimales).
INSERT INTO "SYS_CHAMPS_COMPLEMENTS_DEFINITION"
  ("IDSYS_CHAMPS_COMPLEMENTS_DEFINITION", "Complement_Numero", "Table_Lie", "Nom_Champ", "Type_Champ", "Obligatoire",
   "Nombre_Caracteres", "Type_Majuscule", "Borne_Min", "Borne_Max", "Nombre_Chiffre_Avant_Virgule",
   "Nombre_Chiffre_Apres_Virgule", "Separateur_Millier", "Choix", "Commentaire", "ReporterValeur",
   "ValeurMultiCampagne", "CodeCorrespondance")
VALUES
  (100, 1, 'APPORTEURS', 'Date d''adhésion', 3, FALSE, 0, 0, '20000101', '20991231', 0, 0, FALSE, '', 'Date d''adhésion fictive', FALSE, FALSE, 'ADH'),
  (101, 2, 'APPORTEURS', 'Zone libre 1', 1, FALSE, 50, 4, '', '', 0, 0, FALSE, '', '', FALSE, FALSE, ''),
  (102, 1, 'DECLARATION_RECOLTE', 'Parcelle', 1, TRUE, 30, 3, '', '', 0, 0, FALSE, '', 'Parcelle principale (fictive)', TRUE, TRUE, 'PARC'),
  (103, 2, 'DECLARATION_RECOLTE', 'Rendement visé', 2, FALSE, 0, 0, '0', '200', 3, 2, TRUE, '', '', FALSE, FALSE, 'REND')
ON CONFLICT DO NOTHING;

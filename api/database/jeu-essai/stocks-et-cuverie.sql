-- Jeu d'essai du lot L16 (Stocks et cuverie). Données fictives, identifiants à partir de 1600 (aucun recouvrement
-- avec les jeux d'essai des autres lots). Sites : 1 (jeu fictif généré).
--
-- Listes du lot (pages générées) : cuves, dépôts, unités de stockages, compteurs alcooliques. Les stocks de produit
-- (STOCKS_PRODUITS 100, 101) et l'inventaire proposé par « Recalcul des stocks » (OPERATIONS_ENTETES 101,
-- « Inventaire de test », IDTYPE_OPERATION = 1) viennent du jeu d'essai d'operations-de-cave.

-- CUVES : une cuve active et une cuve inactive (interrupteur EST_INACTIF de la fiche).
INSERT INTO "CUVES" ("IDCUVES", "CODE", "LIBELLE", "IDSITES_DISTILLERIES", "EST_INACTIF", "DATEHEURE_MODIFICATION")
VALUES
  (1600, 'CUVE-E1', 'Cuve d''essai 1', 1, FALSE, TIMESTAMP '2025-03-01 08:00:00'),
  (1601, 'CUVE-E2', 'Cuve d''essai 2 (inactive)', 1, TRUE, TIMESTAMP '2025-03-01 08:05:00')
ON CONFLICT DO NOTHING;

-- CUVES (suite) : 1 050 cuves fictives du site 1 (1602 à 2651, codes « CV-n » uniques par site, non référencées par
-- d'autres tables). Les scénarios de la liste tournent en parallèle sur la même base :
--  - « Supprimer (Suppr) — cas nominal » supprime la dernière ligne (tri par identifiant : 2651) ;
--  - « Modifier (Ctrl+M) — règle STO-R3 » choisit toutes les lignes (Ctrl+A) et a besoin d'au moins 1 000 lignes
--    pour que la question des 1 000 fiches soit posée, même après une suppression ;
--  - Modifier, Consulter, Garder, Tout Voir et la fiche ont besoin d'au moins une ligne.
INSERT INTO "CUVES" ("IDCUVES", "CODE", "LIBELLE", "IDSITES_DISTILLERIES", "EST_INACTIF", "DATEHEURE_MODIFICATION")
SELECT n, 'CV-' || n, 'Cuve d''essai ' || n, 1, FALSE, TIMESTAMP '2025-03-01 08:10:00'
FROM generate_series(1602, 2651) AS n
ON CONFLICT DO NOTHING;

SELECT setval(pg_get_serial_sequence('"CUVES"', 'IDCUVES'), (SELECT MAX("IDCUVES") FROM "CUVES"));

-- DEPOTS : deux dépôts fictifs (propriétaire et géolocalisation fictifs).
INSERT INTO "DEPOTS" ("IDDEPOTS", "CODE", "LIBELLE", "NOMPROPRIETAIRE", "GEOLOCALISATION", "OBSERVATION", "DATEHEURE_MODIFICATION")
VALUES
  (1600, 'DEP-E1', 'Dépôt d''essai nord', 'Propriétaire fictif A', 'Non renseignée', 'Jeu d''essai', TIMESTAMP '2025-03-01 09:00:00'),
  (1601, 'DEP-E2', 'Dépôt d''essai sud', 'Propriétaire fictif B', 'Non renseignée', 'Jeu d''essai', TIMESTAMP '2025-03-01 09:05:00')
ON CONFLICT DO NOTHING;

-- DEPOTS (suite) : 1 050 dépôts fictifs (1602 à 2651, codes « DP-n » uniques, non référencés par APPORTEURS). Les
-- scénarios de la liste tournent en parallèle sur la même base :
--  - « Supprimer (Suppr) — cas nominal » supprime la dernière ligne (tri par identifiant : 2651) ;
--  - « Modifier (Ctrl+M) — règle STO-R8 » choisit toutes les lignes (Ctrl+A) et a besoin d'au moins 1 000 lignes
--    pour que la question des 1 000 fiches soit posée, même après une suppression ;
--  - Modifier, Consulter, Garder, Tout Voir et la fiche ont besoin d'au moins une ligne.
INSERT INTO "DEPOTS" ("IDDEPOTS", "CODE", "LIBELLE", "NOMPROPRIETAIRE", "GEOLOCALISATION", "OBSERVATION", "DATEHEURE_MODIFICATION")
SELECT n, 'DP-' || n, 'Dépôt d''essai ' || n, 'Propriétaire fictif', 'Non renseignée', 'Jeu d''essai', TIMESTAMP '2025-03-01 09:10:00'
FROM generate_series(1602, 2651) AS n
ON CONFLICT DO NOTHING;

SELECT setval(pg_get_serial_sequence('"DEPOTS"', 'IDDEPOTS'), (SELECT MAX("IDDEPOTS") FROM "DEPOTS"));

-- UNITES_STOCKAGES : deux unités (codes fictifs, uniques).
INSERT INTO "UNITES_STOCKAGES" ("IDUNITES_STOCKAGES", "CODE_UNITE", "LIBELLE", "DATEHEURE_MODIFICATION")
VALUES
  (1600, 'HL-ESSAI', 'Hectolitre (essai)', TIMESTAMP '2025-03-01 10:00:00'),
  (1601, 'KG-ESSAI', 'Kilogramme (essai)', TIMESTAMP '2025-03-01 10:05:00')
ON CONFLICT DO NOTHING;

-- UNITES_STOCKAGES (suite) : 1 050 unités fictives (1602 à 2651, codes « US-n » uniques, non référencées par PRODUITS ni
-- OPERATIONS_LIGNES). Les scénarios de la liste tournent en parallèle sur la même base :
--  - « Supprimer (Suppr) — cas nominal » supprime la dernière ligne (tri par identifiant : 2651) ;
--  - « Modifier (Ctrl+M) — règle STO-R25 » choisit toutes les lignes (Ctrl+A) et a besoin d'au moins 1 000 lignes
--    pour que la question des 1 000 fiches soit posée, même après une suppression ;
--  - Modifier, Consulter, Garder, Tout Voir et la fiche ont besoin d'au moins une ligne.
INSERT INTO "UNITES_STOCKAGES" ("IDUNITES_STOCKAGES", "CODE_UNITE", "LIBELLE", "DATEHEURE_MODIFICATION")
SELECT n, 'US-' || n, 'Unité d''essai ' || n, TIMESTAMP '2025-03-01 10:10:00'
FROM generate_series(1602, 2651) AS n
ON CONFLICT DO NOTHING;

SELECT setval(pg_get_serial_sequence('"UNITES_STOCKAGES"', 'IDUNITES_STOCKAGES'), (SELECT MAX("IDUNITES_STOCKAGES") FROM "UNITES_STOCKAGES"));

-- COMPTEURS_ALCOOL : un compteur du site 1 (numéro fictif, unique par site).
INSERT INTO "COMPTEURS_ALCOOL" ("IDCOMPTEURS_ALCOOL", "IDSITES_DISTILLERIES", "NUM_COMPTEUR", "INDEX_VOLUME", "INDEX_ALCOOL", "PRCT_FREINTE",
  "DATEHEURE_MODIFICATION")
VALUES (1600, 1, 'CPT-1600', 800.000000, 320.000000, 0, TIMESTAMP '2025-03-01 11:00:00')
ON CONFLICT DO NOTHING;

-- COMPTEURS_ALCOOL (suite) : 1 050 compteurs fictifs du site 1 (1601 à 2650, numéros « CE-n », uniques par site, non
-- référencés par d'autres tables). Les scénarios de la liste tournent en parallèle sur la même base :
--  - « Supprimer (Suppr) — cas nominal » supprime la dernière ligne (tri par identifiant : 2650) ;
--  - « Modifier (Ctrl+M) — règle STO-R13 » choisit toutes les lignes (Ctrl+A) et a besoin d'au moins 1 000 lignes
--    pour que la question des 1 000 fiches soit posée, même après une suppression ;
--  - Modifier, Consulter, Garder, Tout Voir et la fiche ont besoin d'au moins une ligne.
INSERT INTO "COMPTEURS_ALCOOL" ("IDCOMPTEURS_ALCOOL", "IDSITES_DISTILLERIES", "NUM_COMPTEUR", "INDEX_VOLUME", "INDEX_ALCOOL", "PRCT_FREINTE",
  "DATEHEURE_MODIFICATION")
SELECT n, 1, 'CE-' || n, 1000 + n, 400 + n / 2, 0, TIMESTAMP '2025-03-01 11:00:00'
FROM generate_series(1601, 2650) AS n
ON CONFLICT DO NOTHING;

SELECT setval(pg_get_serial_sequence('"COMPTEURS_ALCOOL"', 'IDCOMPTEURS_ALCOOL'), (SELECT MAX("IDCOMPTEURS_ALCOOL") FROM "COMPTEURS_ALCOOL"));

-- SYS_PARAMS_DEFINITIONS (table du socle) : deux définitions fictives pour vérifier les contrôles d'écriture appliqués
-- par /api/sys_params_valeurs. Familles, clés et titres fictifs (pas des paramètres de l'origine).
--  1600 « Essai[Stocks] » / « OptionEssai », booléen : « 1 » passe, « 2 » est refusé par [COM-R131].
--  1601 « Essai[Stocks] » / « SeuilEssai », numérique borné 10..20 : « 15 » passe, « 9 » est refusé par [COM-R134],
--       « 21 » par [COM-R135], « douze » par [COM-R132].
INSERT INTO "SYS_PARAMS_DEFINITIONS" ("IDSYS_PARAMS_DEFINITIONS", "Famille", "Clef", "Type_De_Valeur", "Type_De_Parametre",
  "Niveau_De_Deploiement", "Nombre_Decimale", "Titre", "Valeur_Par_Defaut", "Borne_Min", "Borne_Max", "Liste_Valeurs_Possibles",
  "Parametre_Systeme", "Commentaire", "PremierEnregistrementListe", "NumOrdre", "FiltreSupplementaireSiMultiSociete")
VALUES
  (1600, 'Essai[Stocks]', 'OptionEssai', 'B', 'G', 1, 0, 'Option d''essai', '0', '', '', '', FALSE, 'Jeu d''essai', '', 0, ''),
  (1601, 'Essai[Stocks]', 'SeuilEssai', 'N', 'G', 1, 0, 'Seuil d''essai', '15', '10', '20', '', FALSE, 'Jeu d''essai', '', 0, '')
ON CONFLICT DO NOTHING;

-- SYS_PARAMS_VALEURS : une valeur acceptée par définition (liste non vide).
INSERT INTO "SYS_PARAMS_VALEURS" ("IDSYS_PARAMS_VALEURS", "IDSYS_PARAMS_DEFINITIONS", "Utilisateurs", "Campagne", "Valeur", "IDSociete")
VALUES
  (1600, 1600, '', 0, '1', NULL),
  (1601, 1601, '', 0, '15', NULL)
ON CONFLICT DO NOTHING;

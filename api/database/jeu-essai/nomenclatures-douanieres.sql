-- Jeu d'essai du lot L6 « Nomenclatures douanières » : villes et codes postaux fictifs (département 99 inexistant).
-- Table du module : ZCODESPOSTAUX ; les tables des listes de ce lot (FAMILLES_PRODUITS_DOUANES, PRODUITS_DOUANES,
-- NOMENCLATURE_CEE, TYPES_DROITS : module referentiel ; SOUS_ENTREPOSITAIRES ; VITI_RECETTES_DOUANES) sont
-- alimentées plus bas, chacune avec 1 000 lignes fictives (3000 à 3999) pour la question des 1 000 fiches.
--
-- Cas couverts (GET /api/zcodespostaux/par-code-postal, Fiche_VITI_RECETTES_DOUANES, SAI_CODEPOSTAL — Sortie du champ) :
-- - « 99100 » : une seule ville (ESSAI-SUR-LOIRE), sélectionnée d'office ;
-- - « 99110 » : deux villes (ESSAI-LE-HAUT, ESSAI-LE-BAS), la liste s'ouvre sans sélection ;
-- - « 991 » : les trois villes dont le code postal commence par 991 ;
-- - « 99900 » : aucune ville ; code postal vide : aucune ville.
-- Sortie du champ ville (GET /api/zcodespostaux/controle-ville) :
-- - « AUTRE-ESSAI » : référencée, le code postal devient 99200 ;
-- - « VILLE-INCONNUE-ESSAI » : refusée, rien n'est ajouté (bAutoriseVilleSansCP = faux, hypothèse de l'équipe) ;
-- - ville vide : le code postal est vidé.

INSERT INTO "ZCODESPOSTAUX" ("IDZCODESPOSTAUX", "CodePostal", "Ville", "Département", "FlagCommune")
VALUES
  (100, '99100', 'ESSAI-SUR-LOIRE', '99', FALSE),
  (101, '99110', 'ESSAI-LE-HAUT', '99', FALSE),
  (102, '99110', 'ESSAI-LE-BAS', '99', FALSE),
  (103, '99200', 'AUTRE-ESSAI', '99', FALSE)
ON CONFLICT DO NOTHING;

-- Liste des familles produits douanes (Table_FAMILLES_PRODUITS_DOUANES) et sa fiche : trois familles lisibles (100 à
-- 102) et 1 000 familles fictives (identifiants 3000 à 3999, codes « FPD-L6-n »).
-- - 100 et 101 sont utilisées par les produits douanes ci-dessous (100 : produits 100 et 3000 à 3999 ; 101 : produits
--   101 et 102) : leur suppression est refusée par le contrôle de suppression de l'API ;
-- - 102 et 3000 à 3999 ne sont référencées ni par PRODUITS_DOUANES, ni par OPERATIONS_LIGNES, ni par
--   OPERATIONS_LIGNES_SUPPRIMEES : la recette « Supprimer (Suppr) — cas nominal » supprime la dernière ligne de la
--   liste, triée par identifiant (3999), acceptée.
-- - Modifier, Consulter : une ligne choisie ouvre la fiche ; aucune ligne choisie → « Aucune ligne sélectionnée dans
--   la liste en cours » ([NOM-R12], [NOM-R14]) ;
-- - [NOM-R13] : Ctrl+A choisit les 1 003 lignes (borne de 1 000 incluse) → question « Vous avez demandé à passer en
--   modification sur … fiche(s)… » ; une seule ligne choisie : la fiche s'ouvre sans question ;
-- - fiche : code et libellé obligatoires (Controle_Fiche_Local) ; « ESS-VIN » déjà pris : la base refuse le doublon.
INSERT INTO "FAMILLES_PRODUITS_DOUANES" ("IDFAMILLES_PRODUITS_DOUANES", "CODE_FAMILLE", "LIBELLE", "ORDRE_REGIE", "DATEHEURE_MODIFICATION") OVERRIDING SYSTEM VALUE
VALUES
  (100, 'ESS-VIN', 'Vins tranquilles (essai)', 10, '2026-01-05 09:00:00'),
  (101, 'ESS-ALC', 'Alcools et eaux-de-vie (essai)', 20, '2026-01-05 09:05:00'),
  (102, 'ESS-MOU', 'Moûts et jus de raisin (essai)', 30, '2026-01-05 09:10:00')
ON CONFLICT DO NOTHING;

INSERT INTO "FAMILLES_PRODUITS_DOUANES" ("IDFAMILLES_PRODUITS_DOUANES", "CODE_FAMILLE", "LIBELLE", "ORDRE_REGIE", "DATEHEURE_MODIFICATION") OVERRIDING SYSTEM VALUE
SELECT n, 'FPD-L6-' || n, 'Famille produits douanes essai ' || n, 0, TIMESTAMP '2026-01-05 11:00:00'
FROM generate_series(3000, 3999) AS n
ON CONFLICT DO NOTHING;
SELECT setval(pg_get_serial_sequence('"FAMILLES_PRODUITS_DOUANES"', 'IDFAMILLES_PRODUITS_DOUANES'), (SELECT MAX("IDFAMILLES_PRODUITS_DOUANES") FROM "FAMILLES_PRODUITS_DOUANES"));

-- Liste des produits douanes (Table_PRODUITS_DOUANES) et sa fiche : trois produits lisibles (100 à 102) et 1 000
-- produits fictifs (identifiants 3000 à 3999, codes « PD-L6-n »), aucun référencé par PRODUITS, OPERATIONS_LIGNES ni
-- OPERATIONS_LIGNES_SUPPRIMEES (la recette « Supprimer (Suppr) — cas nominal » supprime la dernière ligne, 3999).
-- - 100 : catégorie 1 (matière première), sans type de droit, famille 100 : accepté par Controle_Fiche_Local ;
-- - 101, 102 : catégorie 3 (degré d'alcool visible), avec un type de droit (le premier du jeu fictif), famille 101 :
--   accepté ;
-- - 3000 à 3999 : catégorie 1, sans type de droit, famille 100 (jamais supprimée par la recette) : acceptés.
-- - Modifier, Consulter : une ligne choisie ouvre la fiche ; aucune ligne choisie → « Aucune ligne sélectionnée dans
--   la liste en cours » ([NOM-R27], [NOM-R29]) ;
-- - [NOM-R28] : Ctrl+A choisit les 1 003 lignes (borne de 1 000 incluse) → question « Vous avez demandé à passer en
--   modification sur … fiche(s)… » ; une seule ligne choisie : la fiche s'ouvre sans question ;
-- - fiche, cas refusés : « ESS-MP » déjà pris (la base refuse le doublon) ; catégorie 1 avec un type de droit
--   (« Un produit 'matière première' ne doit pas avoir de type de droit. ») ; catégorie 3 sans type de droit
--   (« Un produit 'alcool' doit avoir un type de droit. ») ; code, libellé ou catégorie vide.
INSERT INTO "PRODUITS_DOUANES" ("IDPRODUITS_DOUANES", "CODE_PRODUIT_DOUANE", "LIBELLE", "ID_CATEGORIE_PRODUIT", "CODE_PRODOUANE", "IDTYPES_DROITS", "DATEHEURE_MODIFICATION", "IDFAMILLES_PRODUITS_DOUANES", "DEGRE") OVERRIDING SYSTEM VALUE
VALUES
  (100, 'ESS-MP', 'Moût de raisin (essai)', 1, 'ESSP100', NULL, '2026-01-06 09:00:00', 100, 0),
  (101, 'ESS-EDV', 'Eau-de-vie de vin (essai)', 3, 'ESSP101', (SELECT MIN("IDTYPES_DROITS") FROM "TYPES_DROITS"), '2026-01-06 09:05:00', 101, 40),
  (102, 'ESS-LIQ', 'Liqueur (essai)', 3, 'ESSP102', (SELECT MIN("IDTYPES_DROITS") FROM "TYPES_DROITS"), '2026-01-06 09:10:00', 101, 18)
ON CONFLICT DO NOTHING;

INSERT INTO "PRODUITS_DOUANES" ("IDPRODUITS_DOUANES", "CODE_PRODUIT_DOUANE", "LIBELLE", "ID_CATEGORIE_PRODUIT", "CODE_PRODOUANE", "IDTYPES_DROITS", "DATEHEURE_MODIFICATION", "IDFAMILLES_PRODUITS_DOUANES", "DEGRE") OVERRIDING SYSTEM VALUE
SELECT n, 'PD-L6-' || n, 'Produit douane essai ' || n, 1, 'PDL6-' || n, NULL, TIMESTAMP '2026-01-06 11:00:00', 100, 0
FROM generate_series(3000, 3999) AS n
ON CONFLICT DO NOTHING;
SELECT setval(pg_get_serial_sequence('"PRODUITS_DOUANES"', 'IDPRODUITS_DOUANES'), (SELECT MAX("IDPRODUITS_DOUANES") FROM "PRODUITS_DOUANES"));

-- Liste des nomenclatures CEE (Table_NOMENCLATURE_CEE) et sa fiche : trois nomenclatures lisibles (100 à 102) et 1 000
-- nomenclatures fictives (identifiants 3000 à 3999, codes « NC-n », 7 caractères), aucune référencée par
-- PRODUITS.IDNOMENCLATURE_CEE (la recette « Supprimer (Suppr) — cas nominal » supprime la dernière ligne, 3999).
-- - Modifier, Consulter : une ligne choisie ouvre la fiche ; aucune ligne choisie → « Aucune ligne sélectionnée dans
--   la liste en cours » ([NOM-R17], [NOM-R19]) ;
-- - [NOM-R18] : Ctrl+A choisit les 1 003 lignes (borne de 1 000 incluse) → question « Vous avez demandé à passer en
--   modification sur … fiche(s)… » ; une seule ligne choisie : la fiche s'ouvre sans question ;
-- - fiche : seul le code est obligatoire (Controle_Fiche_Local) ; « ESS22041 » déjà pris : la base refuse le doublon
--   (CODE unique, 8 caractères au plus ; code stat régional 4 caractères au plus).
INSERT INTO "NOMENCLATURE_CEE" ("IDNOMENCLATURE_CEE", "CODE", "LIBELLE", "CODE_STAT_REGION", "DATEHEURE_MODIFICATION") OVERRIDING SYSTEM VALUE
VALUES
  (100, 'ESS22041', 'Vins tranquilles (essai)', 'E1', '2026-01-05 10:00:00'),
  (101, 'ESS22042', 'Vins mousseux (essai)', 'E2', '2026-01-05 10:05:00'),
  (102, 'ESS22082', 'Vinaigres (essai)', 'E3', '2026-01-05 10:10:00')
ON CONFLICT DO NOTHING;

INSERT INTO "NOMENCLATURE_CEE" ("IDNOMENCLATURE_CEE", "CODE", "LIBELLE", "CODE_STAT_REGION", "DATEHEURE_MODIFICATION") OVERRIDING SYSTEM VALUE
SELECT n, 'NC-' || n, 'Nomenclature CEE essai ' || n, 'E9', TIMESTAMP '2026-01-05 12:00:00'
FROM generate_series(3000, 3999) AS n
ON CONFLICT DO NOTHING;
SELECT setval(pg_get_serial_sequence('"NOMENCLATURE_CEE"', 'IDNOMENCLATURE_CEE'), (SELECT MAX("IDNOMENCLATURE_CEE") FROM "NOMENCLATURE_CEE"));

-- Liste des sous entrepositaires (Table_SOUS_ENTREPOSITAIRES) : un site fictif dédié et 1 000 sous-entrepositaires
-- fictifs (identifiants 3000 à 3999), aucun référencé par OPERATIONS_ENTETES, STOCKS_PRODUITS ni APPORTS.
-- - Modifier, Consulter : une ligne choisie ouvre la fiche ; aucune ligne choisie → « Aucune ligne sélectionnée dans
--   la liste en cours » ([NOM-R2], [NOM-R4]) ;
-- - [NOM-R3] : Ctrl+A choisit les 1 000 lignes (borne incluse) → question « Vous avez demandé à passer en modification
--   sur 1000 fiche(s)… » ;
-- - Supprimer, cas nominal : la dernière ligne (3999) n'est référencée nulle part, la suppression est acceptée.
-- Site 2100 : complet sur le modèle du site 100 d'apporteurs.sql (valeurs fictives masquées), pour rester valide s'il
-- est ouvert par la fiche site apporteur. Code « SITE-ESSAI-2100 » : dans le tri par code, il se range après
-- « SITE-ESSAI-100 » et avant les « ZZ-ESSAI-1000 » à « ZZ-ESSAI-2000 » d'apporteurs.sql ; il n'est donc ni la première
-- ligne (par code ou par identifiant), ni la dernière (qui reste un site ZZ-ESSAI non référencé).
INSERT INTO "SITES_DISTILLERIES" ("IDSITES_DISTILLERIES", "CODE_SITE", "LIBELLE", "CODE_APPORT", "NOM_SITE", "ADRESSE1",
  "CODEPOSTAL", "VILLE", "NUM_ACCISE", "GENERATION_RELOGEMENT_ENTREE", "DATEHEURE_MODIFICATION") OVERRIDING SYSTEM VALUE
VALUES
  (2100, 'SITE-ESSAI-2100', 'Site essai sous entrepositaires', 'AP2100', 'Site fictif 2100', 'Adresse masquée', '99999',
   'Commune d''essai', 'ACCISE-SITE-2100', FALSE, TIMESTAMP '2026-01-07 08:00:00')
ON CONFLICT DO NOTHING;
SELECT setval(pg_get_serial_sequence('"SITES_DISTILLERIES"', 'IDSITES_DISTILLERIES'), (SELECT MAX("IDSITES_DISTILLERIES") FROM "SITES_DISTILLERIES"));

INSERT INTO "SOUS_ENTREPOSITAIRES" ("IDSOUS_ENTREPOSITAIRES", "IDSITES_DISTILLERIES", "CODE_SOUS_ENTREPOSITAIRE", "LIBELLE", "NUM_ACCISE", "DATEHEURE_MODIFICATION", "CodeFRAgrimer") OVERRIDING SYSTEM VALUE
SELECT n, 2100, 'SE-L6-' || n, 'Sous entrepositaire essai ' || n, 'FR0ESS' || n, '2026-01-07 09:00:00', 'ES' || (n % 1000)
FROM generate_series(3000, 3999) AS n
ON CONFLICT DO NOTHING;
SELECT setval(pg_get_serial_sequence('"SOUS_ENTREPOSITAIRES"', 'IDSOUS_ENTREPOSITAIRES'), (SELECT MAX("IDSOUS_ENTREPOSITAIRES") FROM "SOUS_ENTREPOSITAIRES"));

-- Liste des types de droits (Table_TYPES_DROITS) et sa fiche : trois types lisibles (100 à 102) et 1 000 types
-- fictifs (identifiants 3000 à 3999) ; aucun référencé par PRODUITS_DOUANES, OPERATIONS_LIGNES ni
-- OPERATIONS_LIGNES_SUPPRIMEES (les produits douanes ci-dessus prennent le premier type du jeu fictif).
-- - Modifier, Consulter : une ligne choisie ouvre la fiche ; aucune ligne choisie → « Aucune ligne sélectionnée dans
--   la liste en cours » ([NOM-R22], [NOM-R24]) ;
-- - [NOM-R23] : Ctrl+A choisit les 1 003 lignes et plus (borne de 1 000 incluse) → question « Vous avez demandé à
--   passer en modification sur … fiche(s)… » ;
-- - Supprimer, cas nominal : la dernière ligne (3999) n'est référencée nulle part, la suppression est acceptée ;
-- - fiche : code et libellé obligatoires (Controle_Fiche_Local) ; « ESS-TD-VIN » déjà pris : la base refuse le doublon.
INSERT INTO "TYPES_DROITS" ("IDTYPES_DROITS", "CODE_TYPE_DROIT", "LIBELLE", "DROIT_CIRCULATION", "DROIT_SECU", "DATEHEURE_MODIFICATION") OVERRIDING SYSTEM VALUE
VALUES
  (100, 'ESS-TD-VIN', 'Droits vins (essai)', 4.10, 0, '2026-01-08 09:00:00'),
  (101, 'ESS-TD-ALC', 'Droits alcools (essai)', 1800.50, 600.25, '2026-01-08 09:05:00'),
  (102, 'ESS-TD-INT', 'Produits intermédiaires (essai)', 250.00, 50.00, '2026-01-08 09:10:00')
ON CONFLICT DO NOTHING;

INSERT INTO "TYPES_DROITS" ("IDTYPES_DROITS", "CODE_TYPE_DROIT", "LIBELLE", "DROIT_CIRCULATION", "DROIT_SECU", "DATEHEURE_MODIFICATION") OVERRIDING SYSTEM VALUE
SELECT n, 'TD-L6-' || n, 'Type de droit essai ' || n, 0, 0, '2026-01-08 10:00:00'
FROM generate_series(3000, 3999) AS n
ON CONFLICT DO NOTHING;
SELECT setval(pg_get_serial_sequence('"TYPES_DROITS"', 'IDTYPES_DROITS'), (SELECT MAX("IDTYPES_DROITS") FROM "TYPES_DROITS"));

-- Liste des recettes douanes (Table_VITI_RECETTES_DOUANES) et sa fiche : trois recettes lisibles (100 à 102) et 1 000
-- recettes fictives (identifiants 3000 à 3999, codes « RD-L6-n »). Aucune n'est référencée par SITES_DISTILLERIES,
-- VITI_COMMUNES ni APPORT_TRANSFERT (ces tables visent les identifiants 1 et 2 ou 100 à 102 d'autres lots, hors de 3000+
-- ; les trois premières ne sont pas supprimées par la recette : seule la dernière ligne, 3999, l'est).
-- - Modifier, Consulter : une ligne choisie ouvre la fiche ; aucune ligne choisie → « Aucune ligne sélectionnée dans
--   la liste en cours » ([NOM-R7], [NOM-R9]) ;
-- - [NOM-R8] : Ctrl+A choisit les 1 003 lignes (borne de 1 000 incluse) → question « Vous avez demandé à passer en
--   modification sur … fiche(s)… » ; une seule ligne choisie : la fiche s'ouvre sans question ;
-- - Supprimer, cas nominal : la dernière ligne (3999) est supprimée ([NOM-R10]) ;
-- - fiche : code et libellé obligatoires (Controle_Fiche_Local) ; « RD-ESS-1 » déjà pris : la base refuse le doublon.
INSERT INTO "VITI_RECETTES_DOUANES" ("IDVITI_RECETTES_DOUANES", "CODE", "LIBELLE", "ADRESSE1", "ADRESSE2", "CODEPOSTAL", "VILLE", "TELEPHONE1", "TELEPHONE2", "TELEPHONEPORTABLE", "TELECOPIE", "ADRESSEEMAIL", "DATEHEURE_MODIFICATION") OVERRIDING SYSTEM VALUE
VALUES
  (100, 'RD-ESS-1', 'Recette des douanes d''essai A', '1 rue d''essai', '', '99100', 'ESSAI-SUR-LOIRE', '01 •• •• •• ••', '', '06 •• •• •• ••', '01 •• •• •• ••', 'adresse e-mail masquée', '2026-01-09 09:00:00'),
  (101, 'RD-ESS-2', 'Recette des douanes d''essai B', '2 avenue d''essai', 'Bâtiment B', '99110', 'ESSAI-LE-HAUT', '01 •• •• •• ••', '01 •• •• •• ••', '', '', '', '2026-01-09 09:05:00'),
  (102, 'RD-ESS-3', 'Recette des douanes d''essai C', '', '', '', '', '', '', '', '', '', '2026-01-09 09:10:00')
ON CONFLICT DO NOTHING;

INSERT INTO "VITI_RECETTES_DOUANES" ("IDVITI_RECETTES_DOUANES", "CODE", "LIBELLE", "DATEHEURE_MODIFICATION") OVERRIDING SYSTEM VALUE
SELECT n, 'RD-L6-' || n, 'Recette douanes essai ' || n, TIMESTAMP '2026-01-09 10:00:00'
FROM generate_series(3000, 3999) AS n
ON CONFLICT DO NOTHING;
SELECT setval(pg_get_serial_sequence('"VITI_RECETTES_DOUANES"', 'IDVITI_RECETTES_DOUANES'), (SELECT MAX("IDVITI_RECETTES_DOUANES") FROM "VITI_RECETTES_DOUANES"));

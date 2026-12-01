-- Jeu d'essai du lot L20 « Dialogues communs » : données fictives (aucune donnée réelle du client).
-- Écrans couverts : ZI_DR_SV8 (déclarations de récolte et SV8), ZI_COLLECTE (collecte), Fen_Interne_Gestion_Pieces_Jointes.
-- Cas couverts :
--   * apporteur 100 avec zone viticole 100 (taux SV8 lus dans SV8_ZONE_VITICOLE_PRODUIT), apporteur partiel (« hectos totaux ») ;
--   * apporteur 101 sans zone : SV8 sur la zone par défaut (paramètre ZONE_VITICOLEDefaut) ; « Voir » ne réinitialise rien ;
--   * apporteur 102 inactif : absent de la grille des déclarations sans apporteur, présent dans la grille de la collecte ;
--   * apporteur 103 groupement de l'apporteur 100 (colonne « Code apporteur groupement ») ;
--   * déclaration 100 (campagne 2024) supprimable après la question d'origine ; SV8 2023 de l'apporteur 100 sans déclaration ;
--   * campagne saisie 202 refusée (moins de 4 chiffres) : se saisit à l'écran, jamais enregistrée ;
--   * collecte 100 supprimable après la question d'origine ; montant = Arrondi(alcool × tarif, 2) ;
--   * grille ZI_COLLECTE (tri raison sociale puis campagne décroissante, inactifs compris) : dernières lignes =
--     collectes 103, 104, 105 (2025, 2024, 2023) de l'apporteur inactif 105 « Vignoble Essai Inactif Zeta », nommé
--     pour se trier après les apporteurs des autres jeux d'essai (« SCEA Essai Inactif B » du lot L5, sans collecte) :
--     « Supp » puis « Oui » supprime la plus ancienne (une par passe) ; inactif, il reste absent de la grille ZI_DR_SV8 ;
--     « Groupement Essai » sans collecte : ligne vide (question posée, rien n'est supprimé) ;
--   * pièces jointes de l'apporteur 100 (grille « Interne gestion pièces jointes »).
-- Les paramètres « Apporteurs[DRSV8] » (SYS_PARAMS_DEFINITIONS 106 à 108, table du socle) sont posés par socle.sql
-- (produit SV8 par défaut 100, zone viticole par défaut 101, rendement prévisionnel d'essai 130) ; sans base, la
-- doublure de recette du cœur (PARAMETRES_DOUBLURE) rend les mêmes valeurs.

INSERT INTO "ZONE_VITICOLE" ("IDZONE_VITICOLE", "CODE", "LIBELLE", "IDZONEPRODOUANE")
VALUES
  (100, 'ZV-ESSAI-N', 'Zone essai Nord', 0),
  (101, 'ZV-ESSAI-S', 'Zone essai Sud', 0)
ON CONFLICT DO NOTHING;

INSERT INTO "SV8_PRODUIT" ("IDSV8_PRODUIT", "CODE", "LIBELLE")
VALUES
  (100, 'SV8-VIN', 'Vin de base essai'),
  (101, 'SV8-LIES', 'Lies essai')
ON CONFLICT DO NOTHING;

INSERT INTO "SV8_ZONE_VITICOLE_PRODUIT" ("IDZONE_VITICOLE", "IDSV8_PRODUIT", "TAUX")
VALUES
  (100, 100, 0.120000),
  (100, 101, 0.100000),
  (101, 100, 0.200000)
ON CONFLICT DO NOTHING;

-- Groupement d'abord (liaison IDAPPORTEURS_GROUPEMENT de l'apporteur 100).
INSERT INTO "APPORTEURS" ("IDAPPORTEURS", "CODE_APPORTEUR", "EST_INACTIF", "RAISON_SOCIALE", "NOCVI_EVV", "IDZONE_VITICOLE",
  "APPORTEUR_PARTIEL", "AdresseElectronique")
VALUES
  (103, 'ESS-GRP', FALSE, 'Groupement Essai', 'CVI0000103', NULL, FALSE, '')
ON CONFLICT DO NOTHING;

INSERT INTO "APPORTEURS" ("IDAPPORTEURS", "CODE_APPORTEUR", "EST_INACTIF", "RAISON_SOCIALE", "NOCVI_EVV", "IDZONE_VITICOLE",
  "IDAPPORTEURS_GROUPEMENT", "APPORTEUR_PARTIEL", "AdresseElectronique")
VALUES
  (100, 'ESS-100', FALSE, 'EARL Essai Alpha', 'CVI0000100', 100, 103, TRUE, ''),
  (101, 'ESS-101', FALSE, 'SCEA Essai Beta', 'CVI0000101', NULL, NULL, FALSE, ''),
  (102, 'ESS-102', TRUE, 'GAEC Essai Inactif', 'CVI0000102', 101, NULL, FALSE, ''),
  (104, 'ESS-104', FALSE, 'Abbaye Essai', 'CVI0000104', 100, NULL, FALSE, ''),
  (105, 'ESS-INA-105', TRUE, 'Vignoble Essai Inactif Zeta', 'CVI0000105', NULL, NULL, FALSE, '')
ON CONFLICT DO NOTHING;

-- Grille ZI_DR_SV8 ouverte seule (tous les apporteurs actifs, tri raison sociale puis campagne décroissante) :
--   * première ligne : déclaration 105 de « Abbaye Essai » (zone 100, sans SV8) : « Voir » enregistre la ligne puis
--     crée sans question une ligne SV8 par produit de la zone (AFFICHE_DETAIL_SV8 → RAZ_SV8_APPORTEUR silencieux) ;
--   * dernières lignes : déclarations 102, 103, 104 de « SCEA Essai Beta » (2025, 2024, 2023) : « Supp » puis « Oui »
--     supprime la plus ancienne (une par passe) ;
--   * « Groupement Essai » sans déclaration : ligne vide (campagne vide).
INSERT INTO "DECLARATION_RECOLTE" ("IDDECLARATION_RECOLTE", "CAMPAGNE", "IDAPPORTEURS", "VOLUME", "SURFACE", "DEGRE", "VOLUME_LIES",
  "ALCOOL_EN_FRANCHISE", "RENDEMENT_KG_HL", "ALCOOL_APPORTE_AILLEURS")
VALUES
  (100, 2024, 100, 120.000000, 1.500000, 10.500000, 2.000000, 0, 0, 0),
  (101, 2025, 100, 90.000000, 1.000000, 11.000000, 1.500000, 0, 0, 0),
  (102, 2025, 101, 50.000000, 0.800000, 10.000000, 0, 0, 0, 0),
  (103, 2024, 101, 45.000000, 0.800000, 10.200000, 0, 0, 0, 0),
  (104, 2023, 101, 40.000000, 0.800000, 9.800000, 0, 0, 0, 0),
  (105, 2025, 104, 60.000000, 0.750000, 10.400000, 1.000000, 0, 0, 0)
ON CONFLICT DO NOTHING;

INSERT INTO "SV8_VOLUME" ("IDSV8_VOLUME", "CAMPAGNE", "IDSV8_PRODUIT", "IDAPPORTEURS", "IDZONE_VITICOLE", "HLPRO", "TAUX", "ALCLIV", "HLTOTAUX")
VALUES
  (100, 2024, 101, 100, 100, 4.000000, 0, 0.400000, 0),
  (101, 2023, 100, 100, 100, 3.000000, 0.120000, 0.360000, 0),
  (102, 2025, 100, 100, 100, 10.000000, 0.120000, 1.200000, 12.000000)
ON CONFLICT DO NOTHING;

-- Collecte sans préfacture (IDPREFACTURES_ENTETES vide) : la colonne « Facture » reste vide.
INSERT INTO "BASE_PAIEMENT_COLLECTE" ("IDBASE_PAIEMENT_COLLECTE", "IDAPPORTEURS", "CAMPAGNE", "ALCOOL", "TARIF", "MONTANT", "IDPREFACTURES_ENTETES")
VALUES
  (100, 100, 2024, 10.000000, 2.000000, 20.000000, NULL),
  (101, 102, 2025, 4.000000, 2.500000, 10.000000, NULL),
  (102, 101, 2025, 12.345000, 3.100000, 38.270000, NULL),
  (103, 105, 2025, 8.000000, 2.000000, 16.000000, NULL),
  (104, 105, 2024, 7.000000, 2.000000, 14.000000, NULL),
  (105, 105, 2023, 6.000000, 2.000000, 12.000000, NULL)
ON CONFLICT DO NOTHING;

INSERT INTO "Pieces_Jointes" ("IDPieces_Jointes", "Table_Liee", "IDEnreg_Liee", "Chemin_Partiel", "Nom_Fichier", "DateMaj", "Operateur")
VALUES
  (100, 'APPORTEURS', 100, 'Contrats', 'contrat-essai.pdf', '2025-09-15 10:00:00', 'essai'),
  (101, 'APPORTEURS', 100, 'Contrats', 'avenant-essai.pdf', NULL, 'essai')
ON CONFLICT DO NOTHING;

-- Jeu d'essai du lot L2 « Opérations de cave » : données fictives.
-- Clés étrangères vers les lignes 1 et 2 du jeu fictif généré (SITES_DISTILLERIES, SOUS_ENTREPOSITAIRES, PRODUITS, FOURNISSEURS, CLIENTS).
-- Cas couverts : site 1 équipé d'un compteur ([COM-R74]) ; site 2 sans compteur ([COM-R75]) ; achat supprimable de mars 2025
-- (stock diminué, [COM-R107]) ; inventaire d'avril 2025 postérieur (pas de mouvement) ; vente de janvier 2025 à refuser
-- en suppression si la DRM de janvier est déposée (paramètre DRMDEPOTAAAAMM, socle) ; distillation (confirmation compteurs) ;
-- repasses modifiable et non modifiable (ligne en entrée sans volume d'alcool).
-- Inventaire 101 (avril 2025, site 1 / sous entrepositaire 1) : repris par « Commencer la saisie » de la page
-- « Opération de manquant/inventaire » (question « … existe déjà … », [OPE-R55]) ; une fois sa ligne cochée, « Valider »
-- n'allume aucun feu rouge et pose « Confirmez-vous la validation de l'opération ? » ([OPE-R52]). Sans ligne cochée :
-- « Aucun produit saisi dans l'inventaire » ([COM-R55]) ; un autre mois sans inventaire : « Confirmez-vous le début
-- d'inventaire … » ([OPE-R56]) puis « Aucun produits dans l'inventaire » ([COM-R54]).

INSERT INTO "COMPTEURS_ALCOOL" ("IDCOMPTEURS_ALCOOL", "IDSITES_DISTILLERIES", "NUM_COMPTEUR", "INDEX_VOLUME", "INDEX_ALCOOL", "PRCT_FREINTE")
VALUES (100, 1, 'CPT-100', 1200.000000, 480.000000, 0)
ON CONFLICT DO NOTHING;

INSERT INTO "OPERATIONS_ENTETES" ("IDOPERATIONS_ENTETES", "NUM_OPERATION", "AAAAMM", "CAMPAGNE", "DATE_MVT", "LIBELLE_OPERATION", "IDTYPE_OPERATION",
  "IDSITES_DISTILLERIES", "LIBELLE_SITE", "IDSOUS_ENTREPOSITAIRES", "IDFOURNISSEURS", "IDCLIENTS", "IDTYPE_SORTIE", "IDTYPE_REGIE",
  "IDCOMPTEURS_ALCOOL", "INDEX_VOLUME_AVANT", "INDEX_VOLUME_APRES", "INDEX_ALCOOL_AVANT", "INDEX_ALCOOL_APRES", "NUM_TIMBRE", "NUM_DOC_ACCOMPAGNEMENT")
VALUES
  (100, '000000100', '202503', 2025, '2025-03-14 10:30:00', 'Achat de vin de test', 3, 1, 'Site test 1', 1, 1, NULL, 0, 0, NULL, 0, 0, 0, 0, 'TIMBRE-100', 'DA-100'),
  (101, '000000101', '202504', 2025, '2025-04-01 09:00:00', 'Inventaire de test', 1, 1, 'Site test 1', 1, NULL, NULL, 0, 0, NULL, 0, 0, 0, 0, NULL, NULL),
  (102, '000000102', '202501', 2025, '2025-01-20 15:00:00', 'Vente de test', 11, 1, 'Site test 1', 1, NULL, 1, 1, 1, NULL, 0, 0, 0, 0, 'TIMBRE-102', 'DA-102'),
  (103, '000000103', '202503', 2025, '2025-03-20 08:00:00', 'Distillation de test', 5, 1, 'Site test 1', 1, NULL, NULL, 0, 0, 100, 1000, 1200, 400, 480, NULL, NULL)
ON CONFLICT DO NOTHING;

INSERT INTO "OPERATIONS_LIGNES" ("IDOPERATIONS_LIGNES", "IDOPERATIONS_ENTETES", "IDPRODUITS", "LIBELLE_PRODUIT", "DEGRE", "PRODUIT_ENTREE",
  "QTE_ENTREE", "QTE_ALCOOL_ENTREE", "QTE_PIQUETTE_ENTREE", "QTE_SORTIE", "QTE_ALCOOL_SORTIE", "QTE_PIQUETTE_SORTIE", "QTE_CONSTATEE")
VALUES
  (100, 100, 1, 'Produit test 1', 10.000000, TRUE, 100.000000, 10.000000, 0, 0, 0, 0, 0),
  (101, 101, 2, 'Produit test 2', 40.000000, FALSE, 0, 0, 0, 0, 0, 0, 50.000000),
  (102, 102, 2, 'Produit test 2', 40.000000, FALSE, 0, 0, 0, 20.000000, 8.000000, 0, 0),
  (103, 103, 1, 'Produit test 1', 10.000000, FALSE, 0, 0, 0, 200.000000, 20.000000, 0, 0),
  (104, 103, 2, 'Produit test 2', 70.000000, TRUE, 28.000000, 19.600000, 0, 0, 0, 0, 0)
ON CONFLICT DO NOTHING;

-- Relogement entrée (type 4) : produit 1 reçu sur le site 1 / sous entrepositaire 1 depuis le site 2 / sous entrepositaire 2
-- (site d'origine différent de celui d'entrée, [COM-R69] respectée ; timbre saisi, [COM-R70]/[COM-R71] respectées).
-- Le cas refusé par [COM-R69] (origine = entrée) se saisit à l'écran : il n'est jamais enregistré.
INSERT INTO "OPERATIONS_ENTETES" ("IDOPERATIONS_ENTETES", "NUM_OPERATION", "AAAAMM", "CAMPAGNE", "DATE_MVT", "LIBELLE_OPERATION", "IDTYPE_OPERATION",
  "IDSITES_DISTILLERIES", "LIBELLE_SITE", "IDSOUS_ENTREPOSITAIRES", "IDSITES_DISTILLERIES_EXTERNE", "LIBELLE_SITE_EXTERNE", "IDSOUS_ENTREPOSITAIRES_EXTERNE",
  "IDTYPE_SORTIE", "IDTYPE_REGIE", "INDEX_VOLUME_AVANT", "INDEX_VOLUME_APRES", "INDEX_ALCOOL_AVANT", "INDEX_ALCOOL_APRES", "NUM_TIMBRE", "NUM_DOC_ACCOMPAGNEMENT")
VALUES
  (104, '000000104', '202503', 2025, '2025-03-25 11:00:00', 'Relogement entrée de test', 4, 1, 'Site test 1', 1, 2, 'Site test 2', 2, 0, 0, 0, 0, 0, 0, 'TIMBRE-104', NULL)
ON CONFLICT DO NOTHING;

INSERT INTO "OPERATIONS_LIGNES" ("IDOPERATIONS_LIGNES", "IDOPERATIONS_ENTETES", "IDPRODUITS", "LIBELLE_PRODUIT", "DEGRE", "PRODUIT_ENTREE",
  "QTE_ENTREE", "QTE_ALCOOL_ENTREE", "QTE_PIQUETTE_ENTREE", "QTE_SORTIE", "QTE_ALCOOL_SORTIE", "QTE_PIQUETTE_SORTIE", "QTE_CONSTATEE")
VALUES
  (105, 104, 1, 'Produit test 1', 10.000000, TRUE, 40.000000, 4.000000, 0, 0, 0, 0, 0)
ON CONFLICT DO NOTHING;

-- Repasse (type 6) : brouillis (produit 1) consommés, alcool (produit 2) obtenu, relevé du compteur 100 du site 1.
-- 105 : ligne en entrée avec volume d'alcool, modifiable ([OPE-R35]) ; 106 : ligne en entrée sans volume d'alcool,
-- refusée à l'ouverture (« Les distillations saisies avant la mise à jour ne sont pas modifiables. »).
INSERT INTO "OPERATIONS_ENTETES" ("IDOPERATIONS_ENTETES", "NUM_OPERATION", "AAAAMM", "CAMPAGNE", "DATE_MVT", "LIBELLE_OPERATION", "IDTYPE_OPERATION",
  "IDSITES_DISTILLERIES", "LIBELLE_SITE", "IDSOUS_ENTREPOSITAIRES", "IDTYPE_SORTIE", "IDTYPE_REGIE",
  "IDCOMPTEURS_ALCOOL", "INDEX_VOLUME_AVANT", "INDEX_VOLUME_APRES", "INDEX_ALCOOL_AVANT", "INDEX_ALCOOL_APRES")
VALUES
  (105, '000000105', '202503', 2025, '2025-03-27 14:00:00', 'Repasse de test', 6, 1, 'Site test 1', 1, 0, 0, 100, 1200, 1210, 480, 486),
  (106, '000000106', '202502', 2025, '2025-02-10 14:00:00', 'Repasse ancienne de test', 6, 1, 'Site test 1', 1, 0, 0, 100, 1100, 1110, 440, 446)
ON CONFLICT DO NOTHING;

INSERT INTO "OPERATIONS_LIGNES" ("IDOPERATIONS_LIGNES", "IDOPERATIONS_ENTETES", "IDPRODUITS", "LIBELLE_PRODUIT", "DEGRE", "PRODUIT_ENTREE",
  "QTE_ENTREE", "QTE_ALCOOL_ENTREE", "QTE_PIQUETTE_ENTREE", "QTE_SORTIE", "QTE_ALCOOL_SORTIE", "QTE_PIQUETTE_SORTIE", "QTE_CONSTATEE", "VOLUME_ALCOOL")
VALUES
  (106, 105, 1, 'Produit test 1', 30.000000, FALSE, 0, 0, 0, 20.000000, 6.000000, 0, 0, 0),
  (107, 105, 2, 'Produit test 2', 60.000000, TRUE, 6.000000, 6.000000, 0, 0, 0, 0, 0, 10.000000),
  (108, 106, 1, 'Produit test 1', 30.000000, FALSE, 0, 0, 0, 20.000000, 6.000000, 0, 0, 0),
  (109, 106, 2, 'Produit test 2', 60.000000, TRUE, 6.000000, 6.000000, 0, 0, 0, 0, 0, 0)
ON CONFLICT DO NOTHING;

INSERT INTO "STOCKS_PRODUITS" ("IDSTOCKS_PRODUITS", "IDPRODUITS", "IDSITES_DISTILLERIES", "IDSOUS_ENTREPOSITAIRES", "QTE", "QTE_PIQUETTE", "QTE_ALCOOL")
VALUES
  (100, 1, 1, 1, 500.000000, 0, 50.000000),
  (101, 2, 1, 1, 50.000000, 0, 20.000000)
ON CONFLICT DO NOTHING;

-- Jeu d'essai du lot L1 « Transferts et livraisons » : données fictives.
-- Clés étrangères vers les lignes 1 et 2 du jeu fictif généré (APPORT_TYPE, SITES_DISTILLERIES, PRODUITS, TRANSPORTEURS,
-- VITI_RECETTES_DOUANES, APPORTEURS, OPERATIONS_ENTETES, APPORTS). « Aucun » s'écrit NULL (liaison HFSQL 0 → NULL).
--
-- Cas couverts :
-- - Liste des transferts d'apports : quatre transferts (sites 1 → 2 et 2 → 1), et 1 001 transferts de la campagne en
--   cours pour la sélection nombreuse [TRA-R24] (voir plus bas).
-- - Fiche transfert, feux (Actualiser_Feux) : 100 et 102 complets (feu vert) ; 101 sans numéro de timbre ni
--   d'accompagnement (deux feux orange, enregistrement permis). Refus à vérifier par la saisie : libellé vidé
--   (« Libellé obligatoire! »), site de destination égal au site d'origine (« Les sites d'origine et de destination
--   doivent être différents »), date invalide (« Date du transfert incorrecte »).
-- - Feux du produit (TypeMLV M/S pesés, F/L/V en volume) : 100 et 101 sont saisis au poids, sans degré (marc attendu),
--   102 au volume avec degré et alcool pur (liquide attendu). Le TypeMLV des produits 1 et 2 du jeu fictif n'est pas
--   connu ici : si le produit 1 est un liquide, modifier 100 ou 101 allume « Degré obligatoire! » (refus attendu).
-- - Produits disponibles (REQ_ProduitsPoidsVolumeDispo reconstituée, décision du registre L1) : campagne en cours = celle
--   de la première société (jeu fictif : 1). Type d'apport 1, site d'origine 1 : le produit 1 est apporté (apport 1 du jeu
--   fictif, 10,5 hl), le transfert 103 (campagne 1, 4 hl depuis le site 1) en est retranché → 6,5 hl disponibles.
--   Le produit 2 n'est apporté nulle part : le choisir allume « Produit non autorisé pour ce type d'apport! » (refus).
--   Les feux de poids et de volume ne se vérifient pas avec le jeu fictif : ses produits ont un TypeMLV « 1 » et « 2 »,
--   ni pesé (M, S) ni en volume (F, L, V) ; la table PRODUITS n'appartient pas à ce lot.
-- - Validation_Local (liaison à l'apurement SV8) : le transfert 100 est lié à l'apport 1. Changer son poids demande
--   confirmation ; changer seulement son libellé ne demande rien. Le transfert 102 n'est lié à rien.
-- - [COM-R1] / [COM-R2] : 100 et 102 sans opération de sortie, 101 lié à l'opération 1. Ces règles ne jouent que si
--   le module production est actif et TransfertApportRelogementProd = 1 ; aujourd'hui, le module production est lu
--   inactif (doublure provisoire), donc la suppression reste permise.
-- - Liste et fiche des bons de livraison : trois bons complets. Refus à vérifier par la saisie : quantité à 0,
--   ville vidée, numéro d'enveloppe à 0 (« Champs obligatoires non saisis : … »).

INSERT INTO "APPORT_TRANSFERT" ("IDAPPORT_TRANSFERT", "CAMPAGNE", "IDAPPORT_TYPE", "IDSITES_DISTILLERIES_ORIGINE",
  "IDSITES_DISTILLERIES_DESTINATION", "DATE_MVT", "LIBELLE", "IDPRODUITS", "IDTRANSPORTEURS", "NUM_TIMBRE",
  "NUM_DOC_ACCOMPAGNEMENT", "POIDSNET", "VOLUME", "DEGRE", "OBSERVATION", "ALCP", "IDVITI_RECETTES_DOUANES", "NUM_TICKET",
  "DATE_ARRIVEE", "FLAGFACTURETRANSPORTEUR", "NUMFACTURETRANSPORTEUR", "DATEFACTURETRANSPORTEUR",
  "IDOPERATIONS_ENTETES_SORTIE", "IDOPERATIONS_ENTETES_ENTREE")
VALUES
  (100, 2025, 1, 1, 2, '2025-03-14 10:30:00', 'Transfert d’apports essai du 14/03/2025', 1, 1, 'TIMBRE-T100', 'DA-T100',
   12000, 0, 0, 'Transfert lié à l''apurement SV8', 0, 1, 'TK-T100', '2025-03-15 08:00:00', FALSE, NULL, NULL, NULL, NULL),
  (101, 2025, 1, 2, 1, '2025-03-20 14:00:00', 'Transfert d’apports essai du 20/03/2025', 1, 1, NULL, NULL,
   8000, 0, 0, NULL, 0, NULL, NULL, NULL, TRUE, 'FT-ESSAI-101', '2025-03-31', 1, NULL),
  (102, 2025, 1, 1, 2, '2025-04-02 09:15:00', 'Transfert d’apports essai du 02/04/2025', 2, 1, 'TIMBRE-T102', 'DA-T102',
   0, 25.500000, 8.500000, NULL, 2.167500, 1, 'TK-T102', NULL, FALSE, NULL, NULL, NULL, NULL),
  (103, 1, 1, 1, 2, '2025-04-10 11:00:00', 'Transfert d’apports essai du 10/04/2025', 1, 1, 'TIMBRE-T103', 'DA-T103',
   0, 4.000000, 10.500000, NULL, 0.420000, 1, NULL, NULL, FALSE, NULL, NULL, NULL, NULL)
ON CONFLICT DO NOTHING;

-- Liste des transferts d'apports, sélection nombreuse ([TRA-R24], Ouvre_Fiche : « Vous avez demandé à passer en
-- modification sur … fiche(s). Cette opération peut être relativement longue. » à partir de 1 000 lignes choisies) :
-- 1 001 transferts fictifs de la campagne en cours (1), n° 1000 à 2000, du site 2 vers le site 1, type d'apport 2,
-- produit 2 (hors du cas « produits disponibles » du site 1 ci-dessus). Ctrl+A sur la liste choisit plus de 1 000
-- lignes (question posée) ; une seule ligne choisie ouvre la fiche sans question (cas qui passe).
-- Ils sont en tête de liste (numéro décroissant) : sans liaison à l'apurement SV8 ni opération de sortie, ils se
-- suppriment (« Supprimer (Suppr) », cas nominal), alors que les transferts 1 et 2 du jeu fictif peuvent être
-- référencés par d'autres tables.
INSERT INTO "APPORT_TRANSFERT" ("IDAPPORT_TRANSFERT", "CAMPAGNE", "IDAPPORT_TYPE", "IDSITES_DISTILLERIES_ORIGINE",
  "IDSITES_DISTILLERIES_DESTINATION", "DATE_MVT", "LIBELLE", "IDPRODUITS", "IDTRANSPORTEURS", "NUM_TIMBRE",
  "NUM_DOC_ACCOMPAGNEMENT", "POIDSNET", "VOLUME", "DEGRE", "OBSERVATION", "ALCP", "IDVITI_RECETTES_DOUANES", "NUM_TICKET",
  "DATE_ARRIVEE", "FLAGFACTURETRANSPORTEUR", "NUMFACTURETRANSPORTEUR", "DATEFACTURETRANSPORTEUR",
  "IDOPERATIONS_ENTETES_SORTIE", "IDOPERATIONS_ENTETES_ENTREE")
SELECT n, 1, 2, 2, 1,
  TIMESTAMP '2025-01-02 08:00:00' + ((n - 1000) % 300) * INTERVAL '1 day',
  'Transfert d’apports essai n° ' || n, 2, 1, 'TIMBRE-T' || n, 'DA-T' || n,
  0, 10 + (n % 20), 8.5, NULL, round((10 + (n % 20)) * 0.085, 6), 1, NULL,
  NULL, FALSE, NULL, NULL, NULL, NULL
FROM generate_series(1000, 2000) AS n
ON CONFLICT DO NOTHING;

-- Liaison du transfert 100 à l'apport 1 dans l'apurement SV8 (table du lot L10, lue par la règle Validation_Local).
INSERT INTO "APPORT_TRANSFERT_REPARTITION" ("IDAPPORT_TRANSFERT_REPARTITION", "POIDSNET", "VOLUME", "ALCP", "IDAPPORT_TRANSFERT",
  "IDAPPORTS", "ALCOOLOBTENU")
VALUES (100, 12000, 0, 0, 100, 1, 0)
ON CONFLICT DO NOTHING;

INSERT INTO "BON_LIVRAISON" ("IDBON_LIVRAISON", "CAMPAGNE", "IDAPPORTEURS", "IDTRANSPORTEURS", "IDPRODUITS", "IDSITES_DISTILLERIES",
  "QUANTITE", "CODEPOSTAL", "VILLE", "NUM_ENVELOPPE", "DATE_ENVELOPPE")
VALUES
  (100, 2025, 1, 1, 1, 1, 12.500000, '99999', 'Commune d''essai A', 100, '2025-03-14'),
  (101, 2025, 2, 1, 1, 1, 8.000000, '99999', 'Commune d''essai A', 100, '2025-03-14'),
  (102, 2025, 1, 2, 2, 2, 20.000000, '99998', 'Commune d''essai B', 101, '2025-03-21')
ON CONFLICT DO NOTHING;

-- Liste des bons de livraison (RAD_AFFICHE : campagne en cours de la première société, jeu fictif : 1, comme pour les
-- transferts ci-dessus) et sélection nombreuse ([TRA-R19], Ouvre_Fiche : « Vous avez demandé à passer en modification
-- sur … fiche(s). Cette opération peut être relativement longue. » à partir de 1 000 lignes choisies) : 1 001 bons
-- fictifs de la campagne 1, enveloppes n° 1000 à 2000. Ctrl+A sur la liste choisit plus de 1 000 lignes (question
-- posée) ; une seule ligne choisie ouvre la fiche sans question (cas qui passe). [TRA-R18] / [TRA-R20] : une ligne
-- choisie puis retirée (Ctrl+clic) → « Aucune ligne sélectionnée dans la liste en cours ». Aucune table ne référence
-- les bons de livraison : leur suppression passe (« Supprimer (Suppr) », cas nominal).
INSERT INTO "BON_LIVRAISON" ("IDBON_LIVRAISON", "CAMPAGNE", "IDAPPORTEURS", "IDTRANSPORTEURS", "IDPRODUITS", "IDSITES_DISTILLERIES",
  "QUANTITE", "CODEPOSTAL", "VILLE", "NUM_ENVELOPPE", "DATE_ENVELOPPE")
SELECT n, 1, 1 + (n % 2), 1, 1 + (n % 2), 1 + (n % 2), 5 + (n % 15), '99999', 'Commune d''essai A', n,
  DATE '2025-01-02' + ((n - 1000) % 300)
FROM generate_series(1000, 2000) AS n
ON CONFLICT DO NOTHING;

-- Liste et fiche des contrats (Table_CONTRAT, Fiche_CONTRAT). La table CONTRAT appartient au référentiel : ces lignes
-- fictives servent seulement à la recette de la page « Liste des contrats » (US du lot L1).
-- RAD_AFFICHE filtre sur la campagne en cours (première société du jeu fictif : 1).
-- - 100 : contrat complet, vins (TypeMLV « V », type de vin renseigné) : la fiche s'ouvre et s'enregistre (cas qui passe).
-- - 101 : contrat de marcs (« M »), sans type de vin : permis, le type de vin n'est obligatoire que pour les vins.
-- - 102 : contrat de lies (« L »), avance et apuration cochées, n° de facture renseignés.
--   Refus à vérifier par la saisie (Controle_Fiche_Local) : numéro de contrat vidé, type de produit « Vins » sans type
--   de vin → « Champs obligatoires non saisis : … ».
-- - 1 001 contrats fictifs n° 1000 à 2000, campagne 1 : Ctrl+A sur la liste choisit plus de 1 000 lignes, « Modifier »
--   et « Consulter » posent la question [TRA-R29] ; une seule ligne choisie ouvre la fiche sans question. Ils ne sont
--   liés à aucun apport : leur suppression passe (« Supprimer (Suppr) », cas nominal).
INSERT INTO "CONTRAT" ("IDCONTRAT", "IDAPPORT_TYPE", "IDAPPORTEURS", "NUMC", "DATEC", "IDTYPEVIN", "IDZONE_VITICOLE",
  "VOLS", "DEGS", "APS", "VOLE", "AVANCE", "OBSERVATION", "APURE", "APURECONF", "DATEECHP", "FLFACTURE", "FLAVANCE",
  "CAMPAGNE", "TypeMLV", "IDSITES_DISTILLERIES", "VOLSI", "DEGSI", "APSI", "TRANCHE")
VALUES
  (100, 1, 1, 100, '2025-01-15', 1, 1, 120.000000, 10.000000, 12.000000, 0, FALSE, 'Contrat d''essai vins',
   FALSE, FALSE, '2025-06-30', '', '', 1, 'V', 1, 120.000000, 10.000000, 12.000000, 'T1'),
  (101, 1, 2, 101, '2025-01-20', NULL, 1, 0, 0, 0, 0, FALSE, 'Contrat d''essai marcs',
   FALSE, FALSE, NULL, '', '', 1, 'M', 1, 0, 0, 0, ''),
  (102, 2, 1, 102, '2025-02-03', NULL, 2, 40.000000, 8.500000, 3.400000, 0, TRUE, '',
   TRUE, TRUE, '2025-05-31', 'FAC-0102', 'AVA-0102', 1, 'L', 2, 40.000000, 8.500000, 3.400000, 'T2')
ON CONFLICT DO NOTHING;

INSERT INTO "CONTRAT" ("IDCONTRAT", "IDAPPORT_TYPE", "IDAPPORTEURS", "NUMC", "DATEC", "IDTYPEVIN", "IDZONE_VITICOLE",
  "VOLS", "DEGS", "APS", "VOLE", "AVANCE", "OBSERVATION", "APURE", "APURECONF", "DATEECHP", "FLFACTURE", "FLAVANCE",
  "CAMPAGNE", "TypeMLV", "IDSITES_DISTILLERIES", "VOLSI", "DEGSI", "APSI", "TRANCHE")
SELECT n, 1 + (n % 2), 1 + (n % 2), n, DATE '2025-01-02' + ((n - 1000) % 300), 1, 1 + (n % 2),
  10 + (n % 20), 9.5, round((10 + (n % 20)) * 0.095, 6), 0, FALSE, '', FALSE, FALSE, NULL, '', '',
  1, 'V', 1 + (n % 2), 10 + (n % 20), 9.5, round((10 + (n % 20)) * 0.095, 6), ''
FROM generate_series(1000, 2000) AS n
ON CONFLICT DO NOTHING;

-- Jeu d'essai du lot L14 (Produits) : composition des produits des types d'apport
-- (APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN, onglet « Produits d'apport » de Fiche_APPORT_TYPE).
-- Données fictives. Identifiants 14000 et plus, pour ne pas croiser les autres jeux d'essai. Les lignes de référence
-- (produits douane, produits, types de vin, zone, types d'apport) sont créées ici si elles manquent, pour que les clés
-- étrangères visent des lignes existantes.
--
-- Vérifier les règles (docs/origine/fiche_apport_type.md, AjouterModifier_Selection) :
-- - produit vin : ajouter au type « L14-VD » le produit « L14-MARC » (TypeMLV M) avec le type de vin « L14-BL ».
--   La question « Le produit sélectionné n'est pas un produit vin… » est posée. Avec « L14-VIN » (TypeMLV V),
--   la ligne passe sans question.
-- - doublon : ajouter de nouveau au type « L14-VD » la ligne L14-BL / L14-VIN / L14-ZA. Le refus est
--   « Cette ligne existe déjà ». Avec la zone « aucune », la ligne est acceptée.
-- - liste « Produit » : « L14-INACTIF » (inactif) n'est pas proposé.

INSERT INTO "PRODUITS_DOUANES" ("IDPRODUITS_DOUANES", "CODE_PRODUIT_DOUANE", "LIBELLE", "ID_CATEGORIE_PRODUIT", "CODE_PRODOUANE", "DEGRE")
VALUES (14000, 'L14-PD-MP', 'Matière première vinique (essai L14)', 1, 'L14PD1', 0)
ON CONFLICT DO NOTHING;

INSERT INTO "PRODUITS" ("IDPRODUITS", "CODE_PRODUIT", "LIBELLE", "IDPRODUITS_DOUANES", "TypeMLV", "ESTINACTIF", "DEGRE_MIN", "DEGRE_MAX")
VALUES
  (14000, 'L14-VIN', 'Vin de distillation (essai L14)', 14000, 'V', FALSE, 7, 14),
  (14001, 'L14-MARC', 'Marc de raisin (essai L14)', 14000, 'M', FALSE, 0, 0),
  (14002, 'L14-LIES', 'Lies de vin (essai L14)', 14000, 'L', FALSE, 0, 0),
  (14003, 'L14-INACTIF', 'Ancien vin de table (essai L14)', 14000, 'V', TRUE, 0, 0)
ON CONFLICT DO NOTHING;

INSERT INTO "TYPEVIN" ("IDTYPEVIN", "CODE", "LIBELLE")
VALUES
  (14000, 'L14-BL', 'Blanc (essai L14)'),
  (14001, 'L14-RG', 'Rouge (essai L14)')
ON CONFLICT DO NOTHING;

INSERT INTO "ZONE_VITICOLE" ("IDZONE_VITICOLE", "CODE", "LIBELLE", "IDZONEPRODOUANE")
VALUES (14000, 'L14-ZA', 'Zone viticole A (essai L14)', 0)
ON CONFLICT DO NOTHING;

INSERT INTO "APPORT_TYPE" ("IDAPPORT_TYPE", "CODE", "LIBELLE", "SANSCONTRAT")
VALUES
  (14000, 'L14-VD', 'Vins de distillation (essai L14)', FALSE),
  (14001, 'L14-PV', 'Prestations viniques (essai L14)', FALSE)
ON CONFLICT DO NOTHING;

-- Composition : trois lignes pour « L14-VD », une pour « L14-PV » (source du bouton « Importer »).
INSERT INTO "APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN"
  ("IDAPPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN", "IDAPPORT_TYPE", "IDTYPEVIN", "IDPRODUITS", "IDZONE_VITICOLE", "DEGMINI", "DEGMAXI", "DEGOBL", "DATEHEURE_MODIFICATION")
VALUES
  (14000, 14000, 14000, 14000, 14000, 8.5, 12, TRUE, TIMESTAMP '2026-01-12 09:00:00'),
  (14001, 14000, NULL, 14001, NULL, 0, 0, FALSE, TIMESTAMP '2026-01-12 09:05:00'),
  (14002, 14000, NULL, 14002, 14000, 0, 0, FALSE, TIMESTAMP '2026-01-12 09:10:00'),
  (14003, 14001, 14001, 14000, NULL, 9, 13.5, FALSE, TIMESTAMP '2026-01-12 09:15:00')
ON CONFLICT DO NOTHING;

-- Familles d'apport (APPORT_FAMILLE, liste « Liste des familles d'apport ») : deux familles nommées, puis 1 001
-- lignes d'essai (identifiants 14200 à 15200) pour la règle [PRO-R19] (1 000 lignes choisies ou plus : question).
-- La dernière (15200) n'est référencée par aucun type d'apport : c'est celle que la suppression consomme.
-- Apuration 'V' : valeur par défaut du schéma (les autres valeurs ne figurent pas dans les documents).
INSERT INTO "APPORT_FAMILLE" ("IDAPPORT_FAMILLE", "CODE", "LIBELLE", "CVOL", "CDEG", "CALC", "APURATION", "ABRUT", "ATARE", "ANET", "AVOL", "ADEGRE", "AALC")
VALUES
  (14100, 'L14-AV', 'Apports vins (essai L14)', TRUE, TRUE, TRUE, 'V', TRUE, TRUE, TRUE, TRUE, TRUE, TRUE),
  (14101, 'L14-AM', 'Apports marcs (essai L14)', FALSE, FALSE, FALSE, 'V', TRUE, TRUE, TRUE, FALSE, FALSE, FALSE)
ON CONFLICT DO NOTHING;

INSERT INTO "APPORT_FAMILLE" ("IDAPPORT_FAMILLE", "CODE", "LIBELLE", "APURATION")
SELECT n, 'F' || n, 'Famille d''essai n° ' || n, 'V'
FROM generate_series(14200, 15200) AS n
ON CONFLICT DO NOTHING;

-- Types d'apport (APPORT_TYPE, liste « Liste des types d'apport ») : 1 005 lignes d'essai (identifiants 16000 à 17004),
-- référencées par aucune composition, aucun contrat ni aucun apport :
-- - [PRO-R8] (Table_APPORT_TYPE.Ouvre_Fiche, 1 000 lignes choisies ou plus → question) : Ctrl+A choisit toute la liste ;
--   il en reste plus de 1 000 même après les suppressions des autres scénarios ;
-- - Supprimer (Suppr) : la dernière ligne de la première page (50 lignes, par identifiant croissant) est l'une d'elles,
--   donc supprimable ; les types 14000 et 14001, liés à une composition, montrent le refus de la base.
-- Mode de calcul 2 (à partir des apports), base 1 (premier apport) : fiche correcte pour Controle_Fiche_Local.
INSERT INTO "APPORT_TYPE" ("IDAPPORT_TYPE", "CODE", "LIBELLE", "IDAPPORT_FAMILLE", "SANSCONTRAT", "MODEECH", "BPDAPP", "NBRMOIS", "CodeFrAgriMer")
SELECT n, 'L14-T' || n, 'Type d''apport d''essai n° ' || n, 14100, FALSE, 2, 1, 1, 'E' || (n % 1000)
FROM generate_series(16000, 17004) AS n
ON CONFLICT DO NOTHING;

-- Familles de produits (FAMILLES_PRODUITS, liste « Liste des familles produits ») : trois familles nommées, puis
-- 1 002 lignes d'essai (identifiants 18100 à 19101) pour la règle [PRO-R34] (1 000 lignes choisies ou plus : question).
-- La dernière (19101) n'est référencée par aucun produit : c'est celle que la suppression consomme. La famille 18000
-- est utilisée par le produit 14004 : sa suppression montre le refus de la base ([PRO-R36]).
INSERT INTO "FAMILLES_PRODUITS" ("IDFAMILLES_PRODUITS", "CODE_FAMILLE", "LIBELLE")
VALUES
  (18000, 'L14-EDV', 'Eaux-de-vie (essai L14)'),
  (18001, 'L14-VIN', 'Vins (essai L14)'),
  (18002, 'L14-ALC', 'Alcools (essai L14)')
ON CONFLICT DO NOTHING;

INSERT INTO "FAMILLES_PRODUITS" ("IDFAMILLES_PRODUITS", "CODE_FAMILLE", "LIBELLE")
SELECT n, 'L14-FP' || n, 'Famille de produits d''essai n° ' || n
FROM generate_series(18100, 19101) AS n
ON CONFLICT DO NOTHING;

INSERT INTO "PRODUITS" ("IDPRODUITS", "CODE_PRODUIT", "LIBELLE", "IDPRODUITS_DOUANES", "IDFAMILLES_PRODUITS", "TypeMLV", "ESTINACTIF", "DEGRE_MIN", "DEGRE_MAX")
VALUES (14004, 'L14-EDVP', 'Eau-de-vie d''essai (essai L14)', 14000, 18000, 'M', FALSE, 0, 0)
ON CONFLICT DO NOTHING;

-- Produits (PRODUITS, liste « Liste des produits ») : 1 005 lignes d'essai (identifiants 22000 à 23004), référencées
-- par aucune composition, aucune opération ni aucun stock :
-- - [PRO-R13] (Table_PRODUITS.Ouvre_Fiche, 1 000 lignes choisies ou plus → question) : Ctrl+A choisit toute la liste ;
--   il en reste plus de 1 000 même après les suppressions des autres scénarios ;
-- - Supprimer (Suppr) : la dernière ligne de la première page (50 lignes, par identifiant croissant) est l'une d'elles,
--   donc supprimable ;
-- - [PRO-R12], [PRO-R15] : la liste n'est pas vide, la question « Aucune ligne sélectionnée… » se pose sans ligne choisie.
INSERT INTO "PRODUITS" ("IDPRODUITS", "CODE_PRODUIT", "LIBELLE", "IDPRODUITS_DOUANES", "IDFAMILLES_PRODUITS", "TypeMLV", "ESTINACTIF", "DEGRE_MIN", "DEGRE_MAX")
SELECT n, 'L14-P' || n, 'Produit d''essai n° ' || n, 14000, 18001, 'V', FALSE, 7, 14
FROM generate_series(22000, 23004) AS n
ON CONFLICT DO NOTHING;

-- Familles de produits de paiement (FAMILLES_PRODUITS_PAIEMENT, liste « Liste des familles de produits de paiement ») :
-- trois familles nommées (identifiants 100 à 102), puis 1 002 lignes d'essai (identifiants 20000 à 21001) pour la règle
-- [PRO-R29] (1 000 lignes choisies ou plus : question). La dernière (21001) n'est référencée nulle part : c'est celle que
-- la suppression consomme. La famille 1 du jeu fictif, utilisée par des produits de paiement, montre le refus de la base.
INSERT INTO "FAMILLES_PRODUITS_PAIEMENT" ("IDFAMILLES_PRODUITS_PAIEMENT", "CODE_FAMILLE", "LIBELLE", "NUM_CPT_ADH", "NUM_CPT_NADH", "SECTION_ANALYTIQUE_ADH", "SECTION_ANALYTIQUE_NADH")
VALUES
  (100, 'L14-PREST', 'Prestations de distillation (essai L14)', '706000', '706100', 'SA-DIST', 'SA-DIST-N'),
  (101, 'L14-COTIS', 'Cotisations (essai L14)', '756000', '756100', 'SA-COTIS', 'SA-COTIS-N'),
  (102, 'L14-STOCK', 'Frais de stockage (essai L14)', '706200', '706300', 'SA-STOCK', 'SA-STOCK-N')
ON CONFLICT DO NOTHING;

INSERT INTO "FAMILLES_PRODUITS_PAIEMENT" ("IDFAMILLES_PRODUITS_PAIEMENT", "CODE_FAMILLE", "LIBELLE")
SELECT n, 'L14-PP' || n, 'Famille de paiement d''essai n° ' || n
FROM generate_series(20000, 21001) AS n
ON CONFLICT DO NOTHING;

-- Séquences : les identifiants attribués ensuite par l'application ne croisent pas ceux du jeu d'essai.
SELECT setval(pg_get_serial_sequence('"PRODUITS_DOUANES"', 'IDPRODUITS_DOUANES'), (SELECT MAX("IDPRODUITS_DOUANES") FROM "PRODUITS_DOUANES"));
SELECT setval(pg_get_serial_sequence('"FAMILLES_PRODUITS"', 'IDFAMILLES_PRODUITS'), (SELECT MAX("IDFAMILLES_PRODUITS") FROM "FAMILLES_PRODUITS"));
SELECT setval(pg_get_serial_sequence('"FAMILLES_PRODUITS_PAIEMENT"', 'IDFAMILLES_PRODUITS_PAIEMENT'), (SELECT MAX("IDFAMILLES_PRODUITS_PAIEMENT") FROM "FAMILLES_PRODUITS_PAIEMENT"));
SELECT setval(pg_get_serial_sequence('"PRODUITS"', 'IDPRODUITS'), (SELECT MAX("IDPRODUITS") FROM "PRODUITS"));
SELECT setval(pg_get_serial_sequence('"TYPEVIN"', 'IDTYPEVIN'), (SELECT MAX("IDTYPEVIN") FROM "TYPEVIN"));
SELECT setval(pg_get_serial_sequence('"ZONE_VITICOLE"', 'IDZONE_VITICOLE'), (SELECT MAX("IDZONE_VITICOLE") FROM "ZONE_VITICOLE"));
SELECT setval(pg_get_serial_sequence('"APPORT_FAMILLE"', 'IDAPPORT_FAMILLE'), (SELECT MAX("IDAPPORT_FAMILLE") FROM "APPORT_FAMILLE"));
SELECT setval(pg_get_serial_sequence('"APPORT_TYPE"', 'IDAPPORT_TYPE'), (SELECT MAX("IDAPPORT_TYPE") FROM "APPORT_TYPE"));
SELECT setval(pg_get_serial_sequence('"APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN"', 'IDAPPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN'), (SELECT MAX("IDAPPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN") FROM "APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN"));

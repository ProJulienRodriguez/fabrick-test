-- Jeu d'essai du lot L15 « Apports » : APPORTS et HISTO_BONIFICATION. Données fictives, aucune donnée réelle du client.
-- Identifiants à partir de 100. Clés étrangères vers les lignes 1 du jeu fictif généré (APPORT_TYPE, APPORTEURS, PRODUITS,
-- SITES_DISTILLERIES, TRANSPORTEURS, ZONE_VITICOLE, OPERATIONS_LIGNES, APPORT_TRANSFERT) et vers les préfactures 110
-- (non facturée) et 114 (facturée par la facture 110) de facturation-et-reglements.sql. Les lignes ne sont insérées que si
-- leurs lignes liées existent (ordre de chargement des fichiers non garanti). Dernier dépôt de DRM : 202501 (socle.sql).
--
-- Liste des apports › Supprimer / Administrateur (POST /api/apports/supprimer) :
--   100 : cas nominal (annulé ou supprimé après la seule confirmation finale) ;
--   101 : préfacturé (110) → [APP-R29] « … apports pré facturés … » puis mot de passe de niveau 3 ;
--   102 : facturé (préfacture 114) → [APP-R29] « … apports facturés … » ;
--   103 : généré dans la régie (ligne d'opération 1) → [APP-R30] ;
--   104 : réparti (ID_REPARTION 4) → [APP-R31] ; aussi « Répartitions à refaire » en bonification ([COM-R46]) ;
--   105 : affecté aux transferts SV8 (APPORT_TRANSFERT_REPARTITION 110) → [APP-R32] « Suppression impossible. » ;
--   106 : janvier 2025, DRM déposée → [APP-R33] « … dernier dépôt de DRM janvier 2025 … » ;
--   [APP-R34] : sélection vide, sans donnée.
-- Modification des degrés (POST /api/apports/degres) : 100 et 104 (degré 10) ; 104 réparti → message de nouvelle répartition.
-- Bonification (POST /api/apports/bonification-degre) : 100 non analysé (bonifié, historique 100 chaîné), 107 analysé
-- (inchangé).
-- Fiche apport (PUT /api/apports/108) : marc cohérent (1200 − 200 = 1000) ; « TARE »: 100 → « Incohérence dans les poids
-- saisis » ; « VOLUME »: 0 sur 100 → « Volume obligatoire ».
INSERT INTO "APPORTS" ("IDAPPORTS", "CAMPAGNE", "NUM_APPORT", "FLAG_FICTIF", "IDAPPORT_TYPE", "IDAPPORTEURS", "IDPRODUITS",
  "IDSITES_DISTILLERIES", "IDTRANSPORTEURS", "IDZONE_VITICOLE", "DATE", "TypeMLV", "POIDSBRUT", "TARE", "POIDSNET", "VOLUME",
  "DEGRE", "ALCP", "NUM_DOC_ACCOMPAGNEMENT", "FLAGANALYSE", "FLAGAPPORTANNULE", "ID_REPARTION", "IDPREFACTURES_ENTETES",
  "IDOPERATIONS_LIGNES")
OVERRIDING SYSTEM VALUE
SELECT v.id, 2025, v.num, FALSE, 1, 1, 1, 1, 1, 1, v.date_apport, v.mlv, v.brut, v.tare, v.net, v.volume, v.degre, v.alcp,
  'DAE-ESS-' || v.id, v.analyse, FALSE, v.repartition, v.prefacture, v.operation
FROM (VALUES
  (100, 'AP-L15-100', DATE '2025-03-14', 'V', 0, 0, 0, 20.000000, 10.000000, 2.000000, FALSE, NULL::bigint, NULL::bigint, NULL::bigint),
  (101, 'AP-L15-101', DATE '2025-03-15', 'V', 0, 0, 0, 10.000000, 11.000000, 1.100000, FALSE, NULL, 110, NULL),
  (102, 'AP-L15-102', DATE '2025-03-16', 'V', 0, 0, 0, 10.000000, 11.000000, 1.100000, FALSE, NULL, 114, NULL),
  (103, 'AP-L15-103', DATE '2025-03-17', 'V', 0, 0, 0, 10.000000, 11.000000, 1.100000, FALSE, NULL, NULL, 1),
  (104, 'AP-L15-104', DATE '2025-03-18', 'V', 0, 0, 0, 10.000000, 10.000000, 1.000000, FALSE, 4, NULL, NULL),
  (105, 'AP-L15-105', DATE '2025-03-19', 'V', 0, 0, 0, 10.000000, 11.000000, 1.100000, FALSE, NULL, NULL, NULL),
  (106, 'AP-L15-106', DATE '2025-01-10', 'V', 0, 0, 0, 10.000000, 11.000000, 1.100000, FALSE, NULL, NULL, NULL),
  (107, 'AP-L15-107', DATE '2025-03-20', 'L', 0, 0, 0, 5.000000, 12.000000, 0.600000, TRUE, NULL, NULL, NULL),
  (108, 'AP-L15-108', DATE '2025-03-21', 'M', 1200, 200, 1000, 0.000000, 5.000000, 0.500000, FALSE, NULL, NULL, NULL)
) AS v(id, num, date_apport, mlv, brut, tare, net, volume, degre, alcp, analyse, repartition, prefacture, operation)
WHERE EXISTS (SELECT 1 FROM "APPORT_TYPE" t WHERE t."IDAPPORT_TYPE" = 1)
  AND EXISTS (SELECT 1 FROM "APPORTEURS" a WHERE a."IDAPPORTEURS" = 1)
  AND EXISTS (SELECT 1 FROM "PRODUITS" p WHERE p."IDPRODUITS" = 1)
  AND EXISTS (SELECT 1 FROM "SITES_DISTILLERIES" s WHERE s."IDSITES_DISTILLERIES" = 1)
  AND EXISTS (SELECT 1 FROM "TRANSPORTEURS" r WHERE r."IDTRANSPORTEURS" = 1)
  AND EXISTS (SELECT 1 FROM "ZONE_VITICOLE" z WHERE z."IDZONE_VITICOLE" = 1)
  AND (v.prefacture IS NULL OR EXISTS (SELECT 1 FROM "PREFACTURES_ENTETES" f WHERE f."IDPREFACTURES_ENTETES" = v.prefacture))
  AND (v.operation IS NULL OR EXISTS (SELECT 1 FROM "OPERATIONS_LIGNES" o WHERE o."IDOPERATIONS_LIGNES" = v.operation))
ON CONFLICT DO NOTHING;
SELECT setval(pg_get_serial_sequence('"APPORTS"', 'IDAPPORTS'), GREATEST((SELECT MAX("IDAPPORTS") FROM "APPORTS"), 1));

-- APPORT_TRANSFERT_REPARTITION (table du lot L10, lue par [APP-R32]) : l'apport 105 est affecté au transfert 1.
INSERT INTO "APPORT_TRANSFERT_REPARTITION" ("IDAPPORT_TRANSFERT_REPARTITION", "POIDSNET", "VOLUME", "ALCP", "IDAPPORT_TRANSFERT",
  "IDAPPORTS", "ALCOOLOBTENU")
OVERRIDING SYSTEM VALUE
SELECT 110, 0, 10.000000, 1.100000, 1, 105, 0.000000
WHERE EXISTS (SELECT 1 FROM "APPORT_TRANSFERT" t WHERE t."IDAPPORT_TRANSFERT" = 1)
  AND EXISTS (SELECT 1 FROM "APPORTS" a WHERE a."IDAPPORTS" = 105)
ON CONFLICT DO NOTHING;
SELECT setval(pg_get_serial_sequence('"APPORT_TRANSFERT_REPARTITION"', 'IDAPPORT_TRANSFERT_REPARTITION'),
  GREATEST((SELECT MAX("IDAPPORT_TRANSFERT_REPARTITION") FROM "APPORT_TRANSFERT_REPARTITION"), 1));

-- HISTO_BONIFICATION : une bonification déjà appliquée à l'apport 100 (9,5 → 10) ; la suivante s'y chaîne
-- (IDHISTO_BONIFICATION_PRECEDENTE = 100, puis IDHISTO_BONIFICATION_SUIVANTE de 100 renseigné). Pas d'historique
-- précédent : lien « aucun », NULL.
INSERT INTO "HISTO_BONIFICATION" ("IDHISTO_BONIFICATION", "DegreAvant", "DegreApres", "ALCPAvant", "ALCPApres", "IDAPPORTS",
  "DateHeureBonif", "IDHISTO_BONIFICATION_PRECEDENTE", "IDHISTO_BONIFICATION_SUIVANTE")
OVERRIDING SYSTEM VALUE
SELECT 100, 9.500000, 10.000000, 2.000000, 2.000000, 100, TIMESTAMP '2025-03-31 10:00:00', NULL, NULL
WHERE EXISTS (SELECT 1 FROM "APPORTS" a WHERE a."IDAPPORTS" = 100)
ON CONFLICT DO NOTHING;
SELECT setval(pg_get_serial_sequence('"HISTO_BONIFICATION"', 'IDHISTO_BONIFICATION'),
  GREATEST((SELECT MAX("IDHISTO_BONIFICATION") FROM "HISTO_BONIFICATION"), 1));

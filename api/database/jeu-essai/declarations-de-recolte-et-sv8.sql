-- Jeu d'essai du lot L10 (Déclarations de récolte et SV8) : ALCOOL_OBTENU, APPORT_TRANSFERT_REPARTITION et
-- DECLARATION_RECOLTE (liste des déclarations de récoltes).
-- Données fictives. Identifiants à partir de 100. Sites 1 et 2, transferts 1 et 2, apports 1 et 2 : jeu fictif généré.
-- Les lignes ne sont insérées que si leurs lignes liées existent (ordre de chargement des fichiers non garanti).

-- ALCOOL_OBTENU (campagne 2025) : une ligne par site × M/L/V.
-- 100 : obtenu saisi (Marcs du site 1) ; 101 : obtenu à 0 (cas [DEC-R7] si le site a des apports) ;
-- 102 : répartition déjà enregistrée (DoitEtreAffecte = faux) ; 103 : Vins du site 2, à répartir.
INSERT INTO "ALCOOL_OBTENU" ("IDALCOOL_OBTENU", "IDSITES_DISTILLERIES", "TypeMLV", "HLAlcoolObtenu", "CAMPAGNE",
  "DATEHEURE_MODIFICATION", "DegreObtenu", "DoitEtreAffecte", "DegréObtenuNonarrondi")
OVERRIDING SYSTEM VALUE
SELECT v.id, v.site, v.type_mlv, v.hl, 2025, TIMESTAMP '2025-11-15 09:00:00', v.degre, v.affecter, v.degre_brut
FROM (VALUES
  (100, 1, 'M', 12.5000, 6.10, TRUE, 6.1034),
  (101, 1, 'L', 0.0000, 0.00, TRUE, 0.0000),
  (102, 2, 'M', 8.2500, 5.80, FALSE, 5.7962),
  (103, 2, 'V', 3.1000, 9.50, TRUE, 9.4988)
) AS v(id, site, type_mlv, hl, degre, affecter, degre_brut)
WHERE EXISTS (SELECT 1 FROM "SITES_DISTILLERIES" s WHERE s."IDSITES_DISTILLERIES" = v.site)
ON CONFLICT DO NOTHING;

-- APPORT_TRANSFERT_REPARTITION : apports liés aux transferts (onglet transferts de l'apurement SV8).
-- Transfert 1 lié aux apports 1 et 2 (liaisons existantes : cas de la question SV8 du lot L1) ; transfert 2 lié à l'apport 1.
INSERT INTO "APPORT_TRANSFERT_REPARTITION" ("IDAPPORT_TRANSFERT_REPARTITION", "POIDSNET", "VOLUME", "ALCP",
  "IDAPPORT_TRANSFERT", "IDAPPORTS", "ALCOOLOBTENU")
OVERRIDING SYSTEM VALUE
SELECT v.id, v.poids, v.volume, v.alcp, v.transfert, v.apport, v.obtenu
FROM (VALUES
  (100, 1200, 0.000000, 0.660000, 1, 1, 0.000000),
  (101, 800, 0.000000, 0.440000, 1, 2, 0.000000),
  (102, 500, 0.000000, 0.275000, 2, 1, 0.250000)
) AS v(id, poids, volume, alcp, transfert, apport, obtenu)
WHERE EXISTS (SELECT 1 FROM "APPORT_TRANSFERT" t WHERE t."IDAPPORT_TRANSFERT" = v.transfert)
  AND EXISTS (SELECT 1 FROM "APPORTS" a WHERE a."IDAPPORTS" = v.apport)
ON CONFLICT DO NOTHING;

-- DECLARATION_RECOLTE (Liste des déclarations de récoltes, Table_DECLARATION_RECOLTE). La liste s'ouvre sur
-- « Campagne en cours » (RAD_AFFICHE, Sel_Campagne = 1 → Variables.nCampagneEnCours), lue sur la société de plus petit
-- identifiant (en recette : la société 1 du jeu fictif généré, pas la société 100 du socle). Une déclaration par
-- apporteur existant (identifiants 600 + IDAPPORTEURS) dans cette campagne : « Supprimer (Suppr) — cas nominal »
-- consomme la dernière ligne, Modifier, Consulter, Garder et [DEC-R2], [DEC-R4], [DEC-R5] choisissent la première.
-- Surface 0 sur une ligne : « Rdt hl/ha » à 0 (CALCUL_RENDEMENT, Division). Aucune clé étrangère ne vise
-- DECLARATION_RECOLTE : la suppression passe. Couple (CAMPAGNE, IDAPPORTEURS) unique : ON CONFLICT DO NOTHING.
INSERT INTO "DECLARATION_RECOLTE" ("IDDECLARATION_RECOLTE", "CAMPAGNE", "IDAPPORTEURS", "VOLUME", "SURFACE",
  "ALCOOL_EN_FRANCHISE", "RENDEMENT_KG_HL", "VOLUME_LIES", "ALCOOL_APPORTE_AILLEURS", "DEGRE", "DATEHEURE_MODIFICATION")
OVERRIDING SYSTEM VALUE
SELECT 600 + a."IDAPPORTEURS", s."CampagneEnCours", a."IDAPPORTEURS",
  80.000000 + a."IDAPPORTEURS" % 7 * 10, CASE WHEN a."IDAPPORTEURS" = 105 THEN 0 ELSE 1.000000 + a."IDAPPORTEURS" % 3 * 0.25 END,
  0.500000, 0, 1.200000, 0, 10.500000, TIMESTAMP '2025-11-20 10:00:00'
FROM "APPORTEURS" a
CROSS JOIN (SELECT "CampagneEnCours" FROM "SOCIETE" ORDER BY "IdSocieteSoc" LIMIT 1) AS s
WHERE a."IDAPPORTEURS" IN (2, 100, 101, 102, 104, 105)
  AND s."CampagneEnCours" > 0
ON CONFLICT DO NOTHING;

-- [Table_DECLARATION_RECOLTE.Ouvre_Fiche/DEC-R3] (question « Vous avez demandé à passer en modification sur …
-- fiche(s). Cette opération peut être relativement longue. » à partir de 1 000 lignes choisies) : déclarations
-- fictives des apporteurs d'essai 1100 à 2000 (apporteurs.sql). Pas les apporteurs 1000 à 1099 : la liste des
-- apporteurs, triée par code, supprime l'un d'eux (cas nominal), ce qu'une déclaration liée refuserait.
-- * 1700 à 2600 (600 + IDAPPORTEURS) : campagne en cours, 901 lignes ; la dernière (2600) est la ligne consommée par
--   « Supprimer (Suppr) — cas nominal ».
-- * 5100 à 5299 (4000 + IDAPPORTEURS) : campagne précédente (apporteurs 1100 à 1299), 200 lignes, affichées par
--   « Toutes » (Sel_Campagne = 2). Avec « Toutes », Ctrl+A choisit plus de 1 000 lignes (question posée), même après
--   la suppression du cas nominal ; une seule ligne choisie ouvre la fiche sans question (cas qui passe).
INSERT INTO "DECLARATION_RECOLTE" ("IDDECLARATION_RECOLTE", "CAMPAGNE", "IDAPPORTEURS", "VOLUME", "SURFACE",
  "ALCOOL_EN_FRANCHISE", "RENDEMENT_KG_HL", "VOLUME_LIES", "ALCOOL_APPORTE_AILLEURS", "DEGRE", "DATEHEURE_MODIFICATION")
OVERRIDING SYSTEM VALUE
SELECT v.decalage_id + a."IDAPPORTEURS", s."CampagneEnCours" - v.decalage_campagne, a."IDAPPORTEURS",
  60.000000 + a."IDAPPORTEURS" % 9 * 5, 1.000000 + a."IDAPPORTEURS" % 4 * 0.5,
  0.400000, 0, 1.000000, 0, 10.000000, TIMESTAMP '2025-11-21 10:00:00'
FROM "APPORTEURS" a
CROSS JOIN (SELECT "CampagneEnCours" FROM "SOCIETE" ORDER BY "IdSocieteSoc" LIMIT 1) AS s
JOIN (VALUES (600, 0, 1100, 2000), (4000, 1, 1100, 1299)) AS v(decalage_id, decalage_campagne, premier, dernier)
  ON a."IDAPPORTEURS" BETWEEN v.premier AND v.dernier
WHERE s."CampagneEnCours" > 1
ON CONFLICT DO NOTHING;

SELECT setval(pg_get_serial_sequence('"DECLARATION_RECOLTE"', 'IDDECLARATION_RECOLTE'),
  GREATEST((SELECT COALESCE(MAX("IDDECLARATION_RECOLTE"), 1) FROM "DECLARATION_RECOLTE"), 1));

-- SV8_PRODUIT (Liste des produits SV8, Table_SV8_PRODUIT, et Fiche_SV8_PRODUIT). 100 et 101 sont pris par
-- dialogues-communs.sql ; 1 et 2 par le jeu fictif généré.
-- * 110 à 112 : produits d'essai. 110 est rattaché aux zones viticoles 100 et 101 (SV8_ZONE_VITICOLE_PRODUIT, visibles
--   dans sa fiche) : sa suppression est refusée par la base ([DEC-R54] : « La suppression a été refusé. Détail
--   technique du refus : … ») ; 111 et 112 ne sont référencés nulle part (suppression qui passe).
-- * 1000 à 2000 : 1 001 produits fictifs (codes « SV8-1000 » à « SV8-2000 ») pour [DEC-R52] : Ctrl+A choisit plus de
--   1 000 lignes et « Modifier (Ctrl+M) » pose la question « Vous avez demandé à passer en modification sur … fiche(s).
--   Cette opération peut être relativement longue. » ; une seule ligne choisie ouvre la fiche sans question.
--   Tri par identifiant : la dernière ligne (2000, « Supprimer (Suppr) — cas nominal ») n'est référencée nulle part.
-- * Fiche (Controle_Fiche_Local) : code ou libellé vide refusé (« Saisie de la fiche incorrecte. Les champs * sont
--   obligatoires. ») ; le code « SV8-ESS-111 » saisi sur une autre fiche est refusé par la base (code unique).
INSERT INTO "SV8_PRODUIT" ("IDSV8_PRODUIT", "CODE", "LIBELLE", "DATEHEURE_MODIFICATION")
OVERRIDING SYSTEM VALUE
VALUES
  (110, 'SV8-ESS-110', 'Vin pour distillation essai', TIMESTAMP '2025-09-01 08:30:00'),
  (111, 'SV8-ESS-111', 'Marcs essai', TIMESTAMP '2025-09-01 08:35:00'),
  (112, 'SV8-ESS-112', 'Lies de vin essai', TIMESTAMP '2025-09-01 08:40:00')
ON CONFLICT DO NOTHING;

INSERT INTO "SV8_PRODUIT" ("IDSV8_PRODUIT", "CODE", "LIBELLE", "DATEHEURE_MODIFICATION")
OVERRIDING SYSTEM VALUE
SELECT n, 'SV8-' || n, 'Produit SV8 fictif ' || n, TIMESTAMP '2025-09-02 09:00:00'
FROM generate_series(1000, 2000) AS n
ON CONFLICT DO NOTHING;

INSERT INTO "SV8_ZONE_VITICOLE_PRODUIT" ("IDSV8_PRODUIT", "IDZONE_VITICOLE", "TAUX", "DATEHEURE_MODIFICATION")
SELECT 110, v.zone, v.taux, TIMESTAMP '2025-09-01 08:30:00'
FROM (VALUES (100, 0.150000), (101, 0.250000)) AS v(zone, taux)
WHERE EXISTS (SELECT 1 FROM "ZONE_VITICOLE" z WHERE z."IDZONE_VITICOLE" = v.zone)
  AND EXISTS (SELECT 1 FROM "SV8_PRODUIT" p WHERE p."IDSV8_PRODUIT" = 110)
ON CONFLICT DO NOTHING;

SELECT setval(pg_get_serial_sequence('"SV8_PRODUIT"', 'IDSV8_PRODUIT'), GREATEST((SELECT COALESCE(MAX("IDSV8_PRODUIT"), 1) FROM "SV8_PRODUIT"), 1));

-- SV8_VOLUME (Liste des volumes SV8, Table_SV8_VOLUME, et Fiche_SV8_VOLUME). 100 à 102 sont pris par
-- dialogues-communs.sql (apporteur 100, grille ZI_DR_SV8 du lot L20 : aucune ligne ajoutée ici pour les apporteurs 100,
-- 101 et 104). La liste s'ouvre sur « Campagne en cours » (RAD_AFFICHE, Sel_Campagne = 1), lue sur la société de plus
-- petit identifiant. Apporteurs inactifs 160 et 161 (apporteurs.sql, chargé avant ce fichier), zone viticole 1 (jeu
-- fictif généré), produits 110 et 1000 à 1999 (ci-dessus ; ni 111, 112 ni 2000, que d'autres scénarios suppriment).
-- * 110 : taux non nul (Maj_Champs : ALCLIV = Arrondi(HLPRO*TAUX, 2) = 3, grisé) ; 111 : taux nul (ALCLIV saisissable) ;
--   112 : campagne précédente, affichée seulement par « Toutes ». Modifier, Consulter, Garder et [DEC-R60], [DEC-R62],
--   [DEC-R63] choisissent la première ligne (110).
-- * 4000 à 4999 : 1 000 volumes fictifs (apporteur 160, produit n − 3000) pour [DEC-R61] : Ctrl+A choisit plus de
--   1 000 lignes et « Modifier (Ctrl+M) » pose la question « Vous avez demandé à passer en modification sur … fiche(s).
--   Cette opération peut être relativement longue. » ; une seule ligne choisie ouvre la fiche sans question. Tri par
--   identifiant : la dernière ligne (4999, « Supprimer (Suppr) — cas nominal ») n'est référencée nulle part ; il en
--   reste plus de 1 000 après sa suppression.
-- * Fiche (Controle_Fiche_Local) : campagne, apporteur, produit ou zone vide refusé (« Saisie de la fiche incorrecte.
--   Les champs * sont obligatoires. ») ; le couple (campagne, apporteur, produit) d'une autre ligne est refusé par la
--   base (index unique).
INSERT INTO "SV8_VOLUME" ("IDSV8_VOLUME", "CAMPAGNE", "IDSV8_PRODUIT", "IDAPPORTEURS", "IDZONE_VITICOLE", "HLPRO", "TAUX",
  "ALCLIV", "HLTOTAUX", "DATEHEURE_MODIFICATION")
OVERRIDING SYSTEM VALUE
SELECT v.id, s."CampagneEnCours" - v.decalage, v.produit, v.apporteur, 1, v.hlpro, v.taux, v.alcliv, 0,
  TIMESTAMP '2025-11-25 10:00:00'
FROM (VALUES
  (110, 0, 110, 161, 20.000000, 0.150000, 3.000000),
  (111, 0, 1000, 161, 5.000000, 0.000000, 0.500000),
  (112, 1, 110, 161, 12.000000, 0.120000, 1.440000)
) AS v(id, decalage, produit, apporteur, hlpro, taux, alcliv)
CROSS JOIN (SELECT "CampagneEnCours" FROM "SOCIETE" ORDER BY "IdSocieteSoc" LIMIT 1) AS s
WHERE s."CampagneEnCours" > 1
  AND EXISTS (SELECT 1 FROM "APPORTEURS" a WHERE a."IDAPPORTEURS" = v.apporteur)
  AND EXISTS (SELECT 1 FROM "SV8_PRODUIT" p WHERE p."IDSV8_PRODUIT" = v.produit)
  AND EXISTS (SELECT 1 FROM "ZONE_VITICOLE" z WHERE z."IDZONE_VITICOLE" = 1)
ON CONFLICT DO NOTHING;

INSERT INTO "SV8_VOLUME" ("IDSV8_VOLUME", "CAMPAGNE", "IDSV8_PRODUIT", "IDAPPORTEURS", "IDZONE_VITICOLE", "HLPRO", "TAUX",
  "ALCLIV", "HLTOTAUX", "DATEHEURE_MODIFICATION")
OVERRIDING SYSTEM VALUE
SELECT 3000 + p."IDSV8_PRODUIT", s."CampagneEnCours", p."IDSV8_PRODUIT", 160, 1, 1.000000 + p."IDSV8_PRODUIT" % 10, 0, 0, 0,
  TIMESTAMP '2025-11-25 10:30:00'
FROM "SV8_PRODUIT" p
CROSS JOIN (SELECT "CampagneEnCours" FROM "SOCIETE" ORDER BY "IdSocieteSoc" LIMIT 1) AS s
WHERE p."IDSV8_PRODUIT" BETWEEN 1000 AND 1999
  AND s."CampagneEnCours" > 0
  AND EXISTS (SELECT 1 FROM "APPORTEURS" a WHERE a."IDAPPORTEURS" = 160)
  AND EXISTS (SELECT 1 FROM "ZONE_VITICOLE" z WHERE z."IDZONE_VITICOLE" = 1)
ON CONFLICT DO NOTHING;

SELECT setval(pg_get_serial_sequence('"SV8_VOLUME"', 'IDSV8_VOLUME'), GREATEST((SELECT COALESCE(MAX("IDSV8_VOLUME"), 1) FROM "SV8_VOLUME"), 1));

SELECT setval(pg_get_serial_sequence('"ALCOOL_OBTENU"', 'IDALCOOL_OBTENU'), GREATEST((SELECT COALESCE(MAX("IDALCOOL_OBTENU"), 1) FROM "ALCOOL_OBTENU"), 1));
SELECT setval(pg_get_serial_sequence('"APPORT_TRANSFERT_REPARTITION"', 'IDAPPORT_TRANSFERT_REPARTITION'),
  GREATEST((SELECT COALESCE(MAX("IDAPPORT_TRANSFERT_REPARTITION"), 1) FROM "APPORT_TRANSFERT_REPARTITION"), 1));

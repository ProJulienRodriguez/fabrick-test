-- Jeu d'essai du lot L11 (Parts sociales). Données fictives. Identifiants à partir de 100.
-- Apporteurs 100 (ESS-100), 101 (ESS-101), 104 (ESS-104) et déclarations de récolte 100 à 105 : jeu d'essai des
-- dialogues communs (dialogues-communs.sql). Société 100, campagne en cours 2025 : socle.sql.

-- Types de parts (Liste des types de parts sociales).
INSERT INTO "PARTS_TYPES" ("IDPARTS_TYPE", "CODE", "LIBELLE", "PU") VALUES
  (100, 'PS-ESS', 'Part sociale d''essai', 15.240000),
  (101, 'PS-ESS-B', 'Part sociale d''essai B', 20.000000)
ON CONFLICT DO NOTHING;

-- Types fictifs 1000 à 1999 (Liste des types de parts sociales), jamais portés par un mouvement :
-- - [PS-R10] Ctrl+A sur la liste choisit au moins 1 000 lignes (borne incluse) → question « Vous avez demandé à passer
--   en modification sur … fiche(s). … » ;
-- - Supprimer (cas nominal) : la dernière ligne de la liste (1999, tri par identifiant croissant) n'est retenue par
--   aucune clé étrangère (fk_PARTS_HISTORIQUE_MVT_IDPARTS_TYPE) : suppression acceptée, plusieurs scénarios possibles ;
-- - cas refusé : 100 est porté par des mouvements, sa suppression est refusée par la base (« La suppression a été
--   refusé. ») ; 101 n'est porté par aucun mouvement.
INSERT INTO "PARTS_TYPES" ("IDPARTS_TYPE", "CODE", "LIBELLE", "PU")
SELECT n, 'PT-ESS-' || n, 'Type de part fictif ' || n, 10.000000
FROM generate_series(1000, 1999) AS n
ON CONFLICT DO NOTHING;

-- Codes mouvements (Liste des codes mouvements), lus par Maj_champ :
-- 100 souscription : débit, sans contrepartie ; 101 cession : débit, avec contrepartie (solde de la contrepartie
-- contrôlé, Controle_Fiche_Local l. 78) ; 102 remboursement : crédit, avec contrepartie (solde de l'apporteur, l. 71).
INSERT INTO "PARTS_CODEMVT" ("IDPARTS_CODEMVT", "CODE", "LIBELLE", "SENS", "CONTREPARTIE") VALUES
  (100, 'SOUS-ESS', 'Souscription (essai)', 'D', FALSE),
  (101, 'CESS-ESS', 'Cession (essai)', 'D', TRUE),
  (102, 'REMB-ESS', 'Remboursement (essai)', 'C', TRUE)
ON CONFLICT DO NOTHING;

-- Codes mouvements fictifs 1000 à 1999, jamais utilisés par un mouvement (Liste des codes mouvements) :
-- - [PS-R20] Ctrl+A sur la liste choisit plus de 1 000 lignes (borne incluse) → question « Vous avez demandé à passer
--   en modification sur … fiche(s). … » ;
-- - Supprimer (cas nominal) : la dernière ligne de la liste (1999, tri par identifiant croissant) n'est portée par
--   aucun mouvement, la clé étrangère fk_PARTS_HISTORIQUE_MVT_IDPARTS_CODEMVT ne la retient pas : suppression acceptée ;
-- - cas refusé : 100 et 101 sont portés par les mouvements ci-dessous → fiche ouverte en modification passée en
--   consultation (« Mouvementé (modification impossible) »), suppression refusée par la base
--   (« La suppression a été refusé. ») ; 102 n'est porté par aucun mouvement → modifiable.
INSERT INTO "PARTS_CODEMVT" ("IDPARTS_CODEMVT", "CODE", "LIBELLE", "SENS", "CONTREPARTIE")
SELECT n, 'CM-ESS-' || n, 'Code mouvement fictif ' || n, 'D', FALSE
FROM generate_series(1000, 1999) AS n
ON CONFLICT DO NOTHING;

-- Libellés types (Liste des libellés des mouvements, bouton « Bouton » de la fiche).
INSERT INTO "PARTS_LIBELLE_MVT" ("IDPARTS_LIBELLE_MVT", "CODE", "LIBELLE") VALUES
  (100, 'LIB-ESS-1', 'Souscription annuelle (essai)'),
  (101, 'LIB-ESS-2', 'Cession entre apporteurs (essai)')
ON CONFLICT DO NOTHING;

-- Libellés fictifs 1000 à 1999 (Liste des libellés des mouvements), jamais portés par un mouvement :
-- - [PS-R15] Ctrl+A sur la liste choisit au moins 1 000 lignes → question « Vous avez demandé à passer en modification
--   sur … fiche(s). … » ;
-- - Supprimer (cas nominal) : la dernière ligne de la liste (1999, tri par identifiant croissant) n'est retenue par
--   aucune clé étrangère : suppression acceptée.
INSERT INTO "PARTS_LIBELLE_MVT" ("IDPARTS_LIBELLE_MVT", "CODE", "LIBELLE")
SELECT n, 'LM-ESS-' || n, 'Libellé de mouvement fictif ' || n
FROM generate_series(1000, 1999) AS n
ON CONFLICT DO NOTHING;

-- Date du dernier arrêté (Parametre_Lit("Parts[Préférences]", "DateDernierArrete"), fiche l. 881) : 30/06/2025.
-- HYPOTHÈSES (non lues dans l'origine) : type, portée « G », niveau 1 et titre fictifs.
-- Cas refusé : création d'un mouvement daté du 30/06/2025 ou avant (« Date du mouvement antérieure au dernier arrété
-- des parts (30/06/2025) ») ; cas qui passe : daté du 01/07/2025 ou après.
INSERT INTO "SYS_PARAMS_DEFINITIONS" ("IDSYS_PARAMS_DEFINITIONS", "Famille", "Clef", "Type_De_Valeur", "Type_De_Parametre",
  "Niveau_De_Deploiement", "Nombre_Decimale", "Titre", "Valeur_Par_Defaut", "Borne_Min", "Borne_Max", "Liste_Valeurs_Possibles",
  "Parametre_Systeme", "Commentaire", "PremierEnregistrementListe", "NumOrdre", "FiltreSupplementaireSiMultiSociete")
VALUES (1100, 'Parts[Préférences]', 'DateDernierArrete', '', 'G', 1, 0, 'Date du dernier arrêté des parts', '', '', '', '',
  FALSE, 'Jeu d''essai', '', 0, '')
ON CONFLICT DO NOTHING;
INSERT INTO "SYS_PARAMS_VALEURS" ("IDSYS_PARAMS_VALEURS", "IDSYS_PARAMS_DEFINITIONS", "Utilisateurs", "Campagne", "Valeur", "IDSociete")
VALUES (1100, 1100, '', 0, '20250630', NULL)
ON CONFLICT DO NOTHING;

-- Mouvements (Liste de l'historique des parts sociales, fiche mouvement) :
-- 100 : souscription validée d'ESS-100 (NUM_ORDRE finit par 1) → « Dévalider » possible ; suppression refusée [COM-R38] ;
--       modification refusée (« Mouvement validé (modification impossible) »).
-- 101 : souscription non validée d'ESS-100 → suppression et modification possibles.
-- 102 / 103 : cession d'ESS-101 vers ESS-100, mouvement principal (…1) et sa contrepartie (…2) → suppression de 103
--       refusée [COM-R37], modification de 103 refusée.
-- 104 : souscription d'ESS-101 (solde d'ESS-101 : 4 parts) → une cession de 5 parts avec ESS-101 en contrepartie est
--       refusée (« ESS-101 ne possède que 4 part(s) »), une cession de 4 parts passe.
-- Contrôle sur DR (4 campagnes, 1 part pour 10) : ESS-100 et ESS-101 ont des parts et de la DR.
-- Numérotation : le prochain mouvement créé reçoit 000000141 (préfixe 00000014) ; une cession (code 101) avec
-- contrepartie crée aussi 000000142.
-- Arrêté au 15/08/2025 : valide 101, 102, 103 (datés au plus tard du 15/08) et écrit 20250815 ; 104 (20/08) reste non
-- validé. Un arrêté au 31/05/2025 demande la confirmation [COM-R238] (dernier arrêté au 30/06/2025).
INSERT INTO "PARTS_HISTORIQUE_MVT" ("IDPARTS_HISTORIQUE", "CAMPAGNE", "NUM_ORDRE", "NUM_FOLIO", "DATE_MVT", "IDPARTS_CODEMVT",
  "IDPARTS_TYPE", "IDAPPORTEURS", "DEBIT", "CREDIT", "LIBELLE", "OBSERVATION", "IDAPPORTEURS_CONTREPARTIE", "MOUVEMENT_VALIDE")
VALUES
  (100, 2025, '000000101', 'F-ESS-1', '2025-03-31', 100, 100, 100, 10, 0, 'Souscription annuelle (essai)', '', NULL, TRUE),
  (101, 2025, '000000111', 'F-ESS-1', '2025-08-01', 100, 100, 100, 5, 0, 'Souscription complémentaire (essai)', '', NULL, FALSE),
  (102, 2025, '000000121', 'F-ESS-2', '2025-08-15', 101, 100, 101, 2, 0, 'Cession (essai) de ESS-101 à ESS-100', '', 100, FALSE),
  (103, 2025, '000000122', 'F-ESS-2', '2025-08-15', 101, 100, 100, 0, 2, 'Cession (essai) de ESS-101 à ESS-100', '', 101, FALSE),
  (104, 2025, '000000131', 'F-ESS-3', '2025-08-20', 100, 100, 101, 2, 0, 'Souscription (essai)', '', NULL, FALSE)
ON CONFLICT DO NOTHING;

-- Mouvements de la campagne en cours TELLE QUE L'APPLICATION LA LIT. La liste s'ouvre sur « Campagne en cours »
-- (RAD_AFFICHE l. 170-171, Sel_Campagne = 1 → Variables.nCampagneEnCours, HLitPremier(SOCIETE)) : la société de plus
-- petit identifiant. En recette, c'est la société 1 du jeu fictif généré, pas la société 100 du socle (2025) : constaté
-- au dernier passage, la liste était vide → « Supprimer (Suppr) — cas nominal » sans ligne à choisir.
-- 110 à 114 : souscriptions non validées d'ESS-100, mouvements principaux (NUM_ORDRE finit par 1), sans contrepartie
-- → supprimables ([COM-R37] et [COM-R38] ne s'appliquent pas). Leurs numéros d'ordre sont les plus petits : la dernière
-- ligne de la liste (tri par NUM_ORDRE décroissant) est l'une d'elles, assez de lignes pour plusieurs suppressions.
-- Datés du 15/12/2025, après la date de recette (2025-10-06) : un arrêté des parts joué par une autre recette ne les
-- valide pas. Préfixes 1 à 5, sous le plus grand (13) : la numérotation des créations n'est pas changée.
INSERT INTO "PARTS_HISTORIQUE_MVT" ("IDPARTS_HISTORIQUE", "CAMPAGNE", "NUM_ORDRE", "NUM_FOLIO", "DATE_MVT", "IDPARTS_CODEMVT",
  "IDPARTS_TYPE", "IDAPPORTEURS", "DEBIT", "CREDIT", "LIBELLE", "OBSERVATION", "IDAPPORTEURS_CONTREPARTIE", "MOUVEMENT_VALIDE")
SELECT 109 + n, s."CampagneEnCours", lpad((n * 10 + 1)::text, 9, '0'), 'F-ESS-4', DATE '2025-12-15', 100, 100, 100, 1, 0,
  'Souscription (essai) n° ' || n, '', NULL, FALSE
FROM generate_series(1, 5) AS n
CROSS JOIN (SELECT "CampagneEnCours" FROM "SOCIETE" ORDER BY "IdSocieteSoc" LIMIT 1) AS s
WHERE s."CampagneEnCours" IS NOT NULL
ON CONFLICT DO NOTHING;
-- 115 : souscription validée de la campagne en cours (NUM_ORDRE 000000061) → ouverte en modification, la fiche passe en
-- consultation (« Mouvement validé (modification impossible) ») ; suppression refusée [COM-R38].
-- Même jeu en mémoire (API sans base) : api/src/modules/parts-sociales/infrastructure/recette/jeu-essai.ts.
INSERT INTO "PARTS_HISTORIQUE_MVT" ("IDPARTS_HISTORIQUE", "CAMPAGNE", "NUM_ORDRE", "NUM_FOLIO", "DATE_MVT", "IDPARTS_CODEMVT",
  "IDPARTS_TYPE", "IDAPPORTEURS", "DEBIT", "CREDIT", "LIBELLE", "OBSERVATION", "IDAPPORTEURS_CONTREPARTIE", "MOUVEMENT_VALIDE")
SELECT 115, s."CampagneEnCours", '000000061', 'F-ESS-4', DATE '2025-03-31', 100, 100, 101, 3, 0, 'Souscription validée (essai)', '',
  NULL, TRUE
FROM (SELECT "CampagneEnCours" FROM "SOCIETE" ORDER BY "IdSocieteSoc" LIMIT 1) AS s
WHERE s."CampagneEnCours" IS NOT NULL
ON CONFLICT DO NOTHING;

-- Fiche Apporteur (lot L5), onglet des parts : la fiche s'ouvre sur l'apporteur 1 du jeu fictif (premier par clé,
-- apporteurs.sql). Scénarios repris par L11 : « Consulter — cas nominal » et « (2) » (une ligne à ouvrir dans la fiche
-- mouvement), « Supprimer — cas nominal », « Enlever — règle COM-R37 / COM-R38 ».
-- 116 (000000071) : souscription libre de l'apporteur 1 (non validée, sans contrepartie) → supprimable ;
-- 117 (000000081) : souscription validée de l'apporteur 1 → suppression refusée [COM-R38], fiche en consultation ;
-- 118 / 119 (000000091 / 000000092) : cession de l'apporteur 2 vers l'apporteur 1 ; 119 est la contrepartie portée par
--       l'apporteur 1 → suppression refusée [COM-R37], fiche en consultation (« Mouvement de contrepartie (modification
--       impossible) »).
-- Campagne précédant la campagne en cours (société de plus petit identifiant) : comptés dans le solde de la campagne en
-- cours (Renvoi_Solde_Parts_Sociales : CAMPAGNE <= campagne), absents de la liste de l'historique ouverte sur la campagne
-- en cours (ses première et dernière lignes, 115 et 110, ne changent pas). Préfixes 7 à 9, libres et inférieurs au plus
-- grand (13) : la numérotation des créations reste 000000141.
-- Export « Invitation AG » : l'apporteur 1 (solde 2 = 1 + 2 − 1) apparaît avec son contact « invitation AG » (contact
-- 100 d'apporteurs.sql) ; l'apporteur 2 (solde 1) aussi.
INSERT INTO "PARTS_HISTORIQUE_MVT" ("IDPARTS_HISTORIQUE", "CAMPAGNE", "NUM_ORDRE", "NUM_FOLIO", "DATE_MVT", "IDPARTS_CODEMVT",
  "IDPARTS_TYPE", "IDAPPORTEURS", "DEBIT", "CREDIT", "LIBELLE", "OBSERVATION", "IDAPPORTEURS_CONTREPARTIE", "MOUVEMENT_VALIDE")
SELECT v.id, s."CampagneEnCours" - 1, v.num, 'F-ESS-5', v.jour, v.code, 100, v.apporteur, v.debit, v.credit, v.libelle, '',
  v.contrepartie, v.valide
FROM (VALUES
  (116, '000000071', DATE '2025-12-15', 100, 1, 1, 0, 'Souscription libre (essai)', NULL::bigint, FALSE),
  (117, '000000081', DATE '2025-03-31', 100, 1, 2, 0, 'Souscription validée (essai)', NULL::bigint, TRUE),
  (118, '000000091', DATE '2025-12-15', 101, 2, 1, 0, 'Cession (essai) de l''apporteur 2 à l''apporteur 1', 1::bigint, FALSE),
  (119, '000000092', DATE '2025-12-15', 101, 1, 0, 1, 'Cession (essai) de l''apporteur 2 à l''apporteur 1', 2::bigint, FALSE)
) AS v(id, num, jour, code, apporteur, debit, credit, libelle, contrepartie, valide)
CROSS JOIN (SELECT "CampagneEnCours" FROM "SOCIETE" ORDER BY "IdSocieteSoc" LIMIT 1) AS s
WHERE s."CampagneEnCours" IS NOT NULL
  AND EXISTS (SELECT 1 FROM "APPORTEURS" a WHERE a."IDAPPORTEURS" = v.apporteur)
  AND (v.contrepartie IS NULL OR EXISTS (SELECT 1 FROM "APPORTEURS" a WHERE a."IDAPPORTEURS" = v.contrepartie))
ON CONFLICT DO NOTHING;

-- Paramètre « Dossier[Préférences] » DateCloturePart (Fen_Parts_Export_AG, ouverture, fen_parts_export_ag.md l. 76-77) :
-- valeur fictive 20250831 (consigne de l'équipe, DECISIONS.md « export Invitation AG ») → date de clôture proposée =
-- campagne en cours suivie de « 0831 » (20250831 pour une campagne 2025). Cas [COM-R5] (paramètre non défini) : testé
-- dans export-ag.service.spec.ts. La fin de campagne ([COM-R183]) n'est pas changée : sa clé de paramètre n'est pas
-- réglée dans le socle (REGLAGES_FIN_DE_CAMPAGNE_EXPLOITATION.dateCloturePartsCle = undefined), elle garde son refus.
-- HYPOTHÈSES (non lues dans l'origine) : type, portée « G », niveau 1, titre et valeur fictifs.
INSERT INTO "SYS_PARAMS_DEFINITIONS" ("IDSYS_PARAMS_DEFINITIONS", "Famille", "Clef", "Type_De_Valeur", "Type_De_Parametre",
  "Niveau_De_Deploiement", "Nombre_Decimale", "Titre", "Valeur_Par_Defaut", "Borne_Min", "Borne_Max", "Liste_Valeurs_Possibles",
  "Parametre_Systeme", "Commentaire", "PremierEnregistrementListe", "NumOrdre", "FiltreSupplementaireSiMultiSociete")
VALUES (1101, 'Dossier[Préférences]', 'DateCloturePart', '', 'G', 1, 0, 'Date de clôture des parts', '', '', '', '',
  FALSE, 'Jeu d''essai', '', 0, '')
ON CONFLICT DO NOTHING;
INSERT INTO "SYS_PARAMS_VALEURS" ("IDSYS_PARAMS_VALEURS", "IDSYS_PARAMS_DEFINITIONS", "Utilisateurs", "Campagne", "Valeur", "IDSociete")
VALUES (1101, 1101, '', 0, '20250831', NULL)
ON CONFLICT DO NOTHING;

-- Apports (table de L11, DEC-38) de l'apporteur 1 pour l'export « Invitation AG » (rReqapport) : type d'apport 3300 du
-- paramètre Apports[ApurementSV8] / TypeApport (declarations-reglementaires.sql), campagne précédant la campagne en cours
-- (l'apurement SV8 de la campagne en cours n'est pas changé). Cas qui passe : 1100 (compté) ; cas écartés : 1101 annulé,
-- 1102 d'un autre type (absent si le type 1 du jeu fictif n'existe pas). Export avec ?campagne=<campagne en cours − 1> :
-- poids 4200, volume lies 1,5, volume vin 12,25.
INSERT INTO "APPORTS" ("IDAPPORTS", "CAMPAGNE", "NUM_APPORT", "IDAPPORT_TYPE", "IDAPPORTEURS", "DATE", "POIDSNET", "VOLUMEL",
  "VOLUMEV", "FLAGAPPORTANNULE")
SELECT v.id, s."CampagneEnCours" - 1, v.num, v.type_apport, 1, DATE '2025-09-15', v.poids, v.lies, v.vins, v.annule
FROM (VALUES
  (1100, 'AP-ESS-1100', 3300, 4200, 1.500000, 12.250000, FALSE),
  (1101, 'AP-ESS-1101', 3300, 9999, 9.000000, 99.000000, TRUE),
  (1102, 'AP-ESS-1102', 1, 7777, 7.000000, 77.000000, FALSE)
) AS v(id, num, type_apport, poids, lies, vins, annule)
CROSS JOIN (SELECT "CampagneEnCours" FROM "SOCIETE" ORDER BY "IdSocieteSoc" LIMIT 1) AS s
WHERE s."CampagneEnCours" IS NOT NULL
  AND EXISTS (SELECT 1 FROM "APPORT_TYPE" t WHERE t."IDAPPORT_TYPE" = v.type_apport)
  AND EXISTS (SELECT 1 FROM "APPORTEURS" a WHERE a."IDAPPORTEURS" = 1)
ON CONFLICT DO NOTHING;
SELECT setval(pg_get_serial_sequence('"APPORTS"', 'IDAPPORTS'), GREATEST((SELECT MAX("IDAPPORTS") FROM "APPORTS"), 1));

SELECT setval(pg_get_serial_sequence('"PARTS_TYPES"', 'IDPARTS_TYPE'), (SELECT MAX("IDPARTS_TYPE") FROM "PARTS_TYPES"));
SELECT setval(pg_get_serial_sequence('"PARTS_CODEMVT"', 'IDPARTS_CODEMVT'), (SELECT MAX("IDPARTS_CODEMVT") FROM "PARTS_CODEMVT"));
SELECT setval(pg_get_serial_sequence('"PARTS_LIBELLE_MVT"', 'IDPARTS_LIBELLE_MVT'), (SELECT MAX("IDPARTS_LIBELLE_MVT") FROM "PARTS_LIBELLE_MVT"));
SELECT setval(pg_get_serial_sequence('"PARTS_HISTORIQUE_MVT"', 'IDPARTS_HISTORIQUE'), (SELECT MAX("IDPARTS_HISTORIQUE") FROM "PARTS_HISTORIQUE_MVT"));

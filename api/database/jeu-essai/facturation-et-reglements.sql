-- Jeu d'essai du lot L8 « Facturation et règlements » : données FICTIVES, identifiants à partir de 100.
-- Chargé avant chaque recette ; INSERT … ON CONFLICT DO NOTHING (rejouable). « Aucun » s'écrit NULL.
-- Dépend du jeu d'essai du socle (SOCIETE.CampagneEnCours = 2025, ligne 100 de COMPTEURS) et du jeu fictif généré
-- (APPORTEURS 1 et 2, PAYS 1).
--
-- PREFACTURES_ENTETES.TYPE : 1 Collecte, 2 Apport, 3 Manuel (DECODE de Renvoyer_SQL_ListeSelection,
-- docs/origine/procedures-7.md l. 426) ; 4 Regroupement par HYPOTHÈSE du référent (DECISIONS.md), sans libellé d'origine.
--
-- Cas couverts (Fiche préfacture › « Edition facture », Liste des préfactures › passage en factures CO-FA-02) :
--   110 complète, manuelle (3)            → facturée (numéro tiré de COMPTEURS.COMPTEUR_FACTURES, date de la préfacture)
--   116 complète, regroupement (4)        → [COM-R294] acceptée, facturée
--   117 complète, type 0                  → [COM-R294] feu rouge « Type de préfacture non renseigné »
--   111 sans apporteur                    → [COM-R297] feu rouge « Apporteur non renseigné »
--   112 montant TTC à 0                   → [COM-R300] « Il y a des avertissements. Valider ? », facturée sur Oui
--   113 éclaté TVA à 19,6 % (taux 100 = 20 %) → [COM-R299] « Les taux de TVA de la préfacture ne sont pas à jour… »
--   114 déjà facturée (facture 110)       → garde sa facture ; exclue du passage en factures
--   115 sans ligne                        → [COM-R298] « Aucune ligne de produit dans la préfacture »
--   Passage en factures de la campagne 2025 sans sélection : 111, 113, 115, 117 (et 100 du socle, sans apporteur) sont en
--   anomalie → [COM-R205] « Présence d'anomalie(s)… Traitement annulé. » ; sélection [110, 112] → confirmation
--   [COM-R202] puis deux factures. Sélection [999] → [COM-R206] « Aucune Préfacture ne correspond à la sélection ».

-- BANQUES : deux comptes fictifs (code banque 99999 inexistant, numéros masqués) pour la liste et la fiche.
INSERT INTO "BANQUES" ("IDBANQUES", "T4RIBBANQ", "T4RIBGUI", "T4RIBCPTE", "T4RIBCLE", "T4RIBTITU", "T4RIBNOMBANQ",
  "T4RIBADRBANQ", "T4RIBNO", "T4BICCodeBANQ", "T4BICCodeIsoPays", "T4BICLocalisation", "T4BICBranchCode", "T4IBANCodePays",
  "T4IBANCle", "T4IBANBBAN", "T4RUM", "T4RUMDATE", "T4FRST", "NUM_CPT", "CODE_JOURNAL_CPT", "PREFIXE_CPT", "COMPTEUR_CPT",
  "Ville", "CodePostal", "IDPAYS")
VALUES
  (100, '99999', '00001', '00000000001', '00', 'Distillerie fictive', 'Banque fictive A', 'Adresse fictive', '001',
   'XXXX', 'FR', 'XX', 'XXX', 'FR', '00', '9999900001000000000010', 'RUM-ESSAI-100', '2024-01-15', FALSE,
   '512100', 'BQ1', 'A', 0, 'Commune d''essai', '99999', 1),
  (101, '99999', '00002', '00000000002', '00', 'Distillerie fictive', 'Banque fictive B', 'Adresse fictive', '002',
   'XXXX', 'FR', 'XX', 'XXX', 'FR', '00', '9999900002000000000020', 'RUM-ESSAI-101', '2024-06-01', TRUE,
   '512200', 'BQ2', 'B', 12, 'Commune d''essai', '99999', 1)
ON CONFLICT DO NOTHING;

-- BANQUES de volume (200 à 1199, 1 000 comptes fictifs « Banque volume NNNN ») : [FR-R53] (Ouvre_Fiche, modèle
-- Modele_Table_Mere, docs/origine/table_banques.md) ne pose sa question « Vous avez demandé à passer en modification sur …
-- fiche(s)… » qu'à partir de 1 000 lignes choisies (tout choisir, Ctrl+A) ; une seule ligne choisie ouvre la fiche.
-- Index unique ix_BANQUES_T4CLE ("T4RIBCLE", "T4RIBNO") : chaque ligne de volume a son couple propre (« V0 »/« V1 »
-- selon le millier, n° d'ordre sur 3 chiffres), sinon ON CONFLICT DO NOTHING n'en garderait qu'une.
INSERT INTO "BANQUES" ("IDBANQUES", "T4RIBBANQ", "T4RIBGUI", "T4RIBCPTE", "T4RIBCLE", "T4RIBTITU", "T4RIBNOMBANQ",
  "T4RIBADRBANQ", "T4RIBNO", "T4BICCodeBANQ", "T4BICCodeIsoPays", "T4BICLocalisation", "T4BICBranchCode", "T4IBANCodePays",
  "T4IBANCle", "T4IBANBBAN", "T4RUM", "T4RUMDATE", "T4FRST", "NUM_CPT", "CODE_JOURNAL_CPT", "PREFIXE_CPT", "COMPTEUR_CPT",
  "Ville", "CodePostal", "IDPAYS")
SELECT g, '99999', lpad(g::text, 5, '0'), lpad(g::text, 11, '0'), 'V' || (g / 1000)::text, 'Distillerie fictive',
  'Banque volume ' || lpad(g::text, 4, '0'), 'Adresse fictive', lpad((g % 1000)::text, 3, '0'), 'XXXX', 'FR', 'XX', 'XXX', 'FR', '00',
  '99999' || lpad(g::text, 5, '0') || lpad(g::text, 11, '0') || '00', 'RUM-VOLUME-' || lpad(g::text, 4, '0'), DATE '2024-01-01',
  FALSE, '512900', 'BQV', 'V', 0, 'Commune d''essai', '99999', 1
FROM generate_series(200, 1199) AS g
ON CONFLICT DO NOTHING;
SELECT setval(pg_get_serial_sequence('"BANQUES"', 'IDBANQUES'), (SELECT MAX("IDBANQUES") FROM "BANQUES"));

-- TVA_TAUX : taux d'essai 100 (20 %), référencé par l'éclaté TVA de la préfacture 113 (mémorisé à 19,6 %).
INSERT INTO "TVA_TAUX" ("IDTVA_TAUX", "CODE", "LIBELLE", "TAUX", "NUM_CPT")
VALUES (100, 'ESS-TVA-100', 'TVA d''essai normale', 20, '445710')
ON CONFLICT DO NOTHING;

-- TVA_TAUX (Liste des taux de TVA, Table_TVA_TAUX, et sa fiche Fiche_TVA_TAUX). Table servie par le module referentiel ;
-- contraintes uniques uq_TVA_TAUX_CODE et uq_TVA_TAUX_TAUX (les taux 10,5 et 20,5 du jeu fictif et 20 de la ligne 100
-- sont déjà pris). NUM_CPT en VARCHAR(12).
-- Cas qui passe : une fiche complète (code et libellé saisis, taux libre) s'enregistre.
-- Cas refusés : code ou libellé vide → Controle_Fiche_Local (docs/origine/fiche_tva_taux.md l. 744-747), « Saisie de la
-- fiche incorrecte. Les champs * sont obligatoires. » ; code déjà pris (ex. 'ESS-TVA-101') ou taux déjà pris (ex. 5,5)
-- → refus de la base.
-- 101 à 103 : trois taux réduits d'essai pour la liste et la fiche.
INSERT INTO "TVA_TAUX" ("IDTVA_TAUX", "CODE", "LIBELLE", "TAUX", "NUM_CPT")
VALUES
  (101, 'ESS-TVA-101', 'TVA d''essai réduite', 5.5, '445711'),
  (102, 'ESS-TVA-102', 'TVA d''essai intermédiaire', 10, '445712'),
  (103, 'ESS-TVA-103', 'TVA d''essai super réduite', 2.1, '445713')
ON CONFLICT DO NOTHING;

-- Taux de volume (1000 à 2099, 1 100 lignes « Taux volume NNNN », taux tous distincts de 50 à 51,099) : [FR-R38]
-- (Ouvre_Fiche, Modele_Table_Mere) ne pose sa question « Vous avez demandé à passer en modification sur … fiche(s)… »
-- qu'à partir de 1 000 lignes choisies (Ctrl+A), même après les suppressions des recettes. Aucune n'est référencée
-- (produits, préfactures) : « Supprimer (Suppr) — cas nominal » supprime la dernière ligne de la première page (tri par
-- identifiant), l'une d'elles, jamais 100 (référencée par la préfacture 113) ni 1 et 2 (jeu fictif).
INSERT INTO "TVA_TAUX" ("IDTVA_TAUX", "CODE", "LIBELLE", "TAUX", "NUM_CPT")
SELECT g, 'ESS-TVA-' || g, 'Taux volume ' || lpad(g::text, 4, '0'), 50 + (g - 1000) / 1000.0, '4457' || g
FROM generate_series(1000, 2099) AS g
ON CONFLICT DO NOTHING;
SELECT setval(pg_get_serial_sequence('"TVA_TAUX"', 'IDTVA_TAUX'), (SELECT MAX("IDTVA_TAUX") FROM "TVA_TAUX"));

-- PREFACTURES_ENTETES (table du socle, lue par la facturation).
INSERT INTO "PREFACTURES_ENTETES" ("IDPREFACTURES_ENTETES", "CAMPAGNE", "NUM_PREFACTURE", "DATE_PREFACTURE", "TYPE",
  "IDAPPORTEURS", "RAISON_SOCIALE", "TITRE", "MONTANT_HT", "MONTANT_TVA", "MONTANT_TTC", "ASSUJETTITVA")
VALUES
  (110, 2025, 'PF-ESS-110', '2025-09-15', 3, 1, 'Apporteur fictif 1', 'Préfacture complète', 1000, 0, 1000, FALSE),
  (111, 2025, 'PF-ESS-111', '2025-09-15', 3, NULL, 'Sans apporteur', 'Préfacture sans apporteur', 500, 0, 500, FALSE),
  (112, 2025, 'PF-ESS-112', '2025-09-16', 2, 2, 'Apporteur fictif 2', 'Préfacture à zéro', 0, 0, 0, FALSE),
  (113, 2025, 'PF-ESS-113', '2025-09-16', 3, 1, 'Apporteur fictif 1', 'TVA pas à jour', 100, 19.6, 119.6, TRUE),
  (114, 2025, 'PF-ESS-114', '2025-09-10', 1, 2, 'Apporteur fictif 2', 'Déjà facturée', 300, 0, 300, FALSE),
  (115, 2025, 'PF-ESS-115', '2025-09-17', 3, 1, 'Apporteur fictif 1', 'Sans ligne', 200, 0, 200, FALSE),
  (116, 2025, 'PF-ESS-116', '2025-09-18', 4, 1, 'Apporteur fictif 1', 'Regroupement', 400, 0, 400, FALSE),
  (117, 2025, 'PF-ESS-117', '2025-09-18', 0, 2, 'Apporteur fictif 2', 'Type non renseigné', 150, 0, 150, FALSE)
ON CONFLICT DO NOTHING;

-- Préfactures de la campagne en cours TELLE QUE L'APPLICATION LA LIT. La Liste des préfactures s'ouvre sur « Campagne
-- en cours » et « Préfactures non facturées » (RAD_AFFICHE, Sel_Campagne = 1, Sel_Type = 1), campagne lue sur la société
-- de plus petit identifiant (en recette : la société 1 du jeu fictif généré, pas la société 100 du socle, 2025).
-- Constaté au dernier passage : liste vide → « Modifier (Ctrl+M) » et « Consulter » sans ligne à choisir (« Aucune ligne
-- sélectionnée… », fiche jamais ouverte), « Supprimer (Suppr) » sans question ni écriture (ECHECS.md).
-- 2000 à 3119 : 1 120 préfactures manuelles fictives « PF-VOL-NNNN », sans ligne, sans éclaté TVA ni facture (supprimables :
-- aucune clé étrangère vers elles). La liste est triée par numéro décroissant et paginée par 50 : la première page montre
-- PF-VOL-3119 à PF-VOL-3070 ; « Supprimer (Suppr) — cas nominal » supprime la dernière ligne de cette page, l'une d'elles,
-- et la marge couvre les suppressions des recettes successives. Rien n'est inséré si aucune société n'a de campagne (> 0).
-- Volume : [FR-R23] (Ouvre_Fiche, Modele_Table_Mere, docs/specs/table_prefactures_entetes.md l. 348) ne pose sa question
-- « Vous avez demandé à passer en modification sur … fiche(s)… » qu'à partir de 1 000 lignes choisies (Ctrl+A) parmi les
-- lignes affichées avec les filtres par défaut (campagne en cours, non facturées) ; une seule ligne choisie ouvre la fiche.
INSERT INTO "PREFACTURES_ENTETES" ("IDPREFACTURES_ENTETES", "CAMPAGNE", "NUM_PREFACTURE", "DATE_PREFACTURE", "TYPE",
  "IDAPPORTEURS", "RAISON_SOCIALE", "TITRE", "MONTANT_HT", "MONTANT_TVA", "MONTANT_TTC", "ASSUJETTITVA")
SELECT g, s."CampagneEnCours", 'PF-VOL-' || g, DATE '2025-10-01', 3, 1, 'Apporteur fictif 1',
  'Préfacture volume ' || g, 100, 0, 100, FALSE
FROM generate_series(2000, 3119) AS g
CROSS JOIN (SELECT "CampagneEnCours" FROM "SOCIETE" ORDER BY "IdSocieteSoc" LIMIT 1) AS s
WHERE s."CampagneEnCours" > 0
ON CONFLICT DO NOTHING;
SELECT setval(pg_get_serial_sequence('"PREFACTURES_ENTETES"', 'IDPREFACTURES_ENTETES'),
  (SELECT MAX("IDPREFACTURES_ENTETES") FROM "PREFACTURES_ENTETES"));

INSERT INTO "PREFACTURES_LIGNES" ("IDPREFACTURES_LIGNES", "IDPREFACTURES_ENTETES", "NUM_LIGNE", "LIBELLE_PRODUITS_PAIEMENT",
  "QTE", "DEGRE", "ALCP", "PU", "PN", "TVA_TAUX")
VALUES
  (110, 110, 1, 'Produit de paiement d''essai', 10, 0, 0, 100, 1000, 0),
  (111, 111, 1, 'Produit de paiement d''essai', 5, 0, 0, 100, 500, 0),
  (112, 112, 1, 'Produit de paiement d''essai', 0, 0, 0, 100, 0, 0),
  (113, 113, 1, 'Produit de paiement d''essai', 1, 0, 0, 100, 100, 19.6),
  (114, 114, 1, 'Produit de paiement d''essai', 3, 0, 0, 100, 300, 0),
  (116, 116, 1, 'Produit de paiement d''essai', 4, 0, 0, 100, 400, 0),
  (117, 117, 1, 'Produit de paiement d''essai', 1, 0, 0, 150, 150, 0)
ON CONFLICT DO NOTHING;

INSERT INTO "PREFACTURES_TVA_DETAIL" ("IDPREFACTURES_TVA_DETAIL", "IDPREFACTURES_ENTETES", "IDTVA_TAUX", "CODE_TVA_TAUX",
  "TVA_TAUX", "MONTANT_HT", "MONTANT_TVA", "MONTANT_TTC")
VALUES (110, 113, 100, 'ESS-TVA-100', 19.6, 100, 19.6, 119.6)
ON CONFLICT DO NOTHING;

-- FACTURES_ENTETES : facture de la préfacture 114 (liste des factures non vide ; 114 « déjà facturée »).
INSERT INTO "FACTURES_ENTETES" ("IDFACTURES_ENTETES", "IDPREFACTURES_ENTETES", "NUM_FACTURE", "DATE_FACTURE", "PAYEE")
VALUES (110, 114, 'E00000114', '2025-09-10', FALSE)
ON CONFLICT DO NOTHING;

-- SYS_PARAMS_DEFINITIONS : « Comptabilité[Préférences] » / « Prefixe_Fact », lu par Genere_Num_Facture (Parametre_Lit,
-- [COM-R5] refuse un paramètre non défini). HYPOTHÈSES (non lues dans l'origine) : type booléen « B », paramètre général
-- « G », niveau 1, valeur par défaut 0 (numéro sur 9 chiffres sans préfixe de campagne), titre fictif.
INSERT INTO "SYS_PARAMS_DEFINITIONS" ("IDSYS_PARAMS_DEFINITIONS", "Famille", "Clef", "Type_De_Valeur", "Type_De_Parametre",
  "Niveau_De_Deploiement", "Nombre_Decimale", "Titre", "Valeur_Par_Defaut", "Borne_Min", "Borne_Max", "Liste_Valeurs_Possibles",
  "Parametre_Systeme", "Commentaire", "PremierEnregistrementListe", "NumOrdre", "FiltreSupplementaireSiMultiSociete")
VALUES (180, 'Comptabilité[Préférences]', 'Prefixe_Fact', 'B', 'G', 1, 0, 'Préfixer le n° de facture par la campagne', '0', '',
  '', '', FALSE, 'Jeu d''essai', '', 0, '')
ON CONFLICT DO NOTHING;

-- SYS_PARAMS_DEFINITIONS : « Dossier[Options] » / « ComptabilitéParSIte », lu par Génération des préfactures
-- (Parametre_Lit, controles_champs l. 234 et l. 238, docs/origine/fen_generation_prefactures.md) : à « 1 », le site
-- d'apport est obligatoire en génération sur les apports → [FR-R15] « Site d'apport non sélectionné » si aucun site n'est
-- choisi (cas refusé), « Visualiser » possible dès qu'un site est choisi (cas qui passe). HYPOTHÈSES (non lues dans
-- l'origine) : type booléen « B », paramètre général « G », niveau 1 ; valeur « 1 » choisie pour la recette, titre fictif.
INSERT INTO "SYS_PARAMS_DEFINITIONS" ("IDSYS_PARAMS_DEFINITIONS", "Famille", "Clef", "Type_De_Valeur", "Type_De_Parametre",
  "Niveau_De_Deploiement", "Nombre_Decimale", "Titre", "Valeur_Par_Defaut", "Borne_Min", "Borne_Max", "Liste_Valeurs_Possibles",
  "Parametre_Systeme", "Commentaire", "PremierEnregistrementListe", "NumOrdre", "FiltreSupplementaireSiMultiSociete")
VALUES (181, 'Dossier[Options]', 'ComptabilitéParSIte', 'B', 'G', 1, 0, 'Comptabilité tenue par site', '1', '',
  '', '', FALSE, 'Jeu d''essai', '', 0, '')
ON CONFLICT DO NOTHING;

-- BASE_PAIEMENT_COLLECTE (table du lot L10, DEC-31), lue par la Liste des collectes (Table_BASE_PAIEMENT_COLLECTE) et la
-- Fiche Collecte. Index unique ix_BASE_PAIEMENT_COLLECTE_CAMPAGNEIDAPPORTEURS ("CAMPAGNE", "IDAPPORTEURS") : une collecte
-- par apporteur et par campagne. Les collectes 100 à 105 appartiennent au jeu d'essai des dialogues communs (L20).
-- 110 : apporteur fictif 1, campagne en cours 2025, MONTANT = Arrondi(ALCOOL * TARIF, 2) (Maj_Champ).
-- 111 : apporteur fictif 2, rattachée à la préfacture 114 → « Numéro de facture » E00000114 (RADAffiche_Local).
INSERT INTO "BASE_PAIEMENT_COLLECTE" ("IDBASE_PAIEMENT_COLLECTE", "IDAPPORTEURS", "CAMPAGNE", "ALCOOL", "TARIF", "MONTANT",
  "IDPREFACTURES_ENTETES")
VALUES
  (110, 1, 2025, 15.250000, 2.400000, 36.600000, NULL),
  (111, 2, 2025, 9.125000, 3.300000, 30.110000, 114)
ON CONFLICT DO NOTHING;

-- Collectes de volume de la campagne 2025 : [FR-R28] (Ouvre_Fiche, Modele_Table_Mere) ne pose sa question « Vous avez
-- demandé à passer en modification sur … fiche(s)… » qu'à partir de 1 000 lignes choisies (Ctrl+A), et « Supprimer
-- (Suppr) — cas nominal » supprime la dernière ligne de la première page (tri par identifiant) : l'une d'elles, jamais
-- 101 à 103 (ZI_COLLECTE, L20) ni 110 et 111.
-- Apporteurs fictifs « ESS-n » d'apporteurs.sql, à partir de 1050 seulement : les premiers (« ESS-1000 » à « ESS-104x »)
-- remplissent la première page de la liste des apporteurs, dont la dernière ligne est supprimée par sa recette ; une
-- collecte la rendrait insupprimable. Aucune erreur de clé étrangère si apporteurs.sql n'est pas chargé (SELECT vide).
INSERT INTO "BASE_PAIEMENT_COLLECTE" ("IDBASE_PAIEMENT_COLLECTE", "IDAPPORTEURS", "CAMPAGNE", "ALCOOL", "TARIF", "MONTANT",
  "IDPREFACTURES_ENTETES")
SELECT a."IDAPPORTEURS", a."IDAPPORTEURS", 2025, 10.000000, 2.500000, 25.000000, NULL
FROM "APPORTEURS" a
WHERE a."IDAPPORTEURS" BETWEEN 1050 AND 2000
ON CONFLICT DO NOTHING;

-- Complément de volume : 60 apporteurs fictifs INACTIFS (absents de la liste des apporteurs ouverte sur « Actifs » et des
-- listes d'apporteurs actifs des fiches), codes « ESS-COL-3000 » à « ESS-COL-3059 », pour dépasser 1 000 collectes en
-- 2025 avec une marge (suppressions des recettes) : 951 + 60 + 5 (101 à 103, 110, 111).
INSERT INTO "APPORTEURS" ("IDAPPORTEURS", "CODE_APPORTEUR", "EST_INACTIF", "RAISON_SOCIALE", "NOM", "PRENOM", "NOCVI_EVV",
  "CODEPOSTAL", "VILLE", "AdresseElectronique")
SELECT n, 'ESS-COL-' || n, TRUE, 'Exploitation d''essai collecte n° ' || n, 'Essai', 'Collecte ' || n,
  'CVI' || lpad(n::text, 7, '0'), '99999', 'Commune d''essai', ''
FROM generate_series(3000, 3059) AS n
ON CONFLICT DO NOTHING;
SELECT setval(pg_get_serial_sequence('"APPORTEURS"', 'IDAPPORTEURS'), (SELECT MAX("IDAPPORTEURS") FROM "APPORTEURS"));

INSERT INTO "BASE_PAIEMENT_COLLECTE" ("IDBASE_PAIEMENT_COLLECTE", "IDAPPORTEURS", "CAMPAGNE", "ALCOOL", "TARIF", "MONTANT",
  "IDPREFACTURES_ENTETES")
SELECT a."IDAPPORTEURS", a."IDAPPORTEURS", 2025, 8.000000, 2.000000, 16.000000, NULL
FROM "APPORTEURS" a
WHERE a."IDAPPORTEURS" BETWEEN 3000 AND 3059
ON CONFLICT DO NOTHING;
-- Collectes de la campagne en cours TELLE QUE L'APPLICATION LA LIT. La Liste des collectes s'ouvre sur « Campagne en
-- cours » (RAD_AFFICHE, Sel_Campagne = 1 → Variables.nCampagneEnCours), posée par HLitPremier(SOCIETE) : la société
-- de plus petit identifiant (api/src/core/socle/ports-du-socle.ts). En recette, c'est la société 1 du jeu fictif généré
-- (recette/donnees/jeu-essai.sql), pas la société 100 du socle (2025) : constaté au dernier passage, la liste était vide
-- ou presque → [FR-R28] sans question, [FR-R29] et « Consulter » sans ligne à choisir (ECHECS.md).
-- 1 100 apporteurs fictifs INACTIFS propres au lot (« ESS-COL-3000 » à « ESS-COL-4099 », absents des listes d'apporteurs
-- actifs), et une collecte chacun dans cette campagne (identifiants 5000 à 6099), sans dépendre de l'ordre de chargement
-- d'apporteurs.sql : Ctrl+A choisit plus de 1 000 lignes même après les suppressions des recettes (« Supprimer (Suppr) —
-- cas nominal » supprime la dernière ligne de la première page, l'une d'elles). Rien n'est inséré si aucune société
-- n'a de campagne (> 0) ; si la campagne lue est 2025, les couples (2025, 3000 à 3059) déjà présents sont ignorés
-- (index unique CAMPAGNE + IDAPPORTEURS, ON CONFLICT DO NOTHING).
INSERT INTO "APPORTEURS" ("IDAPPORTEURS", "CODE_APPORTEUR", "EST_INACTIF", "RAISON_SOCIALE", "NOM", "PRENOM", "NOCVI_EVV",
  "CODEPOSTAL", "VILLE", "AdresseElectronique")
SELECT n, 'ESS-COL-' || n, TRUE, 'Exploitation d''essai collecte n° ' || n, 'Essai', 'Collecte ' || n,
  'CVI' || lpad(n::text, 7, '0'), '99999', 'Commune d''essai', ''
FROM generate_series(3060, 4099) AS n
ON CONFLICT DO NOTHING;
SELECT setval(pg_get_serial_sequence('"APPORTEURS"', 'IDAPPORTEURS'), (SELECT MAX("IDAPPORTEURS") FROM "APPORTEURS"));

INSERT INTO "BASE_PAIEMENT_COLLECTE" ("IDBASE_PAIEMENT_COLLECTE", "IDAPPORTEURS", "CAMPAGNE", "ALCOOL", "TARIF", "MONTANT",
  "IDPREFACTURES_ENTETES")
SELECT a."IDAPPORTEURS" + 2000, a."IDAPPORTEURS", s."CampagneEnCours", 8.000000, 2.000000, 16.000000, NULL
FROM "APPORTEURS" a
CROSS JOIN (SELECT "CampagneEnCours" FROM "SOCIETE" ORDER BY "IdSocieteSoc" LIMIT 1) AS s
WHERE a."IDAPPORTEURS" BETWEEN 3000 AND 4099
  AND s."CampagneEnCours" > 0
ON CONFLICT DO NOTHING;

SELECT setval(pg_get_serial_sequence('"BASE_PAIEMENT_COLLECTE"', 'IDBASE_PAIEMENT_COLLECTE'),
  (SELECT MAX("IDBASE_PAIEMENT_COLLECTE") FROM "BASE_PAIEMENT_COLLECTE"));

-- EXPORTS_COMPTABLES (Liste des extractions comptables, Table_EXPORTS_COMPTABLES ; table lue par la liste et sa fiche).
-- La liste s'ouvre sur « Campagne en cours » (RAD_AFFICHE, Sel_Campagne = 1 → Variables.nCampagneEnCours), lue sur la
-- société de plus petit identifiant (en recette : la société 1 du jeu fictif généré, pas la société 100 du socle).
-- Constaté au dernier passage : seule l'extraction 1 du jeu fictif y figurait ; ses factures fictives 1 et 2 la
-- rattachent (IDEXPORTS_COMPTABLES_FACTURE), sa suppression est refusée par la base (« Supprimer (Suppr) — cas nominal »
-- en 400), et elle était choisie par tous les scénarios (ECHECS.md).
-- 100 et 101 : deux extractions d'essai de la campagne 2025 (facturation, règlements), sans facture rattachée.
INSERT INTO "EXPORTS_COMPTABLES" ("IDEXPORTS_COMPTABLES", "DATE_EXPORT", "GENERATION_FACTURATION", "GENERATION_REGLEMENT",
  "CAMPAGNE", "TYPE", "DATE_DU", "DATE_AU", "FACTURE_DISTILLERIE", "FACTURE_GROUPEMENT", "LIBELLE_COMPTABLE", "LIBELLE")
VALUES
  (100, '2025-10-01', TRUE, FALSE, 2025, 1, '2025-09-01', '2025-09-30', TRUE, FALSE, 'Factures sept. essai', 'Extraction d''essai des factures de septembre'),
  (101, '2025-10-15', FALSE, TRUE, 2025, 1, '2025-09-01', '2025-09-30', FALSE, TRUE, 'Règlements sept. essai', 'Extraction d''essai des règlements de septembre')
ON CONFLICT DO NOTHING;

-- Extractions de volume (1000 à 2099, 1 100 lignes « Extraction volume NNNN ») dans la campagne en cours TELLE QUE
-- L'APPLICATION LA LIT, sans facture rattachée (supprimables) : [FR-R33] (Ouvre_Fiche, Modele_Table_Mere,
-- docs/origine/table_exports_comptables.md l. 456-465) ne pose sa question « Vous avez demandé à passer en modification
-- sur … fiche(s)… » qu'à partir de 1 000 lignes choisies (Ctrl+A), même après les suppressions des recettes ; la liste,
-- triée par numéro décroissant et paginée, montre en première page 2099 à 2050 : « Supprimer (Suppr) — cas nominal »
-- supprime la dernière ligne de cette page, l'une d'elles. Rien n'est inséré si aucune société n'a de campagne (> 0).
INSERT INTO "EXPORTS_COMPTABLES" ("IDEXPORTS_COMPTABLES", "DATE_EXPORT", "GENERATION_FACTURATION", "GENERATION_REGLEMENT",
  "CAMPAGNE", "TYPE", "DATE_DU", "DATE_AU", "FACTURE_DISTILLERIE", "FACTURE_GROUPEMENT", "LIBELLE_COMPTABLE", "LIBELLE")
SELECT g, DATE '2025-11-01', TRUE, FALSE, s."CampagneEnCours", 1, DATE '2025-10-01', DATE '2025-10-31', TRUE, FALSE,
  'Volume ' || lpad(g::text, 4, '0'), 'Extraction volume ' || lpad(g::text, 4, '0')
FROM generate_series(1000, 2099) AS g
CROSS JOIN (SELECT "CampagneEnCours" FROM "SOCIETE" ORDER BY "IdSocieteSoc" LIMIT 1) AS s
WHERE s."CampagneEnCours" > 0
ON CONFLICT DO NOTHING;
SELECT setval(pg_get_serial_sequence('"EXPORTS_COMPTABLES"', 'IDEXPORTS_COMPTABLES'),
  (SELECT MAX("IDEXPORTS_COMPTABLES") FROM "EXPORTS_COMPTABLES"));

-- MODE_REGLEMENT (Liste des modes de règlement, Table_MODE_REGLEMENT, et sa fiche). Table servie par le module
-- imports-de-donnees ; codes fictifs « ESS-… » (contrainte unique uq_MODE_REGLEMENT_CODE).
-- 100 à 103 : quatre modes d'essai pour la liste et la fiche.
INSERT INTO "MODE_REGLEMENT" ("IDMODE_REGLEMENT", "CODE", "LIBELLE", "CODE_GC")
VALUES
  (100, 'ESS-CHQ', 'Chèque (essai)', 'GC-CHQ'),
  (101, 'ESS-VIR', 'Virement (essai)', 'GC-VIR'),
  (102, 'ESS-PRLV', 'Prélèvement (essai)', 'GC-PRLV'),
  (103, 'ESS-ESP', 'Espèces (essai)', 'GC-ESP')
ON CONFLICT DO NOTHING;

-- Modes de volume (1000 à 2099, 1 100 lignes « Mode volume NNNN ») : [FR-R3] (Ouvre_Fiche, Modele_Table_Mere) ne pose
-- sa question « Vous avez demandé à passer en modification sur … fiche(s)… » qu'à partir de 1 000 lignes choisies
-- (Ctrl+A), même après les suppressions des recettes. Aucune n'est référencée (apporteurs, préfactures, virements) :
-- « Supprimer (Suppr) — cas nominal » supprime la dernière ligne de la première page (tri par identifiant), l'une d'elles.
INSERT INTO "MODE_REGLEMENT" ("IDMODE_REGLEMENT", "CODE", "LIBELLE", "CODE_GC")
SELECT g, 'ESS-MR-' || g, 'Mode volume ' || lpad(g::text, 4, '0'), 'GC-' || g
FROM generate_series(1000, 2099) AS g
ON CONFLICT DO NOTHING;
SELECT setval(pg_get_serial_sequence('"MODE_REGLEMENT"', 'IDMODE_REGLEMENT'),
  (SELECT MAX("IDMODE_REGLEMENT") FROM "MODE_REGLEMENT"));

-- VIREMENTS (Liste des virements, Table_VIREMENTS, et sa fiche Fiche_VIREMENTS). La liste s'ouvre sur « Campagne en
-- cours » (RAD_AFFICHE l. 171-173, Sel_Campagne = 1 → Variables.nCampagneEnCours), lue sur la société de plus petit
-- identifiant (en recette : la société 1 du jeu fictif généré), et se trie par numéro décroissant (maquette).
-- Constaté au dernier passage : seul le virement 1 du jeu fictif y figurait ; ses factures fictives 1 et 2 le
-- rattachent (FACTURES_ENTETES.IDVIREMENTS), et « Supprimer (Suppr) — cas nominal », qui supprime la DERNIÈRE ligne
-- (le plus petit numéro, donc toujours 1), était refusé par la base (400, ECHECS.md).
-- 100 à 102 : trois virements d'essai de cette campagne (banques fictives 100 et 101, mode « Virement (essai) »).
-- Rien n'est inséré si aucune société n'a de campagne (> 0).
INSERT INTO "VIREMENTS" ("IDVIREMENTS", "DATE_VIREMENT", "IDBANQUES", "IDMODE_REGLEMENT", "DATE_DU", "DATE_AU", "TYPE",
  "CAMPAGNE", "LIBELLE", "IDSITES_DISTILLERIES")
SELECT v.id, v.date_virement, v.banque, 101, v.du, v.au, v.type, s."CampagneEnCours", v.libelle, NULL
FROM (VALUES
  (100, DATE '2025-10-05', 100, DATE '2025-09-01', DATE '2025-09-30', 2, 'Virement d''essai apports septembre'),
  (101, DATE '2025-11-05', 101, DATE '2025-10-01', DATE '2025-10-31', 1, 'Virement d''essai collectes octobre'),
  (102, DATE '2025-12-05', 100, DATE '2025-11-01', DATE '2025-11-30', 3, 'Virement d''essai manuel novembre')
) AS v(id, date_virement, banque, du, au, type, libelle)
CROSS JOIN (SELECT "CampagneEnCours" FROM "SOCIETE" ORDER BY "IdSocieteSoc" LIMIT 1) AS s
WHERE s."CampagneEnCours" > 0
ON CONFLICT DO NOTHING;

-- VIREMENTS de volume (1000 à 2099, 1 100 virements fictifs « Virement volume NNNN » de la campagne en cours, banque
-- fictive 100, mode 101) : [FR-R43] (Ouvre_Fiche, Modele_Table_Mere, docs/specs/table_virements.md l. 101) ne pose sa
-- question « Vous avez demandé à passer en modification sur … fiche(s)… » qu'à partir de 1 000 lignes choisies (Ctrl+A)
-- parmi les lignes affichées (campagne en cours). Aucune facture ne s'y rattache. Tri par numéro décroissant : la
-- dernière ligne reste le plus petit numéro (1 du jeu fictif), « Supprimer (Suppr) — cas nominal » n'y touche pas.
INSERT INTO "VIREMENTS" ("IDVIREMENTS", "DATE_VIREMENT", "IDBANQUES", "IDMODE_REGLEMENT", "DATE_DU", "DATE_AU", "TYPE",
  "CAMPAGNE", "LIBELLE", "IDSITES_DISTILLERIES")
SELECT g, DATE '2025-10-15', 100, 101, DATE '2025-09-01', DATE '2025-09-30', 3, s."CampagneEnCours",
  'Virement volume ' || lpad(g::text, 4, '0'), NULL
FROM generate_series(1000, 2099) AS g
CROSS JOIN (SELECT "CampagneEnCours" FROM "SOCIETE" ORDER BY "IdSocieteSoc" LIMIT 1) AS s
WHERE s."CampagneEnCours" > 0
ON CONFLICT DO NOTHING;
SELECT setval(pg_get_serial_sequence('"VIREMENTS"', 'IDVIREMENTS'), (SELECT MAX("IDVIREMENTS") FROM "VIREMENTS"));

-- Les factures fictives 1 et 2 passent du virement 1 au virement d'essai 100 (même campagne) : la fiche du virement
-- 100 montre des factures, et le virement 1, dernière ligne de la liste, n'est plus référencé, donc supprimable.
-- SEULE MISE À JOUR du fichier (pas d'INSERT possible sous l'identifiant 1) : rejouable, sans effet si le virement
-- 100 n'a pas été créé ou si les factures ne pointent plus sur 1. À relire par l'équipe (jeu fictif généré modifié).
UPDATE "FACTURES_ENTETES" SET "IDVIREMENTS" = 100
WHERE "IDFACTURES_ENTETES" IN (1, 2) AND "IDVIREMENTS" = 1
  AND EXISTS (SELECT 1 FROM "VIREMENTS" WHERE "IDVIREMENTS" = 100);

-- RACINE_COMPTABLE (Liste des racines comptables, Table_RACINE_COMPTABLE, et sa fiche). Table servie par le module
-- imports-de-donnees ; codes fictifs « ESS-… » (contrainte unique uq_RACINE_COMPTABLE_CODE ; RACINE_COMPTABLE en
-- VARCHAR(8)). Cas qui passe : une fiche complète s'enregistre. Cas refusé : un code déjà pris (ex. 'ESS-411') est refusé
-- par la base ; une fiche dont code, libellé ou racine est vide est refusée par Controle_Fiche_Local (champs obligatoires).
-- 100 à 103 : quatre racines d'essai pour la liste et la fiche.
INSERT INTO "RACINE_COMPTABLE" ("IDRACINE_COMPTABLE", "CODE", "LIBELLE", "RACINE_COMPTABLE")
VALUES
  (100, 'ESS-411', 'Clients apporteurs (essai)', '411ESS'),
  (101, 'ESS-401', 'Fournisseurs (essai)', '401ESS'),
  (102, 'ESS-512', 'Banque (essai)', '512ESS'),
  (103, 'ESS-706', 'Prestations (essai)', '706ESS')
ON CONFLICT DO NOTHING;

-- Racines de volume (1000 à 2099, 1 100 lignes) : [FR-R48] (Ouvre_Fiche, Modele_Table_Mere) ne pose sa question
-- « Vous avez demandé à passer en modification sur … fiche(s)… » qu'à partir de 1 000 lignes choisies (Ctrl+A), même
-- après les suppressions des recettes. Aucune n'est référencée : « Supprimer (Suppr) — cas nominal » supprime la dernière
-- ligne de la première page (tri par identifiant), l'une d'elles.
INSERT INTO "RACINE_COMPTABLE" ("IDRACINE_COMPTABLE", "CODE", "LIBELLE", "RACINE_COMPTABLE")
SELECT g, 'ESS-RC-' || g, 'Racine volume ' || lpad(g::text, 4, '0'), '9' || g
FROM generate_series(1000, 2099) AS g
ON CONFLICT DO NOTHING;
SELECT setval(pg_get_serial_sequence('"RACINE_COMPTABLE"', 'IDRACINE_COMPTABLE'),
  (SELECT MAX("IDRACINE_COMPTABLE") FROM "RACINE_COMPTABLE"));

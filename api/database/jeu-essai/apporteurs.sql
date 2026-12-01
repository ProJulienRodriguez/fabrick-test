-- Jeu d'essai du lot L5 « Apporteurs » : données fictives (code banque 99999 inexistant, titulaires et adresses fictifs).
-- Clés étrangères vers les lignes 1 et 2 du jeu fictif généré (APPORTEURS, CONTACTS, SITES_DISTILLERIES, PAYS).
-- « Aucun » s'écrit NULL (liaison HFSQL 0 → NULL).
--
-- Cas couverts :
-- - Liste des RIB/IBAN : quatre IBAN (apporteurs 1 et 2) ; onglet IBAN de la fiche apporteur filtré par apporteur ;
--   1 001 RIB d'essai (n° 1000 à 2000) pour la sélection nombreuse [APP2-R24] et la suppression depuis la liste.
-- - Fiche RIB/IBAN, Controle_Fiche_Local :
--   100 cohérent (aucune question : modification enregistrée directement) ;
--   101 clé R.I.B. erronée (16 au lieu de 15) : sa modification demande « Clé R.I.B. erronée : RIB = 16 Calculée = 15
--       Valider quand même? » ;
--   102 clé d'IBAN incorrecte (00 au lieu de 76) puis BIC incomplet (code banque de 3 caractères) : « La clé de l'IBAN
--       semble incorrecte, valider tout de même? », puis « B.I.C. non saisi ou incomplet Valider tout de même? » ;
--   103 adresse spécifique complète (pays 1, ville, code postal) : vider la ville est refusé (« Saisie de la fiche
--       incorrecte. Les champs * sont obligatoires. »), de même que vider l'apporteur sur n'importe quelle fiche.
-- - [APP2-R41] supprimer un IBAN demande « Supprimer cet IBAN ? ».
-- - Onglet Contacts de la fiche apporteur : apporteur 1 lié aux contacts 1 et 2, apporteur 2 au contact 1.
--   Ajouter le contact 2 à l'apporteur 1 n'ajoute rien (déjà associé) ; [APP2-R39] « Dissocier ce contact de l'apporteur ? ».
--   La fiche apporteur s'ouvre sur l'apporteur 1 (premier par clé) : « Enlever le contact » puis « Oui » supprime le lien
--   100 (rechargé à la recette suivante). L'API en mémoire amorce les mêmes liens sur son premier apporteur (103).
-- - Fiche site apporteur : site 1 avec deux sous-entrepositaires, site 2 avec un, site d'essai 100 avec trois ;
--   [APP2-R50] « Supprimer ce sous entrepositaire ? ». Liste des sites : 1 001 sites d'essai (voir plus bas).
-- - Fiche apporteur, [APP2-R44] (Actualiser_Feux) : l'apporteur 150 porte le matricule « MAT-ESSAI-150 » ; le saisir
--   sur un autre apporteur allume le feu rouge « Matricule : MAT-ESSAI-150 déjà utilisé par l'apporteur ESS-150 … » ;
--   un matricule absent des autres apporteurs (« Essai ») n'allume rien.

INSERT INTO "APPORTEURS" ("IDAPPORTEURS", "CODE_APPORTEUR", "EST_INACTIF", "RAISON_SOCIALE", "NOCVI_EVV", "NUM_MANDAT",
  "AdresseElectronique")
VALUES
  (150, 'ESS-150', FALSE, 'EARL Essai Matricule', 'CVI0000150', 'MAT-ESSAI-150', '')
ON CONFLICT DO NOTHING;

-- Liste des apporteurs (Table_APPORTEURS), filtre « Actif » (RAD_AFFICHE : 1 actifs, 2 inactifs, 3 tous) :
-- 160 et 161 inactifs, affichés par « Inactifs » (avec 102 du jeu des dialogues communs), absents de la liste ouverte
-- sur « Actifs ». Les apporteurs 100 à 104 appartiennent au jeu d'essai des dialogues communs (L20).
INSERT INTO "APPORTEURS" ("IDAPPORTEURS", "CODE_APPORTEUR", "EST_INACTIF", "RAISON_SOCIALE", "NOM", "PRENOM", "NOCVI_EVV",
  "IDSITES_DISTILLERIES", "CODEPOSTAL", "VILLE", "AdresseElectronique")
VALUES
  (160, 'ESS-INA-160', TRUE, 'GAEC Essai Inactif A', 'Essai', 'Inactif A', 'CVI0000160', 1, '99999', 'Commune d''essai', ''),
  (161, 'ESS-INA-161', TRUE, 'SCEA Essai Inactif B', 'Essai', 'Inactif B', 'CVI0000161', 2, '99999', 'Commune d''essai', '')
ON CONFLICT DO NOTHING;

-- Liste des apporteurs, sélection nombreuse ([APP2-R14], Ouvre_Fiche : « Vous avez demandé à passer en modification sur
-- … fiche(s). Cette opération peut être relativement longue. » à partir de 1 000 lignes choisies) : 1 001 apporteurs
-- actifs fictifs, n° 1000 à 2000, sites 1 et 2. Ctrl+A sur la liste choisit plus de 1 000 lignes (question posée) ; une
-- seule ligne choisie ouvre la fiche sans question (cas qui passe). [APP2-R13] / [APP2-R15] : une ligne choisie puis
-- retirée (Ctrl+clic) → « Aucune ligne sélectionnée dans la liste en cours ». Aucune table ne les référence : leur
-- suppression passe (« Supprimer (Suppr) », cas nominal), alors que les apporteurs 1 et 2 du jeu fictif, 100 à 104 et
-- 150 sont référencés ou servent à d'autres règles. Tri par code : « ESS-1000 » à « ESS-104x » remplissent la première
-- page, dont la dernière ligne (cas nominal de la suppression) est l'un d'eux.
INSERT INTO "APPORTEURS" ("IDAPPORTEURS", "CODE_APPORTEUR", "EST_INACTIF", "RAISON_SOCIALE", "NOM", "PRENOM", "NOCVI_EVV",
  "IDSITES_DISTILLERIES", "CODEPOSTAL", "VILLE", "AdresseElectronique")
SELECT n, 'ESS-' || n, FALSE, 'Exploitation d''essai n° ' || n, 'Essai', 'Apporteur ' || n, 'CVI' || lpad(n::text, 7, '0'),
  1 + (n % 2), '99999', 'Commune d''essai', ''
FROM generate_series(1000, 2000) AS n
ON CONFLICT DO NOTHING;

INSERT INTO "CCCAVET4" ("IDCCCAVET4", "T4RIBBANQ", "T4RIBGUI", "T4RIBCPTE", "T4RIBCLE", "T4RIBTITU", "T4RIBNOMBANQ",
  "T4RIBADRBANQ", "T4RIBNO", "T4BICCodeBANQ", "T4BICCodeIsoPays", "T4BICLocalisation", "T4BICBranchCode", "T4IBANCodePays",
  "T4IBANCle", "T4IBANBBAN", "T4RUM", "T4RUMDATE", "T4FRST", "IDAPPORTEURS", "CodePostal", "Ville", "IDPAYS", "AdresseSpecifique")
VALUES
  (100, '99999', '00001', '00000000001', '15', 'Titulaire fictif A', 'Banque fictive', 'Adresse masquée', '01',
   'ESSA', 'FR', 'PP', '', 'FR', '76', '99999000010000000000115', 'RUM-ESSAI-100', '2025-01-15', TRUE, 1, '', '', NULL, FALSE),
  (101, '99999', '00001', '00000000001', '16', 'Titulaire fictif A', 'Banque fictive', 'Adresse masquée', '02',
   'ESSA', 'FR', 'PP', 'XXX', 'FR', '76', '99999000010000000000115', 'RUM-ESSAI-101', '2025-02-01', FALSE, 1, '', '', NULL, FALSE),
  (102, '99999', '00002', '00000000002', '94', 'Titulaire fictif B', 'Banque fictive', 'Adresse masquée', '01',
   'ESS', 'FR', 'PP', '', 'FR', '00', '99999000020000000000294', 'RUM-ESSAI-102', '2025-03-01', TRUE, 2, '', '', NULL, FALSE),
  (103, '99999', '00002', '00000000002', '94', 'Titulaire fictif B', 'Banque fictive', 'Adresse masquée', '02',
   'ESSA', 'FR', 'PP', '', 'FR', '76', '99999000020000000000294', 'RUM-ESSAI-103', '2025-03-15', FALSE, 2, '99999',
   'Commune d''essai', 1, TRUE)
ON CONFLICT DO NOTHING;

-- Liste des RIB/IBAN (Table_CCCAVET4, modèle Modele_Table_Mere), sélection nombreuse ([APP2-R24], Ouvre_Fiche :
-- « Vous avez demandé à passer en modification sur … fiche(s). Cette opération peut être relativement longue. » à
-- partir de 1 000 lignes choisies) : 1 001 RIB fictifs, n° 1000 à 2000, un par apporteur d'essai 1000 à 2000 (code
-- banque 99999 inexistant). Ctrl+A sur la liste choisit plus de 1 000 lignes (question posée) ; une seule ligne
-- choisie ouvre la fiche sans question (cas qui passe). [APP2-R23] / [APP2-R25] : une ligne choisie puis retirée
-- (Ctrl+clic) → « Aucune ligne sélectionnée dans la liste en cours ». Aucune table ne les référence (FACTURES_ENTETES) :
-- leur suppression passe (« Supprimer (Suppr) », cas nominal). Tri par apporteur : « Exploitation d'essai n° 1000 »
-- à « … n° 104x » remplissent la première page, dont la dernière ligne est l'un d'eux.
INSERT INTO "CCCAVET4" ("IDCCCAVET4", "T4RIBBANQ", "T4RIBGUI", "T4RIBCPTE", "T4RIBCLE", "T4RIBTITU", "T4RIBNOMBANQ",
  "T4RIBADRBANQ", "T4RIBNO", "T4BICCodeBANQ", "T4BICCodeIsoPays", "T4BICLocalisation", "T4BICBranchCode", "T4IBANCodePays",
  "T4IBANCle", "T4IBANBBAN", "T4RUM", "T4RUMDATE", "T4FRST", "IDAPPORTEURS", "CodePostal", "Ville", "IDPAYS", "AdresseSpecifique")
SELECT n, '99999', '00003', lpad(n::text, 11, '0'), '00', 'Exploitation d''essai n° ' || n, 'Banque fictive',
  'Adresse masquée', '01', 'ESSA', 'FR', 'PP', '', 'FR', '00', '9999900003' || lpad(n::text, 11, '0') || '00',
  'RUM-ESSAI-' || n, DATE '2025-01-01', FALSE, n, '', '', NULL, FALSE
FROM generate_series(1000, 2000) AS n
ON CONFLICT DO NOTHING;

-- Sélection rapide (Fen_SR_Apporteurs, POST /api/apporteurs/selection-rapide) :
-- - ensemble 5, « Possède des RIB » (Calcule_Ensembles l. 884-899) : Oui retient les apporteurs 1, 2 et 1000 à 2000
--   (lignes de CCCAVET4 ci-dessus) ; Non retient les autres (150, 160, 161, 170, 180, 190, 200, 210…).
-- - Aucun apporteur n'est ajouté pour les autres critères : les comptes de la liste des apporteurs vérifiés par la
--   recette ne changent pas. Tant que la surface publique d'APPORTEURS (L10) manque, l'opération répond 501.

-- Liste des fonctions des contacts (Table_CONTACT_FONCTION, modèle Modele_Table_Mere) et Fiche fonction de contact :
-- fonctions 100 à 102 (codes de 5 caractères au plus, CODE unique) ; 100 est utilisée par le contact 102 ci-dessous :
-- sa suppression est refusée par la base (« La suppression a été refusé. Détail technique du refus : … »), celle de
-- 101 ou 102 passe. Fiche : vider le code ou le libellé est refusé (« Saisie de la fiche incorrecte. Les champs * sont
-- obligatoires. », Controle_Fiche_Local) ; saisir le code « COMPT » d'une autre fonction est refusé par la base (code
-- unique).
INSERT INTO "CONTACT_FONCTION" ("IDCONTACT_FONCTION", "CODE", "LIBELLE", "DATEHEURE_MODIFICATION")
VALUES
  (100, 'COMPT', 'Comptable', TIMESTAMP '2025-01-15 09:00:00'),
  (101, 'GERAN', 'Gérant', TIMESTAMP '2025-01-15 09:05:00'),
  (102, 'ASSOC', 'Associé', TIMESTAMP '2025-01-15 09:10:00')
ON CONFLICT DO NOTHING;

-- Liste des fonctions des contacts, sélection nombreuse ([APP2-R63], Ouvre_Fiche : « Vous avez demandé à passer en
-- modification sur … fiche(s). Cette opération peut être relativement longue. » à partir de 1 000 lignes choisies) :
-- 1 001 fonctions fictives, n° 1000 à 2000 (codes « F1000 » à « F2000 »), utilisées par aucun contact. Ctrl+A choisit
-- plus de 1 000 lignes (question posée) ; une seule ligne choisie ouvre la fiche sans question (cas qui passe).
-- [APP2-R62] / [APP2-R64] : une ligne choisie puis retirée (Ctrl+clic) → « Aucune ligne sélectionnée dans la liste en
-- cours ». Tri par identifiant : la dernière ligne (cas nominal de la suppression) est l'une d'elles.
INSERT INTO "CONTACT_FONCTION" ("IDCONTACT_FONCTION", "CODE", "LIBELLE", "DATEHEURE_MODIFICATION")
SELECT n, 'F' || n, 'Fonction d''essai n° ' || n, TIMESTAMP '2025-01-01 08:00:00'
FROM generate_series(1000, 2000) AS n
ON CONFLICT DO NOTHING;

SELECT setval(pg_get_serial_sequence('"CONTACT_FONCTION"', 'IDCONTACT_FONCTION'), (SELECT MAX("IDCONTACT_FONCTION") FROM "CONTACT_FONCTION"));

-- Liste des contacts (Table_CONTACTS, modèle Modele_Table_Mere) : contacts fictifs 100 et 101 (fonction 1 du jeu
-- fictif), 100 lié à l'apporteur 1 (colonnes « Code apporteur » / « Raison Sociale », Table — Événement 21) : sa
-- suppression est refusée par la base (« La suppression a été refusé. Détail technique du refus : … ») ; 101 sans
-- apporteur (colonnes vides). Téléphones et adresses masqués.
INSERT INTO "CONTACTS" ("IDCONTACTS", "NOM", "PRENOM", "TELEPHONE1", "TELEPHONE2", "TELEPHONEPORTABLE", "ADRESSEEMAIL",
  "ENVOI_EMAILING", "IDCONTACT_FONCTION", "ADRESSE1", "ADRESSE2", "CODEPOSTAL", "VILLE", "PAYS", "NUM_MANDAT", "OBSERVATIONS",
  "INVITATIONAG")
VALUES
  (100, 'Fictif', 'Contact A', '01 •• •• •• ••', '', '06 •• •• •• ••', NULL, TRUE, 1, 'Adresse masquée', '', '99999',
   'Commune d''essai', 'FR', 'MAT-CT-100', 'Contact lié à un apporteur', TRUE),
  (101, 'Fictif', 'Contact B', '01 •• •• •• ••', '', '', NULL, FALSE, 1, 'Adresse masquée', '', '99999',
   'Commune d''essai', 'FR', '', 'Contact sans apporteur', FALSE),
  (102, 'Fictif', 'Contact C', '01 •• •• •• ••', '', '', NULL, FALSE, 100, 'Adresse masquée', '', '99999',
   'Commune d''essai', 'FR', '', 'Contact de fonction Comptable', FALSE)
ON CONFLICT DO NOTHING;

-- Liste des contacts, sélection nombreuse ([APP2-R58], Ouvre_Fiche : « Vous avez demandé à passer en modification sur
-- … fiche(s). Cette opération peut être relativement longue. » à partir de 1 000 lignes choisies) : 1 001 contacts
-- fictifs, n° 1000 à 2000, sans fonction ni apporteur. Ctrl+A choisit plus de 1 000 lignes (question posée) ; une seule
-- ligne choisie ouvre la fiche sans question (cas qui passe). [APP2-R57] / [APP2-R59] : une ligne choisie puis retirée
-- (Ctrl+clic) → « Aucune ligne sélectionnée dans la liste en cours ». Aucune table ne les référence : leur suppression
-- passe (« Supprimer (Suppr) », cas nominal). Tri par nom puis prénom : « Essai Contact 1000 » à « … 104x » remplissent
-- la première page, dont la dernière ligne est l'un d'eux.
INSERT INTO "CONTACTS" ("IDCONTACTS", "NOM", "PRENOM", "TELEPHONE1", "ENVOI_EMAILING", "IDCONTACT_FONCTION", "CODEPOSTAL",
  "VILLE", "PAYS", "INVITATIONAG")
SELECT n, 'Essai', 'Contact ' || n, '01 •• •• •• ••', FALSE, NULL, '99999', 'Commune d''essai', 'FR', FALSE
FROM generate_series(1000, 2000) AS n
ON CONFLICT DO NOTHING;

INSERT INTO "APPORTEURS_CONTACTS" ("IDAPPORTEURS_CONTACTS", "IDCONTACTS", "IDAPPORTEURS")
VALUES
  (100, 1, 1),
  (101, 2, 1),
  (102, 1, 2),
  (103, 100, 1)
ON CONFLICT DO NOTHING;

-- Recette : les scénarios « Enlever le contact » (réponse « Oui ») retirent réellement un lien et
-- tournent en parallèle ; le premier apporteur garde assez de contacts pour que les scénarios qui
-- attendent la question (règles APP2-R39 à R41) en trouvent toujours un (constaté le 30/11 :
-- 5 liens consommés selon l'ordre des scénarios, échecs qui allaient et venaient d'une recette à l'autre).
INSERT INTO "APPORTEURS_CONTACTS" ("IDAPPORTEURS_CONTACTS", "IDCONTACTS", "IDAPPORTEURS")
SELECT 5000 + n, 1000 + n, 1
FROM generate_series(0, 19) AS n
ON CONFLICT DO NOTHING;
SELECT setval(pg_get_serial_sequence('"APPORTEURS_CONTACTS"', 'IDAPPORTEURS_CONTACTS'), (SELECT MAX("IDAPPORTEURS_CONTACTS") FROM "APPORTEURS_CONTACTS"));

-- Liste des sites apporteurs (Table_SITES_DISTILLERIES, modèle Modele_Table_Mere) et Fiche site apporteur :
-- - site fictif 100 « SITE-ESSAI-100 », avec les sous-entrepositaires 103 à 105 ci-dessous : ouvert en modification,
--   sa fiche montre ses sous-entrepositaires ; « Enlever » pose [APP2-R50] « Supprimer ce sous entrepositaire ? »
--   (« Non » : rien n'est supprimé ; « Oui » : la ligne choisie est supprimée). Sa suppression depuis la liste est
--   refusée par la base (sous-entrepositaires rattachés) : « La suppression a été refusé. Détail technique du refus : … ».
-- - sélection nombreuse ([APP2-R53], Ouvre_Fiche : « Vous avez demandé à passer en modification sur … fiche(s). Cette
--   opération peut être relativement longue. » à partir de 1 000 lignes choisies) : 1 001 sites fictifs, n° 1000 à
--   2000 (codes « ZZ-ESSAI-1000 » à « ZZ-ESSAI-2000 »), qu'aucune table ne référence. Ctrl+A choisit plus de 1 000
--   lignes (question posée) ; une seule ligne choisie ouvre la fiche sans question (cas qui passe). [APP2-R52] /
--   [APP2-R54] : une ligne choisie puis retirée (Ctrl+clic) → « Aucune ligne sélectionnée dans la liste en cours ».
--   Tri par code : la dernière ligne (cas nominal de la suppression, qui passe) est l'un d'eux.
INSERT INTO "SITES_DISTILLERIES" ("IDSITES_DISTILLERIES", "CODE_SITE", "LIBELLE", "CODE_APPORT", "NOM_SITE", "ADRESSE1",
  "CODEPOSTAL", "VILLE", "NUM_ACCISE", "GENERATION_RELOGEMENT_ENTREE", "DATEHEURE_MODIFICATION")
VALUES
  (100, 'SITE-ESSAI-100', 'Site d''essai 100', 'AP100', 'Site fictif 100', 'Adresse masquée', '99999', 'Commune d''essai',
   'ACCISE-SITE-100', FALSE, TIMESTAMP '2025-01-15 09:00:00')
ON CONFLICT DO NOTHING;

INSERT INTO "SITES_DISTILLERIES" ("IDSITES_DISTILLERIES", "CODE_SITE", "LIBELLE", "CODE_APPORT", "NUM_ACCISE",
  "GENERATION_RELOGEMENT_ENTREE", "DATEHEURE_MODIFICATION")
SELECT n, 'ZZ-ESSAI-' || n, 'Site d''essai n° ' || n, 'AP' || n, 'ACCISE-SITE-' || n, FALSE, TIMESTAMP '2025-01-01 08:00:00'
FROM generate_series(1000, 2000) AS n
ON CONFLICT DO NOTHING;

SELECT setval(pg_get_serial_sequence('"SITES_DISTILLERIES"', 'IDSITES_DISTILLERIES'), (SELECT MAX("IDSITES_DISTILLERIES") FROM "SITES_DISTILLERIES"));

INSERT INTO "SOUS_ENTREPOSITAIRES" ("IDSOUS_ENTREPOSITAIRES", "IDSITES_DISTILLERIES", "CODE_SOUS_ENTREPOSITAIRE", "LIBELLE",
  "NUM_ACCISE", "CodeFRAgrimer")
VALUES
  (100, 1, 'SE-ESSAI-100', 'Sous-entrepositaire d''essai 100', 'ACCISE-ESSAI-100', 'SE100'),
  (101, 1, 'SE-ESSAI-101', 'Sous-entrepositaire d''essai 101', 'ACCISE-ESSAI-101', 'SE101'),
  (102, 2, 'SE-ESSAI-102', 'Sous-entrepositaire d''essai 102', 'ACCISE-ESSAI-102', 'SE102'),
  (103, 100, 'SE-ESSAI-103', 'Sous-entrepositaire d''essai 103', 'ACCISE-ESSAI-103', 'SE103'),
  (104, 100, 'SE-ESSAI-104', 'Sous-entrepositaire d''essai 104', 'ACCISE-ESSAI-104', 'SE104'),
  (105, 100, 'SE-ESSAI-105', 'Sous-entrepositaire d''essai 105', 'ACCISE-ESSAI-105', 'SE105')
ON CONFLICT DO NOTHING;

SELECT setval(pg_get_serial_sequence('"SOUS_ENTREPOSITAIRES"', 'IDSOUS_ENTREPOSITAIRES'), (SELECT MAX("IDSOUS_ENTREPOSITAIRES") FROM "SOUS_ENTREPOSITAIRES"));

-- Liste des distilleries apporteuses (Table_DISTILLERIE_APPORTEUSE, modèle Modele_Table_Mere) et Fiche distillerie
-- apporteuse : distilleries fictives 100 à 102 (CODE unique, 20 caractères au plus). 100 est la distillerie de
-- l'apporteur 170 ci-dessous : sa suppression est refusée par la base (« La suppression a été refusé. Détail technique
-- du refus : … ») ; celle de 101 ou 102 passe. Fiche : vider le code ou le libellé est refusé (« Saisie de la fiche
-- incorrecte. Les champs * sont obligatoires. », Controle_Fiche_Local) ; saisir le code « DIST-ESSAI-A » d'une autre
-- distillerie est refusé par la base (code unique).
INSERT INTO "DISTILLERIE_APPORTEUSE" ("IDDISTILLERIE_APPORTEUSE", "CODE", "LIBELLE", "DATEHEURE_MODIFICATION")
VALUES
  (100, 'DIST-ESSAI-A', 'Distillerie d''essai A', TIMESTAMP '2025-01-15 09:00:00'),
  (101, 'DIST-ESSAI-B', 'Distillerie d''essai B', TIMESTAMP '2025-01-15 09:05:00'),
  (102, 'DIST-ESSAI-C', 'Distillerie d''essai C', TIMESTAMP '2025-01-15 09:10:00')
ON CONFLICT DO NOTHING;

-- Sélection nombreuse ([APP2-R29], Ouvre_Fiche : « Vous avez demandé à passer en modification sur … fiche(s). Cette
-- opération peut être relativement longue. » à partir de 1 000 lignes choisies) : 1 001 distilleries fictives, n° 1000
-- à 2000. Ctrl+A sur la liste choisit plus de 1 000 lignes (question posée) ; une seule ligne choisie ouvre la fiche
-- sans question (cas qui passe). [APP2-R28] / [APP2-R30] : une ligne choisie puis retirée (Ctrl+clic) → « Aucune ligne
-- sélectionnée dans la liste en cours ». Tri par identifiant : la dernière ligne (cas nominal de la suppression) est
-- l'une d'elles, qu'aucune table ne référence.
INSERT INTO "DISTILLERIE_APPORTEUSE" ("IDDISTILLERIE_APPORTEUSE", "CODE", "LIBELLE", "DATEHEURE_MODIFICATION")
SELECT n, 'DIST-' || n, 'Distillerie d''essai n° ' || n, TIMESTAMP '2025-01-01 08:00:00'
FROM generate_series(1000, 2000) AS n
ON CONFLICT DO NOTHING;

SELECT setval(pg_get_serial_sequence('"DISTILLERIE_APPORTEUSE"', 'IDDISTILLERIE_APPORTEUSE'), (SELECT MAX("IDDISTILLERIE_APPORTEUSE") FROM "DISTILLERIE_APPORTEUSE"));

-- Apporteur fictif 170, inactif (absent de la liste des apporteurs ouverte sur « Actifs »), rattaché à la distillerie
-- apporteuse 100 (refus de suppression de cette distillerie).
INSERT INTO "APPORTEURS" ("IDAPPORTEURS", "CODE_APPORTEUR", "EST_INACTIF", "RAISON_SOCIALE", "NOCVI_EVV",
  "IDDISTILLERIE_APPORTEUSE", "AdresseElectronique")
VALUES
  (170, 'ESS-DIS-170', TRUE, 'EARL Essai Distillerie', 'CVI0000170', 100, '')
ON CONFLICT DO NOTHING;

-- Liste des secteurs (Table_SECTEUR, modèle Modele_Table_Mere) et Fiche secteur : secteurs fictifs 100 à 102 (CODE
-- unique, 20 caractères au plus). 100 est le secteur de l'apporteur 180 ci-dessous : sa suppression est refusée par la
-- base (« La suppression a été refusé. Détail technique du refus : … ») ; celle de 101 ou 102 passe. Fiche : vider le
-- code ou le libellé est refusé (« Saisie de la fiche incorrecte. Les champs * sont obligatoires. »,
-- Controle_Fiche_Local) ; saisir le code « SECT-ESSAI-A » d'un autre secteur est refusé par la base (code unique).
INSERT INTO "SECTEUR" ("IDSECTEUR", "CODE", "LIBELLE", "DATEHEURE_MODIFICATION")
VALUES
  (100, 'SECT-ESSAI-A', 'Secteur d''essai A', TIMESTAMP '2025-01-15 09:00:00'),
  (101, 'SECT-ESSAI-B', 'Secteur d''essai B', TIMESTAMP '2025-01-15 09:05:00'),
  (102, 'SECT-ESSAI-C', 'Secteur d''essai C', TIMESTAMP '2025-01-15 09:10:00')
ON CONFLICT DO NOTHING;

-- Sélection nombreuse ([APP2-R19], Ouvre_Fiche : « Vous avez demandé à passer en modification sur … fiche(s). Cette
-- opération peut être relativement longue. » à partir de 1 000 lignes choisies) : 1 001 secteurs fictifs, n° 1000 à
-- 2000. Ctrl+A sur la liste choisit plus de 1 000 lignes (question posée) ; une seule ligne choisie ouvre la fiche sans
-- question (cas qui passe). [APP2-R18] / [APP2-R20] : une ligne choisie puis retirée (Ctrl+clic) → « Aucune ligne
-- sélectionnée dans la liste en cours ». Tri par identifiant : la dernière ligne (cas nominal de la suppression) est
-- l'une d'elles, qu'aucune table ne référence.
INSERT INTO "SECTEUR" ("IDSECTEUR", "CODE", "LIBELLE", "DATEHEURE_MODIFICATION")
SELECT n, 'SECT-' || n, 'Secteur d''essai n° ' || n, TIMESTAMP '2025-01-01 08:00:00'
FROM generate_series(1000, 2000) AS n
ON CONFLICT DO NOTHING;

SELECT setval(pg_get_serial_sequence('"SECTEUR"', 'IDSECTEUR'), (SELECT MAX("IDSECTEUR") FROM "SECTEUR"));

-- Apporteur fictif 180, inactif (absent de la liste des apporteurs ouverte sur « Actifs »), rattaché au secteur 100
-- (refus de suppression de ce secteur).
INSERT INTO "APPORTEURS" ("IDAPPORTEURS", "CODE_APPORTEUR", "EST_INACTIF", "RAISON_SOCIALE", "NOCVI_EVV", "IDSECTEUR",
  "AdresseElectronique")
VALUES
  (180, 'ESS-SEC-180', TRUE, 'EARL Essai Secteur', 'CVI0000180', 100, '')
ON CONFLICT DO NOTHING;

-- Liste des types d'apporteurs (Table_TYPE_APPORTEUR, modèle Modele_Table_Mere) et fiche type d'apporteur : types
-- fictifs 100 à 102 (CODE unique, 20 caractères au plus ; TYPE_TRAITEMENT 0, valeur par défaut de la base, les
-- libellés de tTab_TypeTraitement étant absents des documents). 100 est le type de l'apporteur 190 ci-dessous : sa
-- suppression est refusée par la base (« La suppression a été refusé. Détail technique du refus : … ») ; celle de 101
-- ou 102 passe. Fiche (Controle_Fiche_Local) : vider le code, le libellé ou le type de traitement est refusé
-- (« Saisie de la fiche incorrecte. Les champs * sont obligatoires. ») ; saisir le code « TYP-ESSAI-A » d'un autre
-- type est refusé par la base (code unique).
INSERT INTO "TYPE_APPORTEUR" ("IDTYPE_APPORTEUR", "CODE", "LIBELLE", "TYPE_TRAITEMENT", "DATEHEURE_MODIFICATION")
VALUES
  (100, 'TYP-ESSAI-A', 'Type d''essai A', 0, TIMESTAMP '2025-01-15 09:00:00'),
  (101, 'TYP-ESSAI-B', 'Type d''essai B', 0, TIMESTAMP '2025-01-15 09:05:00'),
  (102, 'TYP-ESSAI-C', 'Type d''essai C', 0, TIMESTAMP '2025-01-15 09:10:00')
ON CONFLICT DO NOTHING;

-- Sélection nombreuse ([APP2-R34], Ouvre_Fiche : « Vous avez demandé à passer en modification sur … fiche(s). Cette
-- opération peut être relativement longue. » à partir de 1 000 lignes choisies) : 1 001 types fictifs, n° 1000 à
-- 2000. Ctrl+A sur la liste choisit plus de 1 000 lignes (question posée) ; une seule ligne choisie ouvre la fiche sans
-- question (cas qui passe). [APP2-R33] / [APP2-R35] : une ligne choisie puis retirée (Ctrl+clic) → « Aucune ligne
-- sélectionnée dans la liste en cours ». Tri par identifiant : la dernière ligne (cas nominal de la suppression) est
-- l'une d'elles, qu'aucun apporteur ne référence.
INSERT INTO "TYPE_APPORTEUR" ("IDTYPE_APPORTEUR", "CODE", "LIBELLE", "TYPE_TRAITEMENT", "DATEHEURE_MODIFICATION")
SELECT n, 'TYP-' || n, 'Type d''essai n° ' || n, 0, TIMESTAMP '2025-01-01 08:00:00'
FROM generate_series(1000, 2000) AS n
ON CONFLICT DO NOTHING;

SELECT setval(pg_get_serial_sequence('"TYPE_APPORTEUR"', 'IDTYPE_APPORTEUR'), (SELECT MAX("IDTYPE_APPORTEUR") FROM "TYPE_APPORTEUR"));

-- Liste des communes de déclaration (Table_VITI_COMMUNES, modèle Modele_Table_Mere) et fiche commune de déclaration
-- (Fiche_VITI_COMMUNES) : communes fictives 100 à 102 (CODE unique, 5 caractères au plus), rattachées aux recettes des
-- douanes et services de viticulture 1 et 2 du jeu fictif (colonnes « Recette » et « Code service »), 102 sans
-- rattachement (colonnes vides, « — » dans la fiche). 100 est la commune de l'apporteur 200 ci-dessous : sa suppression
-- est refusée par la base (« La suppression a été refusé. Détail technique du refus : … ») ; celle de 101 ou 102 passe.
-- Fiche (Controle_Fiche_Local) : vider le code ou le nom est refusé (« Saisie de la fiche incorrecte. Les champs * sont
-- obligatoires. ») ; saisir le code « CE100 » d'une autre commune est refusé par la base (code unique).
INSERT INTO "VITI_COMMUNES" ("IDVITI_COMMUNES", "CODE", "NOM", "ZONE", "VITICULTURE", "SACI", "OBSERVATION",
  "IDVITI_RECETTES_DOUANES", "IDVITI_SERVICES", "DATEHEURE_MODIFICATION")
VALUES
  (100, 'CE100', 'Commune d''essai A', 'ZE1', 'Viticulture d''essai', 'Recette fictive A', 'Commune d''un apporteur', 1, 1,
   TIMESTAMP '2025-01-15 09:00:00'),
  (101, 'CE101', 'Commune d''essai B', 'ZE2', 'Viticulture d''essai', 'Recette fictive B', '', 2, 2,
   TIMESTAMP '2025-01-15 09:05:00'),
  (102, 'CE102', 'Commune d''essai C', '', '', '', 'Sans recette ni service', NULL, NULL, TIMESTAMP '2025-01-15 09:10:00')
ON CONFLICT DO NOTHING;

-- Sélection nombreuse ([APP2-R8], Ouvre_Fiche : « Vous avez demandé à passer en modification sur … fiche(s). Cette
-- opération peut être relativement longue. » à partir de 1 000 lignes choisies) : 1 001 communes fictives, n° 1000 à
-- 2000 (codes « C1000 » à « C2000 »). Ctrl+A sur la liste choisit plus de 1 000 lignes (question posée) ; une seule
-- ligne choisie ouvre la fiche sans question (cas qui passe). [APP2-R7] / [APP2-R9] : une ligne choisie puis retirée
-- (Ctrl+clic sur sa case « Commune de déclaration ») → « Aucune ligne sélectionnée dans la liste en cours ». Tri par
-- identifiant : la dernière ligne (cas nominal de la suppression) est l'une d'elles, qu'aucun apporteur ne référence.
INSERT INTO "VITI_COMMUNES" ("IDVITI_COMMUNES", "CODE", "NOM", "ZONE", "VITICULTURE", "SACI", "OBSERVATION",
  "IDVITI_RECETTES_DOUANES", "IDVITI_SERVICES", "DATEHEURE_MODIFICATION")
SELECT n, 'C' || n, 'Commune d''essai n° ' || n, 'ZE' || (n % 3), '', '', '', 1 + (n % 2), 1 + (n % 2),
  TIMESTAMP '2025-01-01 08:00:00'
FROM generate_series(1000, 2000) AS n
ON CONFLICT DO NOTHING;

SELECT setval(pg_get_serial_sequence('"VITI_COMMUNES"', 'IDVITI_COMMUNES'), (SELECT MAX("IDVITI_COMMUNES") FROM "VITI_COMMUNES"));

-- Apporteur fictif 200, inactif (absent de la liste des apporteurs ouverte sur « Actifs »), de la commune 100 (refus de
-- suppression de cette commune).
INSERT INTO "APPORTEURS" ("IDAPPORTEURS", "CODE_APPORTEUR", "EST_INACTIF", "RAISON_SOCIALE", "NOCVI_EVV", "IDVITI_COMMUNES",
  "AdresseElectronique")
VALUES
  (200, 'ESS-COM-200', TRUE, 'EARL Essai Commune', 'CVI0000200', 100, '')
ON CONFLICT DO NOTHING;

-- Apporteur fictif 190, inactif (absent de la liste des apporteurs ouverte sur « Actifs »), du type 100 (refus de
-- suppression de ce type).
INSERT INTO "APPORTEURS" ("IDAPPORTEURS", "CODE_APPORTEUR", "EST_INACTIF", "RAISON_SOCIALE", "NOCVI_EVV", "IDTYPE_APPORTEUR",
  "AdresseElectronique")
VALUES
  (190, 'ESS-TYP-190', TRUE, 'EARL Essai Type', 'CVI0000190', 100, '')
ON CONFLICT DO NOTHING;

-- Liste des services de viticulture (Table_VITI_SERVICES, modèle Modele_Table_Mere) et fiche service de viticulture
-- (Fiche_VITI_SERVICES) : services fictifs 100 à 102 (CODE unique, 20 caractères au plus), téléphones et adresses
-- masqués. Les services 1 et 2 du jeu fictif sont ceux des communes de déclaration 100 et 101 ci-dessus : leur
-- suppression est refusée par la base (« La suppression a été refusé. Détail technique du refus : … ») ; celle de 100
-- à 102 passe. Fiche (Controle_Fiche_Local) : vider le code ou le libellé est refusé (« Saisie de la fiche incorrecte.
-- Les champs * sont obligatoires. ») ; saisir le code « SVE-ESSAI-A » d'un autre service est refusé par la base (code
-- unique).
INSERT INTO "VITI_SERVICES" ("IDVITI_SERVICES", "CODE", "LIBELLE", "ADRESSE1", "ADRESSE2", "CODEPOSTAL", "VILLE",
  "TELEPHONE1", "TELEPHONE2", "TELEPHONEPORTABLE", "TELECOPIE", "ADRESSEEMAIL", "DATEHEURE_MODIFICATION")
VALUES
  (100, 'SVE-ESSAI-A', 'Service de viticulture d''essai A', 'Adresse masquée', '', '99999', 'Commune d''essai',
   '01 •• •• •• ••', '', '', '01 •• •• •• ••', 'adresse e-mail masquée', TIMESTAMP '2025-01-15 09:00:00'),
  (101, 'SVE-ESSAI-B', 'Service de viticulture d''essai B', 'Adresse masquée', 'Bâtiment B', '99999', 'Commune d''essai',
   '01 •• •• •• ••', '01 •• •• •• ••', '06 •• •• •• ••', '', '', TIMESTAMP '2025-01-15 09:05:00'),
  (102, 'SVE-ESSAI-C', 'Service de viticulture d''essai C', '', '', '', '', '', '', '', '', '',
   TIMESTAMP '2025-01-15 09:10:00')
ON CONFLICT DO NOTHING;

-- Sélection nombreuse ([APP2-R3], Ouvre_Fiche : « Vous avez demandé à passer en modification sur … fiche(s). Cette
-- opération peut être relativement longue. » à partir de 1 000 lignes choisies) : 1 001 services fictifs, n° 1000 à
-- 2000 (codes « SVE-1000 » à « SVE-2000 »). Ctrl+A sur la liste choisit plus de 1 000 lignes (question posée) ; une
-- seule ligne choisie ouvre la fiche sans question (cas qui passe). [APP2-R2] / [APP2-R4] : une ligne choisie puis
-- retirée (Ctrl+clic) → « Aucune ligne sélectionnée dans la liste en cours ». Tri par identifiant : la dernière ligne
-- (cas nominal de la suppression, qui passe) est l'une d'elles, qu'aucune commune ne référence.
INSERT INTO "VITI_SERVICES" ("IDVITI_SERVICES", "CODE", "LIBELLE", "CODEPOSTAL", "VILLE", "TELEPHONE1",
  "DATEHEURE_MODIFICATION")
SELECT n, 'SVE-' || n, 'Service de viticulture d''essai n° ' || n, '99999', 'Commune d''essai', '01 •• •• •• ••',
  TIMESTAMP '2025-01-01 08:00:00'
FROM generate_series(1000, 2000) AS n
ON CONFLICT DO NOTHING;

SELECT setval(pg_get_serial_sequence('"VITI_SERVICES"', 'IDVITI_SERVICES'), (SELECT MAX("IDVITI_SERVICES") FROM "VITI_SERVICES"));

-- Liste des zones viticoles (Table_ZONE_VITICOLE, modèle Modele_Table_Mere) et fiche zone viticole
-- (Fiche_ZONE_VITICOLE) : zones fictives 100 à 102 (CODE unique, 20 caractères au plus ; IDZONEPRODOUANE 0, « aucune »,
-- les valeurs de tTab_ZoneViticoleProdouane étant absentes des documents). 100 est la zone de l'apporteur 210
-- ci-dessous : sa suppression est refusée par la base (« La suppression a été refusé. Détail technique du refus : … ») ;
-- celle de 101 ou 102 passe. Fiche (Controle_Fiche_Local) : vider le code ou le libellé est refusé (« Saisie de la
-- fiche incorrecte. Les champs * sont obligatoires. ») ; saisir le code « ZV-ESSAI-A » d'une autre zone est refusé par
-- la base (code unique). La zone 101 a deux produits SV8 de rattachement (produits 1 et 2 du jeu fictif), visibles
-- dans sa fiche ; « Enlever le produit » pose [APP2-R37] « Supprimer ce enregistrement ? ».
INSERT INTO "ZONE_VITICOLE" ("IDZONE_VITICOLE", "CODE", "LIBELLE", "IDZONEPRODOUANE", "DATEHEURE_MODIFICATION")
VALUES
  (100, 'ZV-ESSAI-A', 'Zone viticole d''essai A', 0, TIMESTAMP '2025-01-15 09:00:00'),
  (101, 'ZV-ESSAI-B', 'Zone viticole d''essai B', 0, TIMESTAMP '2025-01-15 09:05:00'),
  (102, 'ZV-ESSAI-C', 'Zone viticole d''essai C', 0, TIMESTAMP '2025-01-15 09:10:00')
ON CONFLICT DO NOTHING;

INSERT INTO "SV8_ZONE_VITICOLE_PRODUIT" ("IDSV8_PRODUIT", "IDZONE_VITICOLE", "TAUX", "DATEHEURE_MODIFICATION")
VALUES
  (1, 101, 100, TIMESTAMP '2025-01-15 09:05:00'),
  (2, 101, 50.5, TIMESTAMP '2025-01-15 09:05:00')
ON CONFLICT DO NOTHING;

-- Sélection nombreuse ([APP2-R47], Ouvre_Fiche : « Vous avez demandé à passer en modification sur … fiche(s). Cette
-- opération peut être relativement longue. » à partir de 1 000 lignes choisies) : 1 001 zones fictives, n° 1000 à
-- 2000 (codes « ZV-1000 » à « ZV-2000 »). Ctrl+A sur la liste choisit plus de 1 000 lignes (question posée) ; une seule
-- ligne choisie ouvre la fiche sans question (cas qui passe). [APP2-R46] / [APP2-R48] : une ligne choisie puis retirée
-- (Ctrl+clic) → « Aucune ligne sélectionnée dans la liste en cours ». Tri par identifiant : la dernière ligne (cas
-- nominal de la suppression, qui passe) est l'une d'elles, qu'aucune table ne référence.
INSERT INTO "ZONE_VITICOLE" ("IDZONE_VITICOLE", "CODE", "LIBELLE", "IDZONEPRODOUANE", "DATEHEURE_MODIFICATION")
SELECT n, 'ZV-' || n, 'Zone viticole d''essai n° ' || n, 0, TIMESTAMP '2025-01-01 08:00:00'
FROM generate_series(1000, 2000) AS n
ON CONFLICT DO NOTHING;

SELECT setval(pg_get_serial_sequence('"ZONE_VITICOLE"', 'IDZONE_VITICOLE'), (SELECT MAX("IDZONE_VITICOLE") FROM "ZONE_VITICOLE"));

-- Apporteur fictif 210, inactif (absent de la liste des apporteurs ouverte sur « Actifs »), de la zone viticole 100
-- (refus de suppression de cette zone).
INSERT INTO "APPORTEURS" ("IDAPPORTEURS", "CODE_APPORTEUR", "EST_INACTIF", "RAISON_SOCIALE", "NOCVI_EVV", "IDZONE_VITICOLE",
  "AdresseElectronique")
VALUES
  (210, 'ESS-ZON-210', TRUE, 'EARL Essai Zone', 'CVI0000210', 100, '')
ON CONFLICT DO NOTHING;

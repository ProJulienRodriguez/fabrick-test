-- Jeu d'essai métier du lot L7 « Tiers et pays » : données fictives.
-- Tables des écrans du lot (propriétaires : socle pour PAYS, referentiel pour CLIENTS et FOURNISSEURS,
-- imports-de-donnees pour COURTIERS et TRANSPORTEURS). Téléphones masqués, aucune adresse e-mail.

-- Pays : « FRA » est la valeur proposée en création des fiches client et transporteur (RADAffiche_Local).
INSERT INTO "PAYS" ("IDPAYS", "Code", "Libelle", "CodeISO") VALUES
  (110, 'FRA', 'France', 'FR'),
  (111, 'DEU', 'Allemagne', 'DE')
ON CONFLICT DO NOTHING;

-- Pays fictifs en nombre (au moins 1 000 lignes) pour vérifier la question [TIE-R13] (Ctrl+A puis Modifier) ;
-- aucune clé étrangère ne pointe vers eux : leur suppression passe.
INSERT INTO "PAYS" ("IDPAYS", "Code", "Libelle", "CodeISO")
SELECT n, 'Z' || lpad((n % 100)::text, 2, '0'), 'Pays fictif ' || n, 'ZZ' FROM generate_series(1000, 2000) AS n
ON CONFLICT DO NOTHING;
SELECT setval(pg_get_serial_sequence('"PAYS"', 'IDPAYS'), (SELECT MAX("IDPAYS") FROM "PAYS"));

-- Clients : 100 et 101 complets (la modification passe) ; 102 repris sans raison sociale :
-- sa modification sans la renseigner est refusée (« Les champs * sont obligatoires. »).
INSERT INTO "CLIENTS" ("IDCLIENTS", "CODE", "RAISON_SOCIALE", "NOM", "PRENOM", "ADRESSE1", "CODEPOSTAL", "VILLE", "TELEPHONE1", "PAYS", "NUM_TVA", "NUM_ACCISE") VALUES
  (100, 'CLI100', 'Négoce fictif des Charentes', 'Durand', 'Paul', '1 rue de l''Exemple', '16100', 'COGNAC', '05 •• •• •• ••', 'FRA', NULL, NULL),
  (101, 'CLI101', 'Spiritueux fictifs du Rhin', 'Muller', 'Anna', '2 place Fictive', NULL, NULL, NULL, 'DEU', NULL, NULL),
  (102, 'CLI102', '', 'Martin', 'Jeanne', NULL, NULL, NULL, NULL, 'FRA', NULL, NULL)
ON CONFLICT DO NOTHING;

-- Clients fictifs en nombre (au moins 1 000 lignes) pour la question [TIE-R8] (Ctrl+A puis Modifier) et pour une
-- dernière ligne de page supprimable (sans référence) ; le client 1 est référencé par des opérations.
INSERT INTO "CLIENTS" ("IDCLIENTS", "CODE", "RAISON_SOCIALE", "PAYS")
SELECT n, 'CLZ' || n, 'Client fictif ' || n, 'FRA' FROM generate_series(1000, 2000) AS n
ON CONFLICT DO NOTHING;
SELECT setval(pg_get_serial_sequence('"CLIENTS"', 'IDCLIENTS'), (SELECT MAX("IDCLIENTS") FROM "CLIENTS"));

INSERT INTO "COURTIERS" ("IDCOURTIERS", "CODE", "RAISON_SOCIALE", "NOM", "PRENOM", "CODEPOSTAL", "VILLE", "TELEPHONE1") VALUES
  (100, 'COU100', 'Courtage fictif des Borderies', 'Bernard', 'Luc', '16100', 'COGNAC', '05 •• •• •• ••'),
  (101, 'COU101', 'Courtage fictif de Saintonge', 'Petit', 'Claire', NULL, NULL, NULL),
  (102, 'COU102', '', 'Leroy', 'Marc', NULL, NULL, NULL)
ON CONFLICT DO NOTHING;

-- Courtiers fictifs en nombre (au moins 1 000 lignes) pour la question [TIE-R18] (Ctrl+A puis Modifier) et pour une
-- dernière ligne de page supprimable ; aucun apporteur ne les référence.
INSERT INTO "COURTIERS" ("IDCOURTIERS", "CODE", "RAISON_SOCIALE")
SELECT n, 'COZ' || n, 'Courtier fictif ' || n FROM generate_series(1000, 2000) AS n
ON CONFLICT DO NOTHING;
SELECT setval(pg_get_serial_sequence('"COURTIERS"', 'IDCOURTIERS'), (SELECT MAX("IDCOURTIERS") FROM "COURTIERS"));

INSERT INTO "FOURNISSEURS" ("IDFOURNISSEURS", "CODE_FOURNISSEUR", "RAISON_SOCIALE", "NOM", "CODEPOSTAL", "VILLE", "TELEPHONE1") VALUES
  (100, 'FOU100', 'Tonnellerie fictive', 'Robert', '16100', 'COGNAC', '05 •• •• •• ••'),
  (101, 'FOU101', 'Verrerie fictive', 'Richard', NULL, NULL, NULL),
  (102, 'FOU102', '', 'Simon', NULL, NULL, NULL)
ON CONFLICT DO NOTHING;

-- Fournisseurs fictifs en nombre (au moins 1 000 lignes) pour la question [TIE-R3] (Ctrl+A puis Modifier) et pour une
-- dernière ligne de page supprimable ; aucune opération ne les référence.
INSERT INTO "FOURNISSEURS" ("IDFOURNISSEURS", "CODE_FOURNISSEUR", "RAISON_SOCIALE")
SELECT n, 'FOZ' || n, 'Fournisseur fictif ' || n FROM generate_series(1000, 2000) AS n
ON CONFLICT DO NOTHING;
SELECT setval(pg_get_serial_sequence('"FOURNISSEURS"', 'IDFOURNISSEURS'), (SELECT MAX("IDFOURNISSEURS") FROM "FOURNISSEURS"));

INSERT INTO "TRANSPORTEURS" ("IDTRANSPORTEURS", "CODE", "RAISON_SOCIALE", "NOM", "CODEPOSTAL", "VILLE", "TELEPHONE1", "FACTRS", "PAYS", "NUM_TVA") VALUES
  (100, 'TRA100', 'Transports fictifs des Charentes', 'Moreau', '16100', 'COGNAC', '05 •• •• •• ••', FALSE, 'FRA', NULL),
  (101, 'TRA101', 'Logistique fictive', 'Laurent', NULL, NULL, NULL, TRUE, 'FRA', NULL),
  (102, 'TRA102', '', 'Fournier', NULL, NULL, NULL, FALSE, 'DEU', NULL)
ON CONFLICT DO NOTHING;

-- Transporteurs fictifs en nombre (au moins 1 000 lignes) pour la question [TIE-R23] (Ctrl+A puis Modifier) et pour
-- une dernière ligne de page supprimable ; aucun apport, bon de livraison ni apporteur ne les référence.
INSERT INTO "TRANSPORTEURS" ("IDTRANSPORTEURS", "CODE", "RAISON_SOCIALE", "PAYS")
SELECT n, 'TRZ' || n, 'Transporteur fictif ' || n, 'FRA' FROM generate_series(1000, 2000) AS n
ON CONFLICT DO NOTHING;
SELECT setval(pg_get_serial_sequence('"TRANSPORTEURS"', 'IDTRANSPORTEURS'), (SELECT MAX("IDTRANSPORTEURS") FROM "TRANSPORTEURS"));

-- Jeu d'essai du lot L18 (Imports de données). Données fictives. Identifiants à partir de 100.
-- Les référentiels du lot (SECTEUR, TYPE_APPORTEUR, VITI_COMMUNES, VITI_SERVICES, ZONE_VITICOLE,
-- DISTILLERIE_APPORTEUSE, SITES_DISTILLERIES, CONTACTS) ont déjà leurs lignes dans apporteurs.sql ; PARTS_* dans
-- parts-sociales.sql ; COURTIERS, TRANSPORTEURS dans tiers-et-pays.sql ; MODE_REGLEMENT, RACINE_COMPTABLE dans
-- facturation-et-reglements.sql ; DEPOTS dans stocks-et-cuverie.sql ; VITI_RECETTES_DOUANES dans
-- nomenclatures-douanieres.sql. Ce fichier ajoute le modèle d'importation des apports et ses champs.

-- Table / Fiche modèle d'importation apports (Table_MODELE_IMPORTAPPORT_ENTETE) : modèles fictifs 100 et 101.
-- La table MODELE_IMPORTAPPORT_ENTETE appartient au module referentiel ; ses lignes sont ici pour que la liste du lot
-- montre des données. Format 1 (positions fixes), date JJ/MM/AAAA, une ligne d'en-tête.
INSERT INTO "MODELE_IMPORTAPPORT_ENTETE" ("IDMODELE_IMPORTAPPORT_ENTETE", "CODE", "LIBELLE", "Format", "DelimiteurASCII",
  "FormatDate", "NbLigneEntete", "DelimiteurClair", "CoefPoids", "CoefVolume", "DATEHEURE_MODIFICATION")
VALUES
  (100, 'MOD-ESS-100', 'Modèle d''essai bascule', 1, 0, 'JJ/MM/AAAA', 1, '', 1.000000, 1.000000, TIMESTAMP '2025-01-15 09:00:00'),
  (101, 'MOD-ESS-101', 'Modèle d''essai sans champ', 1, 0, 'JJ/MM/AAAA', 0, '', 1.000000, 1.000000, TIMESTAMP '2025-01-15 09:05:00')
ON CONFLICT DO NOTHING;
SELECT setval(pg_get_serial_sequence('"MODELE_IMPORTAPPORT_ENTETE"', 'IDMODELE_IMPORTAPPORT_ENTETE'),
  (SELECT MAX("IDMODELE_IMPORTAPPORT_ENTETE") FROM "MODELE_IMPORTAPPORT_ENTETE"));

-- Champs du modèle 100 : code apporteur, date, poids net (cas qui passe pour l'identification de l'apporteur). Le
-- modèle 101 n'a aucun champ (cas que les contrôles de la fiche refuseraient : « Identification de l'apporteur
-- (code ou CVI) obligatoire », contrôle encore à reprendre côté serveur). (IDMODELE_IMPORTAPPORT_ENTETE, NomChamp)
-- est unique : ajouter « DATE » au modèle 100 une seconde fois est refusé par la base.
INSERT INTO "MODELE_IMPORTAPPORT_DETAIL" ("IDMODELE_IMPORTAPPORT_DETAIL", "IDMODELE_IMPORTAPPORT_ENTETE", "NomChamp",
  "PositionDebut", "Longueur", "ValeurDefaut", "ASaisir")
VALUES
  (100, 100, 'CODE_APPORTEUR', 1, 10, '', FALSE),
  (101, 100, 'DATE', 11, 8, '', FALSE),
  (102, 100, 'POIDS_NET', 19, 8, '', FALSE)
ON CONFLICT DO NOTHING;
SELECT setval(pg_get_serial_sequence('"MODELE_IMPORTAPPORT_DETAIL"', 'IDMODELE_IMPORTAPPORT_DETAIL'),
  (SELECT MAX("IDMODELE_IMPORTAPPORT_DETAIL") FROM "MODELE_IMPORTAPPORT_DETAIL"));

-- Importation des contacts (POST /api/imports/contacts) : les codes apporteurs ESS-100, ESS-101 (dialogues-communs.sql)
-- passent ; un code absent (« INCONNU ») allume « Code apporteur inexistant INCONNU » (orange, ligne ignorée). La
-- fonction COMPT (apporteurs.sql) passe ; « XXX » est refusée (« Code fonction du contact inconnu XXX »).

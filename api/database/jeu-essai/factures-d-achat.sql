-- Jeu d'essai du lot L13 « Factures d'achat » (PostgreSQL). Données fictives.
--
-- Tables DF_COMPTE et DF_BANNETTE (schema.sql), colonnes lues et écrites par FENBEEFACT_Compte_Tab et
-- FENBEEFACT_Compte_fic.
-- Les factures d'achat elles-mêmes ne sont pas en base : elles sont lues sur Bee-Fact (port BeeFactPort). En recette
-- (BEEFACT_DOUBLURE=1), la doublure sert les bannettes « bannette-essai-100 » et « bannette-essai-101 » et trois
-- factures fictives (infrastructure/recette/jeu-essai.ts) : la bannette 100, de type 2, est cochée d'office et sa
-- liste montre deux factures (une à importer seule, deux pour le refus [FAC-R8]).
--
-- Cas couverts :
--   DF_BANNETTE 100 type 2 → cochée d'office dans « Bannettes à traiter » (Charge_Liste_Bannette l. 164) ;
--   DF_BANNETTE 101 type 1 → non cochée ; 102 « Ancien nom » → renommée par « Synchronisation » si Bee-Fact la renvoie
--   sous un autre nom (synchronieseBannette).
--   DF_COMPTE 100 et 101 : liste triée par nom ; 101 sert à la suppression (confirmation « Voulez-vous supprimer
--   l'enregistrement ? »). Les secrets sont au coffre, pas en base : une modification sans secret saisi est refusée
--   (« Le secret est obligatoire. », RAD_CONTROLE l. 11) tant qu'aucun n'est rangé.

INSERT INTO "DF_BANNETTE" ("IDDF_BANNETTE", "Nom", "UUID", "Type") VALUES
  (100, 'Factures à traiter', 'bannette-essai-100', 2),
  (101, 'Factures traitées', 'bannette-essai-101', 1),
  (102, 'Ancien nom', 'bannette-essai-102', 0)
ON CONFLICT DO NOTHING;

INSERT INTO "DF_COMPTE" ("IDDF_COMPTE", "Nom", "Identifiant", "IP_publique") VALUES
  (100, 'Compte de démonstration', 'compte-essai', '192.0.2.10'),
  (101, 'Compte à supprimer', 'compte-essai-2', '192.0.2.11')
ON CONFLICT DO NOTHING;

-- Les identifiants semés ne doivent pas être repris par les créations suivantes.
SELECT setval(pg_get_serial_sequence('"DF_BANNETTE"', 'IDDF_BANNETTE'), GREATEST((SELECT MAX("IDDF_BANNETTE") FROM "DF_BANNETTE"), 102));
SELECT setval(pg_get_serial_sequence('"DF_COMPTE"', 'IDDF_COMPTE'), GREATEST((SELECT MAX("IDDF_COMPTE") FROM "DF_COMPTE"), 101));

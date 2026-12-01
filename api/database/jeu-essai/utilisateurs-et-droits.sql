-- Jeu d'essai métier du lot L12 (Utilisateurs et droits) : données FICTIVES, identifiants à partir de 100.
-- Chargé avant chaque recette ; INSERT … ON CONFLICT DO NOTHING (rejouable), sauf Groupe et Utilisateur remis
-- dans un état connu (voir plus bas).

-- SYS_CompteurJDB : compteur du journal de bord (liste /api/sys_compteurjdb).
INSERT INTO "SYS_CompteurJDB" ("IDSYS_CompteurJDB", "Libelle") VALUES
  (100, 'Compteur du journal (essai)')
ON CONFLICT DO NOTHING;

-- JOURNAL_DE_BORD : lignes avec une action ([PAR-R7] : une création avec Libelle_Action vide est refusée,
-- « Action obligatoire » ; cas à vérifier par l'API, une ligne refusée ne s'écrit pas ici).
INSERT INTO "JOURNAL_DE_BORD"
  ("IDJOURNAL_DE_BORD", "NumAction", "DateHeureLocale", "DateHeureServeur", "Libelle_Action", "Etape", "Divers1", "Divers2", "Commentaire", "Utilisateur", "NomMachine", "Version")
VALUES
  (100, 1, '2025-10-06 08:30:00', '2025-10-06 08:30:00', 'Message', 'S', 'Poste=POSTE-ESSAI', '', 'Ligne d''essai', 'mmartin', 'POSTE-ESSAI', '1.0'),
  (101, 2, '2025-10-06 09:15:00', '2025-10-06 09:15:00', 'Verrouillage', 'S', 'Niveau 3', '', 'Ligne d''essai', 'jdupont', 'POSTE-ESSAI', '1.0')
ON CONFLICT DO NOTHING;

-- Tables Groupe et Utilisateur (DEC-18, database/schema.sql). Les listes de l'écran sont triées sur CodeGroupe :
-- « Accueil » est le premier groupe lu (celui que les champs désignent d'abord).
--  Groupe « Accueil »    : premier groupe, un utilisateur associé → suppression refusée par [COM-R309] ;
--                          « Créer » avec ce nom refusé par [COM-R312].
--  Groupe « Comptables » : un utilisateur associé → suppression refusée par [COM-R309].
--  Groupe « Essai »      : sans utilisateur → « Modifier » et « Supprimer » acceptés (cas nominaux).
--  Groupe « Lecture seule » : lecture seule (VerifierEtatInterrupteurs).
--
-- État connu à chaque recette (Groupe et Utilisateur seulement) : une exécution précédente peut avoir créé un
-- utilisateur (« Créer — cas nominal », login « Essai ») ou un groupe, modifié les droits d'un groupe ou supprimé
-- « Essai ». Ordre imposé par la clé étrangère Utilisateur.CodeGroupe → Groupe :
--  1. retrait des utilisateurs absents du jeu (le login « Essai » redevient libre) ;
--  2. groupes du jeu remis à leur valeur (créés s'ils manquent) ;
--  3. utilisateurs du jeu remis à leur valeur (rattachés de nouveau à un groupe du jeu) ;
--  4. retrait des groupes absents du jeu (plus aucun utilisateur ne s'y rattache) : « Accueil » redevient le premier lu.
DELETE FROM "Utilisateur" WHERE "Login" NOT IN ('mmartin', 'jdupont', 'essai.accueil');

INSERT INTO "Groupe" ("CodeGroupe", "DroitLecture", "DroitEcriture", "DroitSuppression") VALUES
  ('Comptables', TRUE, TRUE, FALSE),
  ('Accueil', TRUE, FALSE, FALSE),
  ('Essai', FALSE, FALSE, FALSE),
  ('Lecture seule', TRUE, FALSE, FALSE)
ON CONFLICT ("CodeGroupe") DO UPDATE SET
  "DroitLecture" = EXCLUDED."DroitLecture",
  "DroitEcriture" = EXCLUDED."DroitEcriture",
  "DroitSuppression" = EXCLUDED."DroitSuppression";

-- Utilisateurs fictifs ; l'empreinte est masquée (aucun mot de passe connu : ces comptes ne se connectent pas).
--  mmartin : superviseur ; « Créer » avec ce login refusé (« Impossible d'enregistrer le nouvel utilisateur… »).
--  jdupont : membre de « Comptables » (bloque sa suppression, [COM-R309]).
--  essai.accueil : membre de « Accueil », premier groupe lu (bloque sa suppression, [COM-R309]).
INSERT INTO "Utilisateur" ("Login", "Password", "Nom", "Prenom", "CodeGroupe", "Superviseur") VALUES
  ('mmartin', '$scrypt$***', 'Martin', 'Marie', 'Lecture seule', TRUE),
  ('jdupont', '$scrypt$***', 'Dupont', 'Jean', 'Comptables', FALSE),
  ('essai.accueil', '$scrypt$***', 'Essai', 'Accueil', 'Accueil', FALSE)
ON CONFLICT ("Login") DO UPDATE SET
  "Password" = EXCLUDED."Password",
  "Nom" = EXCLUDED."Nom",
  "Prenom" = EXCLUDED."Prenom",
  "CodeGroupe" = EXCLUDED."CodeGroupe",
  "Superviseur" = EXCLUDED."Superviseur";

DELETE FROM "Groupe" WHERE "CodeGroupe" NOT IN ('Comptables', 'Accueil', 'Essai', 'Lecture seule');

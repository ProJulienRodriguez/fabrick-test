-- Jeu d'essai métier du lot L0 (Socle) : données FICTIVES, identifiants à partir de 100.
-- Chargé avant chaque recette ; INSERT … ON CONFLICT DO NOTHING (rejouable).

-- SOCIETE : société en cours (écran principal, fin de campagne : CampagneEnCours = 2025).
INSERT INTO "SOCIETE" ("IdSocieteSoc", "Nom", "Raison_sociale", "Ville", "CampagneEnCours", "SocieteArchive")
VALUES (100, 'Distillerie démo', 'Distillerie de démonstration (fictive)', 'Ville fictive', 2025, FALSE)
ON CONFLICT DO NOTHING;

-- PAYS : liste des pays (Correctifs.Corrections_sur_version crée la liste à l'origine).
INSERT INTO "PAYS" ("IDPAYS", "Code", "Libelle", "CodeISO") VALUES
  (100, 'BE', 'Belgique', 'BE'),
  (101, 'ES', 'Espagne', 'ES')
ON CONFLICT DO NOTHING;

-- PREFACTURES_ENTETES : une préfacture fictive, sans apporteur lié (liaisons laissées à NULL).
INSERT INTO "PREFACTURES_ENTETES" ("IDPREFACTURES_ENTETES", "CAMPAGNE", "NUM_PREFACTURE", "DATE_PREFACTURE", "TYPE", "RAISON_SOCIALE", "TITRE", "MONTANT_HT", "MONTANT_TVA", "MONTANT_TTC")
VALUES (100, 2025, 'PF-ESSAI-01', '2025-08-29', 1, 'Apporteur fictif', 'Préfacture d''essai', 1000, 200, 1200)
ON CONFLICT DO NOTHING;

-- SYS_Parametres_Affichages : affichages de la liste des apporteurs.
--  100 Standard      : supprimable ; « Enregistrer » sans champ affiché refusé par [COM-R323] ;
--                      couleurs : grille vide refusée par [COM-R324], une ligne VILLE / critère 2 acceptée ;
--                      filtre : critère VILLE accepté (test du filtre provisoire, [COM-R325]).
--  101 Par ville     : par défaut pour « utilisateur.b » → suppression refusée par [COM-R327] pour un autre utilisateur.
--  102 Détail        : sous grille de 103 → suppression refusée par [COM-R328].
--  103 Avec détail   : regroupement par sous grille (Regroupement = '102').
--  104 Ancien        : marqué <AUCUN> (à supprimer), par défaut pour « utilisateur.a » seulement → suppression acceptée pour lui.
INSERT INTO "SYS_Parametres_Affichages"
  ("IDParametres_Affichages", "Code_Parametres_Affichages", "TableHF_Lie", "Utilisateurs", "Colonnes", "Tris", "Coeff_Hauteur_Ligne", "Couleurs", "Filtre", "Regroupement")
VALUES
  (100, 'Standard', 'APPORTEURS', 'TOUS', 'RAISON_SOCIALE[1]200|VILLE[1]120|CODE_APPORTEUR[0]0', '', 0, '', '', ''),
  (101, 'Par ville', 'APPORTEURS', 'TOUS', 'VILLE[1]120|RAISON_SOCIALE[1]200', '', 0, '', '', 'VILLE[1]RAISON_SOCIALE|VILLE'),
  (102, 'Détail', 'APPORTEURS', 'TOUS', 'RAISON_SOCIALE[1]200', '', 0, '', '', ''),
  (103, 'Avec détail', 'APPORTEURS', 'TOUS', 'RAISON_SOCIALE[1]200', '', 0, '', '', '102'),
  (104, 'Ancien', 'APPORTEURS', '<AUCUN>', 'RAISON_SOCIALE[1]200', '', 0, '', '', '')
ON CONFLICT DO NOTHING;

-- Circuit documentaire (FI_TAB_CIRCUIT_DOC, CIRCUIT_fic) : tables GED_* demandées au lead back.
-- Insertions faites seulement si les tables existent ; une colonne absente est signalée sans arrêter le fichier.
--  Objet 100 (FACTURES n° 12)  : une étape « Non validé » vers le responsable 12, avec le document 100.
--    → « Valider » l'étape crée l'étape suivante ; « Archiver » est refusé tant que le responsable obligatoire
--      11 (« Responsable essai A ») n'a pas validé (Controle_Archivage).
--  Objet 101 (FACTURES n° 13)  : archivé → « Nouveau », « Modifier... », « Supprimer » refusés hors superviseur.
--  Document 101 sans contenu    → « Impossible de récupérer le document ».
DO $$
BEGIN
  IF to_regclass('"GED_OBJET"') IS NOT NULL THEN
    INSERT INTO "GED_OBJET" ("IDObject_ICS", "fichier", "Libellé_objet", "numero_enr", "Archive") VALUES
      (100, 'FACTURES', 'Facture d''essai n° 12', 12, FALSE),
      (101, 'FACTURES', 'Facture d''essai n° 13', 13, TRUE)
    ON CONFLICT DO NOTHING;
  END IF;
  IF to_regclass('"GED_DOC"') IS NOT NULL THEN
    INSERT INTO "GED_DOC" ("IDDoc", "IDObject_ICS", "nom_doc", "Extension_doc", "Doc_binaire", "Suivi") VALUES
      (100, 100, 'facture-essai', 'txt', convert_to('Document d''essai fictif', 'UTF8'), FALSE),
      (101, 100, 'document-vide', 'txt', NULL, FALSE)
    ON CONFLICT DO NOTHING;
  END IF;
  IF to_regclass('"GED_CIRCUIT"') IS NOT NULL THEN
    INSERT INTO "GED_CIRCUIT" ("IDGED_CIRCUIT", "IDObject_ICS", "NOLIG", "IDTA_SERVICE_ORIGINE", "SERVICE_ORIGINE",
      "IDTA_RESPONSABLE_ORIGINE", "RESPONSABLE_ORIGINE", "DATE_DEMANDE", "DELAI", "IDTA_SERVICE_DESTINATION",
      "SERVICE_DESTINATION", "IDTA_RESPONSABLE_DESTINATION", "RESPONSABLE_DESTINATION", "DATE_RECEPTION", "COMMENTAIRE",
      "STATUTS", "IDDoc") VALUES
      (100, 100, 1, 21, 'SERV-A', 11, 'resp.a', '2025-03-10', 5, 22, 'SERV-B', 12, 'resp.b', NULL, 'Étape d''essai', 0, 100),
      (101, 101, 1, 21, 'SERV-A', 11, 'resp.a', '2025-02-03', 5, 22, 'SERV-B', 12, 'resp.b', '2025-02-05', 'Étape archivée', 3, NULL)
    ON CONFLICT DO NOTHING;
  END IF;
  IF to_regclass('"GED_AUTORISATION_UTILISATEUR"') IS NOT NULL THEN
    INSERT INTO "GED_AUTORISATION_UTILISATEUR" ("IDGED_AUTORISATION_UTILISATEUR", "TYPE_DOCUMENT", "TYPE_AUTORISATION",
      "IDTA_RESPONSABLE", "RESPONSABLE", "ACCORD_OBLIGATOIRE") VALUES
      (100, 7, 1, 11, 'Responsable essai A', 1)
    ON CONFLICT DO NOTHING;
  END IF;
EXCEPTION WHEN undefined_column OR undefined_table THEN
  RAISE NOTICE 'Jeu d''essai du circuit documentaire ignoré : structure GED_* différente de celle attendue (%).', SQLERRM;
END $$;

-- SYS_PARAMS_DEFINITIONS : paramètres lus par les écrans d'opération (Parametre_Lit, [COM-R5]).
--  100 Dossier[Options] DRMDEPOTAAAAMM : dernier mois de DRM déposée (Controle_DepotDRM).
--  101 Dossier[Préférences] DateManquant : jour et mois de manquant de l'inventaire ; sans valeur (défaut vide).
--  102 à 105 Dossier[Préférences] EmailingSMTPMDP, EmailingSMTPuser, EmailingSMTPAdresseServeur, EmailingSMTPNumPort :
--  paramètres d'envoi SMTP (Fen_SMTPMDP « Valider » : [COM-R130] n'exige que la ligne (Famille, Clef) ; envoi [COU-R23]).
--  Aucune valeur : le mot de passe va au coffre (DEC-21, DEC-42), jamais dans SYS_PARAMS_VALEURS.
--  Hypothèses du jeu d'essai (non lues dans l'origine) : Type_De_Parametre « G », Niveau_De_Deploiement 1 (campagne 0),
--  Type_De_Valeur vide (aucun contrôle d'écriture), titres et commentaires fictifs. 102 à 105 : hypothèse du référent
--  (export pilote absent), à revoir par le lead back et le lot courriel quand il sera fourni.
--  106 à 108 Apporteurs[DRSV8] SV8_PRODUITDefaut, ZONE_VITICOLEDefaut, SV8_Rendement_prévisionnel : lus à l'ouverture
--  de ZI_DR_SV8 (Parametre_Lit, [COM-R5]) ; mêmes hypothèses que 100 à 105, titres fictifs. Sans base, la doublure
--  de recette du cœur (PARAMETRES_DOUBLURE, src/core/socle/parametres-recette.ts) rend les mêmes définitions et valeurs.
--  109 IMPRESSION IMPRIMANTE_ETATS : paramètre imprimante de l'écran Paramètres (liste « SelectImpr » → choix d'une
--  imprimante, Charge_Table_Parametres), type de valeur « T ». Titre « Imprimante des états », famille et clé lus dans
--  la maquette docs/maquettes/fen_parametrage.html (aucun paramètre « SelectImpr » dans docs/origine) ; valeur d'essai
--  « Imprimante d'essai », HYPOTHÈSE (aucun nom d'imprimante réel), DECISIONS.md. Placée après 100 à 108 : famille
--  triée en dernier, la première ligne lue par l'écran Paramètres ne change pas.
INSERT INTO "SYS_PARAMS_DEFINITIONS" ("IDSYS_PARAMS_DEFINITIONS", "Famille", "Clef", "Type_De_Valeur", "Type_De_Parametre",
  "Niveau_De_Deploiement", "Nombre_Decimale", "Titre", "Valeur_Par_Defaut", "Borne_Min", "Borne_Max", "Liste_Valeurs_Possibles",
  "Parametre_Systeme", "Commentaire", "PremierEnregistrementListe", "NumOrdre", "FiltreSupplementaireSiMultiSociete")
VALUES
  (100, 'Dossier[Options]', 'DRMDEPOTAAAAMM', '', 'G', 1, 0, 'Dernier dépôt DRM (AAAAMM)', '', '', '', '', FALSE, 'Jeu d''essai', '', 0, ''),
  (101, 'Dossier[Préférences]', 'DateManquant', '', 'G', 1, 0, 'Date de manquant', '', '', '', '', FALSE, 'Jeu d''essai', '', 0, ''),
  (102, 'Dossier[Préférences]', 'EmailingSMTPMDP', '', 'G', 1, 0, 'Mot de passe SMTP', '', '', '', '', FALSE, 'Jeu d''essai', '', 0, ''),
  (103, 'Dossier[Préférences]', 'EmailingSMTPuser', '', 'G', 1, 0, 'Utilisateur SMTP', '', '', '', '', FALSE, 'Jeu d''essai', '', 0, ''),
  (104, 'Dossier[Préférences]', 'EmailingSMTPAdresseServeur', '', 'G', 1, 0, 'Adresse du serveur SMTP', '', '', '', '', FALSE, 'Jeu d''essai', '', 0, ''),
  (105, 'Dossier[Préférences]', 'EmailingSMTPNumPort', '', 'G', 1, 0, 'Port du serveur SMTP', '', '', '', '', FALSE, 'Jeu d''essai', '', 0, ''),
  (106, 'Apporteurs[DRSV8]', 'SV8_PRODUITDefaut', '', 'G', 1, 0, 'Produit SV8 par défaut', '', '', '', '', FALSE, 'Jeu d''essai', '', 0, ''),
  (107, 'Apporteurs[DRSV8]', 'ZONE_VITICOLEDefaut', '', 'G', 1, 0, 'Zone viticole par défaut', '', '', '', '', FALSE, 'Jeu d''essai', '', 0, ''),
  (108, 'Apporteurs[DRSV8]', 'SV8_Rendement_prévisionnel', '', 'G', 1, 0, 'Rendement prévisionnel SV8', '', '', '', '', FALSE, 'Jeu d''essai', '', 0, ''),
  (109, 'IMPRESSION', 'IMPRIMANTE_ETATS', 'T', 'G', 1, 0, 'Imprimante des états', '', '', '', 'SelectImpr', FALSE, 'Jeu d''essai', '', 0, '')
ON CONFLICT DO NOTHING;

-- SYS_PARAMS_VALEURS : DRM déposée jusqu'à janvier 2025 (hypothèse « 202501 ») → la vente de janvier 2025 (opération 102)
-- est refusée en suppression ; les opérations de mars 2025 et d'octobre 2025 (RECETTE_DATE) sont admises.
-- 101 à 103 (Apporteurs[DRSV8], jeu d'essai de dialogues-communs.sql) : produit SV8 par défaut 100 (« SV8-VIN ») ;
-- zone viticole par défaut 101 (« Zone essai Sud », utilisée pour l'apporteur 101 sans zone) ; rendement prévisionnel
-- 130 : valeur d'essai, HYPOTHÈSE (aucune valeur d'origine dans les documents), à ne pas présenter comme réelle.
-- 104 (IMPRESSION IMPRIMANTE_ETATS) : « Imprimante d'essai », valeur d'essai, HYPOTHÈSE, aucun nom d'imprimante réel.
INSERT INTO "SYS_PARAMS_VALEURS" ("IDSYS_PARAMS_VALEURS", "IDSYS_PARAMS_DEFINITIONS", "Utilisateurs", "Campagne", "Valeur", "IDSociete")
VALUES
  (100, 100, '', 0, '202501', NULL),
  (101, 106, '', 0, '100', NULL),
  (102, 107, '', 0, '101', NULL),
  (103, 108, '', 0, '130', NULL),
  (104, 109, '', 0, 'Imprimante d''essai', NULL)
ON CONFLICT DO NOTHING;

-- COMPTEURS : une seule ligne (Genere_Num_Operation lit la première) ; COMPTEUR_OPERATION = 106, dernier numéro semé
-- (000000106, operations-de-cave.sql) : la prochaine opération validée reçoit 000000107.
INSERT INTO "COMPTEURS" ("IDCOMPTEURS", "COMPTEUR_OPERATION") VALUES (100, 106)
ON CONFLICT DO NOTHING;

-- SYS_Parametres_Affichages_Defaut : affectations par défaut ([COM-R316], [COM-R319], [COM-R327]).
INSERT INTO "SYS_Parametres_Affichages_Defaut" ("IDParametres_Affichages_Defaut", "IDParametres_Affichages", "Utilisateurs") VALUES
  (100, 101, 'utilisateur.b'),
  (101, 104, 'utilisateur.a')
ON CONFLICT DO NOTHING;

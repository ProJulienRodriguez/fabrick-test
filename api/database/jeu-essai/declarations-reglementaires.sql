-- Jeu d'essai du lot L3 « Déclarations réglementaires » (données fictives, aucune donnée réelle du client).
-- Clés étrangères vers les lignes 1 du jeu fictif généré (VITI_RECETTES_DOUANES, APPORTS, APPORTEURS, PRODUITS) et
-- vers les lignes créées ici ; chaque parent nécessaire est (re)déclaré avec ON CONFLICT DO NOTHING.
-- Le paramètre « Dossier[Options] » DRMDEPOTAAAAMM (dernier dépôt de DRM validé) est posé par socle.sql à 202501.

-- SITES_DISTILLERIES (lecture seule pour ce lot, DEC-04) :
--   110 : site avec recette douane → les contrôles de la DRM passent ;
--   111 : site sans recette douane → [COM-R275] « Site de distillerie sans recette douane ».
INSERT INTO "SITES_DISTILLERIES" ("IDSITES_DISTILLERIES", "CODE_SITE", "LIBELLE", "CODE_APPORT", "NOM_SITE", "ADRESSE1",
  "CODEPOSTAL", "VILLE", "NUM_ACCISE", "GENERATION_RELOGEMENT_ENTREE", "IDVITI_RECETTES_DOUANES", "DATEHEURE_MODIFICATION")
VALUES
  (110, 'SITE-DRM-110', 'Site DRM essai (recette douane)', 'AP110', 'Site fictif 110', 'Adresse masquée', '99999',
   'Commune d''essai', 'ACCISE-SITE-110', FALSE, 1, TIMESTAMP '2025-01-10 08:00:00'),
  (111, 'SITE-DRM-111', 'Site DRM essai (sans recette)', 'AP111', 'Site fictif 111', 'Adresse masquée', '99999',
   'Commune d''essai', 'ACCISE-SITE-111', FALSE, NULL, TIMESTAMP '2025-01-10 08:05:00')
ON CONFLICT DO NOTHING;

-- COMPTEURS_ALCOOL du site 110 (parent des lignes mensuelles de la DRM).
INSERT INTO "COMPTEURS_ALCOOL" ("IDCOMPTEURS_ALCOOL", "IDSITES_DISTILLERIES", "NUM_COMPTEUR", "INDEX_VOLUME", "INDEX_ALCOOL", "PRCT_FREINTE")
VALUES (110, 110, 'CPT-110', 1500.000000, 600.000000, 0)
ON CONFLICT DO NOTHING;

-- DRM_COMPTEURS_ALCOOL_MENSUEL : index de fin de mois du compteur 110 (liste de l'écran) ; janvier 2025 est un mois
-- déposé (feu orange [COM-R276] « D.R.M de Janvier 2025 déjà déposée »), février 2025 ne l'est pas.
INSERT INTO "DRM_COMPTEURS_ALCOOL_MENSUEL" ("IDSITES_DISTILLERIES", "IDCOMPTEURS_ALCOOL", "NUM_COMPTEUR", "AAAAMM", "INDEX_VOLUME", "INDEX_ALCOOL")
VALUES
  (110, 110, 'CPT-110', '202501', 1380.500000, 552.200000),
  (110, 110, 'CPT-110', '202502', 1500.000000, 600.000000)
ON CONFLICT DO NOTHING;

-- Opérations du site 110 pour la génération de la DRM (tables d'operations-de-cave, attribuées à L3 par DEC-32) :
-- achat de 10 le 10/02/2025 (stock de début de mars), achat de 5 le 01/03/2025 00:00:00 (borne incluse, compteur 110
-- avec index après 1500 / 600), vente DSAE (régie 3, sortie 1, hypothèse du registre) de 4 le 31/03/2025 23:59:59.
-- DRM de mars attendue (produit douane 1) : stock début 10, achat 5, DSA 4, stock fin 11. Produit et produit douane :
-- lignes 1 du jeu fictif généré.
INSERT INTO "OPERATIONS_ENTETES" ("IDOPERATIONS_ENTETES", "NUM_OPERATION", "AAAAMM", "CAMPAGNE", "DATE_MVT", "LIBELLE_OPERATION",
  "IDTYPE_OPERATION", "IDSITES_DISTILLERIES", "IDCOMPTEURS_ALCOOL", "NUM_COMPTEUR", "INDEX_VOLUME_APRES", "INDEX_ALCOOL_APRES",
  "IDTYPE_SORTIE", "IDTYPE_REGIE")
VALUES
  (3300, '000003300', '202502', 2025, TIMESTAMP '2025-02-10 08:00:00', 'Achat essai DRM', 3, 110, NULL, '', 0, 0, 0, 0),
  (3301, '000003301', '202503', 2025, TIMESTAMP '2025-03-01 00:00:00', 'Achat essai DRM', 3, 110, 110, 'CPT-110', 1500, 600, 0, 0),
  (3302, '000003302', '202503', 2025, TIMESTAMP '2025-03-31 23:59:59', 'Vente essai DRM', 11, 110, NULL, '', 0, 0, 1, 3)
ON CONFLICT DO NOTHING;

INSERT INTO "OPERATIONS_LIGNES" ("IDOPERATIONS_LIGNES", "IDOPERATIONS_ENTETES", "IDPRODUITS", "LIBELLE_PRODUIT", "IDPRODUITS_DOUANES",
  "LIBELLE_PRODUIT_DOUANE", "PRODUIT_ENTREE", "QTE_ENTREE", "QTE_SORTIE")
VALUES
  (3300, 3300, 1, 'Produit essai', 1, 'Produit douane essai', TRUE, 10, 0),
  (3301, 3301, 1, 'Produit essai', 1, 'Produit douane essai', TRUE, 5, 0),
  (3302, 3302, 1, 'Produit essai', 1, 'Produit douane essai', FALSE, 0, 4)
ON CONFLICT DO NOTHING;

-- APPORT_TYPE 3300 : type d'apport des états FranceAgriMer (référence fictive).
INSERT INTO "APPORT_TYPE" ("IDAPPORT_TYPE", "CODE", "LIBELLE", "SANSCONTRAT")
VALUES (3300, 'FA-ESSAI', 'Apport FranceAgriMer essai', FALSE)
ON CONFLICT DO NOTHING;

-- Paramètre « Apports[ApurementSV8] » TypeApport = 3300 : la création d'un état FranceAgriMer est admise
-- (Table_ETAT_FRAGRIMER_ENTETE.Ouvre_Fiche). Le cas refusé (« Le type d'apport pour les états France Agrimer n'est pas
-- paramétré ») se vérifie en vidant ce paramètre, ou par les tests du service. Paramètre général (« G ») : ligne à
-- Utilisateurs vide, lue par l'écran comme par le socle (parametre-lit.ts). Un seul paramètre pour toute la base : le
-- scénario [DR-R10] et les scénarios de création (fiche ouverte) ne peuvent pas passer ensemble sur une même base.
INSERT INTO "SYS_PARAMS_DEFINITIONS" ("IDSYS_PARAMS_DEFINITIONS", "Famille", "Clef", "Type_De_Valeur", "Type_De_Parametre",
  "Niveau_De_Deploiement", "Nombre_Decimale", "Titre", "Valeur_Par_Defaut", "Borne_Min", "Borne_Max", "Liste_Valeurs_Possibles",
  "Parametre_Systeme", "Commentaire", "PremierEnregistrementListe", "NumOrdre", "FiltreSupplementaireSiMultiSociete")
VALUES (3300, 'Apports[ApurementSV8]', 'TypeApport', '', 'G', 1, 0, 'Type d''apport des états France Agrimer', '', '', '', '',
  FALSE, 'Jeu d''essai', '', 0, '')
ON CONFLICT DO NOTHING;

INSERT INTO "SYS_PARAMS_VALEURS" ("IDSYS_PARAMS_VALEURS", "IDSYS_PARAMS_DEFINITIONS", "Utilisateurs", "Campagne", "Valeur", "IDSociete")
VALUES (3300, 3300, '', 0, '3300', NULL)
ON CONFLICT DO NOTHING;

-- ETAT_FRAGRIMER_ENTETE. La liste n'affiche que la campagne en cours (RAD_AFFICHE l. 168, P_Campagne =
-- Variables.nCampagneEnCours, lue sur la société de plus petit identifiant) : les états d'essai prennent cette campagne.
-- Codes de type d'état : ceux de l'hypothèse provisoire (registre) du modèle (ENMARCS, ENLIES, EMOVIN, DISTICRISE,
-- DIVERS) ; un code inconnu ferme la fiche sur « Fiche Etat France Agrimer Code état … inconnu » (RADAffiche_Local).
--   100 : annexe de marcs complète, avec sélections et détail (liste, fiche, Modifier, Consulter) ;
--   101 : annexe de lies complète ;
--   102 : annexe sans mode de calcul ni période : modification refusée (Controle_Fiche_Local, champs obligatoires) ;
--   103 à 105 : annexes sans ligne liée, en fin de liste : « Supprimer (Suppr) » les consomme (une par passage).
INSERT INTO "ETAT_FRAGRIMER_ENTETE" ("IDETAT_FRAGRIMER_ENTETE", "TypeEtat", "LIBELLE", "DateEtat", "DebutPeriode", "FinPeriode",
  "OBSERVATIONS", "Commentaire", "TypeMLV", "ALCPAAffecter", "VOLUMEAAffecter", "PDSAAffecter", "CoefObtentionAlcool",
  "AlcoolAObtenir", "AideDistillation", "Experimentation", "Collecte", "SoldeAnnexe", "Redistillation", "AideCarbuIndustrie",
  "Campagne", "IDAPPORT_TYPE", "IDSITES_DISTILLERIES_Apport", "IDSITES_DISTILLERIES_Annexe", "ModeCalcul", "AlcoolLivre",
  "DateLivraison", "DATEHEURE_MODIFICATION")
SELECT v.id, v.type_etat, v.libelle, v.date_etat, v.debut, v.fin, v.obs, '', v.mlv, v.alcp, v.vol, v.pds, 0, v.obtenu,
  v.aide, FALSE, v.collecte, FALSE, FALSE, FALSE, s."CampagneEnCours", 3300, 110, v.annexe, v.mode, 0, NULL, v.maj
FROM (VALUES
  (100, 'ENMARCS', 'Annexe marcs essai n° 1', DATE '2025-02-28', DATE '2025-01-01', DATE '2025-02-28', 'Observation d''essai',
   'M', 125.500000, 0.000000, 42000, 118.300000, TRUE, TRUE, NULL::BIGINT, 1, TIMESTAMP '2025-03-01 10:00:00'),
  (101, 'ENLIES', 'Annexe lies essai n° 1', DATE '2025-03-31', DATE '2025-03-01', DATE '2025-03-31', '',
   'L', 0.000000, 310.000000, 0, 0.000000, FALSE, FALSE, 111::BIGINT, 2, TIMESTAMP '2025-04-01 10:00:00'),
  (102, 'ENMARCS', 'Annexe incomplète essai', DATE '2025-03-31', NULL::DATE, NULL::DATE, '',
   'M', 0.000000, 0.000000, 0, 0.000000, FALSE, FALSE, NULL::BIGINT, 0, TIMESTAMP '2025-04-02 10:00:00'),
  (103, 'EMOVIN', 'E.M.O. vins essai (supprimable)', DATE '2025-04-30', DATE '2025-04-01', DATE '2025-04-30', '',
   'V', 12.000000, 0.000000, 0, 0.000000, FALSE, FALSE, NULL::BIGINT, 3, TIMESTAMP '2025-05-01 10:00:00'),
  (104, 'DISTICRISE', 'Distillation de crise essai (supprimable)', DATE '2025-05-31', DATE '2025-05-01', DATE '2025-05-31', '',
   'V', 8.000000, 0.000000, 0, 0.000000, FALSE, FALSE, NULL::BIGINT, 3, TIMESTAMP '2025-06-01 10:00:00'),
  (105, 'DIVERS', 'Contrats divers essai (supprimable)', DATE '2025-06-30', DATE '2025-06-01', DATE '2025-06-30', '',
   '', 5.000000, 0.000000, 0, 0.000000, FALSE, FALSE, NULL::BIGINT, 3, TIMESTAMP '2025-07-01 10:00:00')
) AS v(id, type_etat, libelle, date_etat, debut, fin, obs, mlv, alcp, vol, pds, obtenu, aide, collecte, annexe, mode, maj)
CROSS JOIN (SELECT "CampagneEnCours" FROM "SOCIETE" ORDER BY "IdSocieteSoc" LIMIT 1) AS s
ON CONFLICT DO NOTHING;

-- Lignes 1 et 2 du jeu fictif généré : leur type d'état (« Essai 1 », « Essai 2 ») n'est pas un code de type d'état ;
-- la ligne 1, en tête de liste, fermerait la fiche dès son ouverture (« Code état … inconnu »). Code reconnu posé ici
-- (données fictives seulement, rejouable).
UPDATE "ETAT_FRAGRIMER_ENTETE" SET "TypeEtat" = 'ENMARCS', "TypeMLV" = 'M', "ModeCalcul" = 1
WHERE "IDETAT_FRAGRIMER_ENTETE" IN (1, 2)
  AND "TypeEtat" NOT IN ('ENMARCS', 'ENLIES', 'EMOVIN', 'DISTICRISE', 'DPLC', 'DIVERS');

-- Sélections de l'annexe 100 (RADApres_Enregistrement) et détail calculé (lignes fictives).
INSERT INTO "ETAT_FRAGRIMER_APPORTS" ("IDETAT_FRAGRIMER_APPORTS", "IDETAT_FRAGRIMER_ENTETE", "IDAPPORTS")
VALUES (100, 100, 1)
ON CONFLICT DO NOTHING;

INSERT INTO "ETAT_FRAGRIMER_APPORTEURS" ("IDETAT_FRAGRIMER_APPORTEURS", "IDETAT_FRAGRIMER_ENTETE", "IDAPPORTEURS")
VALUES (100, 100, 1)
ON CONFLICT DO NOTHING;

INSERT INTO "ETAT_FRAGRIMER_PRODUITS" ("IDETAT_FRAGRIMER_PRODUITS", "IDETAT_FRAGRIMER_ENTETE", "IDPRODUITS")
VALUES (100, 100, 1)
ON CONFLICT DO NOTHING;

INSERT INTO "ETAT_FRAGRIMER_DETAIL" ("IDETAT_FRAGRIMER_DETAIL", "IDETAT_FRAGRIMER_ENTETE", "IDAPPORTS", "VSI", "PDSAffecte",
  "VOLAffecte", "ALCPAffecte", "AlcObtenuAffecte", "AlcLivre", "DATEHEURE_MODIFICATION")
VALUES (100, 100, 1, FALSE, 42000, 0, 125.500000, 118.300000, 0, TIMESTAMP '2025-03-01 10:05:00')
ON CONFLICT DO NOTHING;

-- Séquences recalées après les identifiants posés (une création par la fiche prend l'identifiant suivant).
SELECT setval(pg_get_serial_sequence('"ETAT_FRAGRIMER_ENTETE"', 'IDETAT_FRAGRIMER_ENTETE'), (SELECT MAX("IDETAT_FRAGRIMER_ENTETE") FROM "ETAT_FRAGRIMER_ENTETE"));
SELECT setval(pg_get_serial_sequence('"ETAT_FRAGRIMER_APPORTS"', 'IDETAT_FRAGRIMER_APPORTS'), (SELECT MAX("IDETAT_FRAGRIMER_APPORTS") FROM "ETAT_FRAGRIMER_APPORTS"));
SELECT setval(pg_get_serial_sequence('"ETAT_FRAGRIMER_APPORTEURS"', 'IDETAT_FRAGRIMER_APPORTEURS'), (SELECT MAX("IDETAT_FRAGRIMER_APPORTEURS") FROM "ETAT_FRAGRIMER_APPORTEURS"));
SELECT setval(pg_get_serial_sequence('"ETAT_FRAGRIMER_PRODUITS"', 'IDETAT_FRAGRIMER_PRODUITS'), (SELECT MAX("IDETAT_FRAGRIMER_PRODUITS") FROM "ETAT_FRAGRIMER_PRODUITS"));
SELECT setval(pg_get_serial_sequence('"ETAT_FRAGRIMER_DETAIL"', 'IDETAT_FRAGRIMER_DETAIL'), (SELECT MAX("IDETAT_FRAGRIMER_DETAIL") FROM "ETAT_FRAGRIMER_DETAIL"));

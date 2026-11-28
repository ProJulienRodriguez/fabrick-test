-- Généré par wdparse : reprise des données HFSQL dans PostgreSQL (à relire par un expert).
\set ON_ERROR_STOP on
-- Transfert des tables d'accueil vers les tables de schema.sql, dans l'ordre des
-- liaisons (une table après celles qu'elle référence), en une seule transaction.
-- Lien vide HFSQL (0) → NULL : en HFSQL, une liaison sans ligne liée vaut 0 (ou un texte
-- vide), valeur que la clé étrangère refuserait ; ces colonnes de liaison acceptent NULL
-- dans schema.sql et le transfert y range NULL (nullif(…, 0)).

BEGIN;

\echo SYS_CompteurJDB
INSERT INTO "SYS_CompteurJDB" ("IDSYS_CompteurJDB", "Libelle")
SELECT wdparse_import.nombre(s."IDSYS_CompteurJDB")::BIGINT,
       s."Libelle"
FROM wdparse_import."SYS_CompteurJDB" s;
SELECT setval(pg_get_serial_sequence('"SYS_CompteurJDB"', 'IDSYS_CompteurJDB'), greatest(coalesce(max("IDSYS_CompteurJDB"), 0), 1), coalesce(max("IDSYS_CompteurJDB"), 0) > 0) FROM "SYS_CompteurJDB";

\echo JOURNAL_DE_BORD
INSERT INTO "JOURNAL_DE_BORD" ("IDJOURNAL_DE_BORD", "NumAction", "DateHeureLocale", "DateHeureServeur", "Libelle_Action", "Etape", "Divers1", "Divers2", "CheminAssocie", "Commentaire", "Utilisateur", "NomMachine", "Version")
SELECT wdparse_import.nombre(s."IDJOURNAL_DE_BORD")::BIGINT,
       wdparse_import.nombre(s."NumAction")::NUMERIC(20),
       wdparse_import.horodatage(s."DateHeureLocale"),
       wdparse_import.horodatage(s."DateHeureServeur"),
       s."Libelle_Action",
       s."Etape",
       s."Divers1",
       s."Divers2",
       s."CheminAssocie",
       s."Commentaire",
       s."Utilisateur",
       s."NomMachine",
       s."Version"
FROM wdparse_import."JOURNAL_DE_BORD" s;
SELECT setval(pg_get_serial_sequence('"JOURNAL_DE_BORD"', 'IDJOURNAL_DE_BORD'), greatest(coalesce(max("IDJOURNAL_DE_BORD"), 0), 1), coalesce(max("IDJOURNAL_DE_BORD"), 0) > 0) FROM "JOURNAL_DE_BORD";

\echo SYS_PARAMS_DEFINITIONS
INSERT INTO "SYS_PARAMS_DEFINITIONS" ("IDSYS_PARAMS_DEFINITIONS", "Famille", "Clef", "Type_De_Valeur", "Type_De_Parametre", "Niveau_De_Deploiement", "Nombre_Decimale", "Titre", "Valeur_Par_Defaut", "Borne_Min", "Borne_Max", "Liste_Valeurs_Possibles", "Parametre_Systeme", "Commentaire", "PremierEnregistrementListe", "NumOrdre", "FiltreSupplementaireSiMultiSociete")
SELECT wdparse_import.nombre(s."IDSYS_PARAMS_DEFINITIONS")::BIGINT,
       coalesce(s."Famille", ''),
       coalesce(s."Clef", ''),
       coalesce(s."Type_De_Valeur", ''),
       coalesce(s."Type_De_Parametre", ''),
       CASE WHEN wdparse_import.vide(s."Niveau_De_Deploiement") THEN 0 ELSE wdparse_import.nombre(s."Niveau_De_Deploiement")::SMALLINT END,
       CASE WHEN wdparse_import.vide(s."Nombre_Decimale") THEN 0 ELSE wdparse_import.nombre(s."Nombre_Decimale")::SMALLINT END,
       coalesce(s."Titre", ''),
       coalesce(s."Valeur_Par_Defaut", ''),
       coalesce(s."Borne_Min", ''),
       coalesce(s."Borne_Max", ''),
       coalesce(s."Liste_Valeurs_Possibles", ''),
       CASE WHEN wdparse_import.vide(s."Parametre_Systeme") THEN FALSE ELSE wdparse_import.booleen(s."Parametre_Systeme") END,
       coalesce(s."Commentaire", ''),
       coalesce(s."PremierEnregistrementListe", ''),
       CASE WHEN wdparse_import.vide(s."NumOrdre") THEN 0 ELSE wdparse_import.nombre(s."NumOrdre")::BIGINT END,
       coalesce(s."FiltreSupplementaireSiMultiSociete", '')
FROM wdparse_import."SYS_PARAMS_DEFINITIONS" s;
SELECT setval(pg_get_serial_sequence('"SYS_PARAMS_DEFINITIONS"', 'IDSYS_PARAMS_DEFINITIONS'), greatest(coalesce(max("IDSYS_PARAMS_DEFINITIONS"), 0), 1), coalesce(max("IDSYS_PARAMS_DEFINITIONS"), 0) > 0) FROM "SYS_PARAMS_DEFINITIONS";

\echo SYS_CHAMPS_COMPLEMENTS_DEFINITION
INSERT INTO "SYS_CHAMPS_COMPLEMENTS_DEFINITION" ("IDSYS_CHAMPS_COMPLEMENTS_DEFINITION", "Complement_Numero", "Table_Lie", "Nom_Champ", "Type_Champ", "Obligatoire", "Nombre_Caracteres", "Type_Majuscule", "Borne_Min", "Borne_Max", "Nombre_Chiffre_Avant_Virgule", "Nombre_Chiffre_Apres_Virgule", "Separateur_Millier", "Choix", "Commentaire", "ReporterValeur", "ValeurMultiCampagne", "CodeCorrespondance")
SELECT wdparse_import.nombre(s."IDSYS_CHAMPS_COMPLEMENTS_DEFINITION")::BIGINT,
       CASE WHEN wdparse_import.vide(s."Complement_Numero") THEN 0 ELSE wdparse_import.nombre(s."Complement_Numero")::SMALLINT END,
       coalesce(s."Table_Lie", ''),
       coalesce(s."Nom_Champ", ''),
       CASE WHEN wdparse_import.vide(s."Type_Champ") THEN 0 ELSE wdparse_import.nombre(s."Type_Champ")::SMALLINT END,
       CASE WHEN wdparse_import.vide(s."Obligatoire") THEN FALSE ELSE wdparse_import.booleen(s."Obligatoire") END,
       CASE WHEN wdparse_import.vide(s."Nombre_Caracteres") THEN 0 ELSE wdparse_import.nombre(s."Nombre_Caracteres")::INTEGER END,
       CASE WHEN wdparse_import.vide(s."Type_Majuscule") THEN 0 ELSE wdparse_import.nombre(s."Type_Majuscule")::SMALLINT END,
       coalesce(s."Borne_Min", ''),
       coalesce(s."Borne_Max", ''),
       CASE WHEN wdparse_import.vide(s."Nombre_Chiffre_Avant_Virgule") THEN 0 ELSE wdparse_import.nombre(s."Nombre_Chiffre_Avant_Virgule")::SMALLINT END,
       CASE WHEN wdparse_import.vide(s."Nombre_Chiffre_Apres_Virgule") THEN 0 ELSE wdparse_import.nombre(s."Nombre_Chiffre_Apres_Virgule")::SMALLINT END,
       CASE WHEN wdparse_import.vide(s."Separateur_Millier") THEN FALSE ELSE wdparse_import.booleen(s."Separateur_Millier") END,
       coalesce(s."Choix", ''),
       coalesce(s."Commentaire", ''),
       CASE WHEN wdparse_import.vide(s."ReporterValeur") THEN FALSE ELSE wdparse_import.booleen(s."ReporterValeur") END,
       CASE WHEN wdparse_import.vide(s."ValeurMultiCampagne") THEN FALSE ELSE wdparse_import.booleen(s."ValeurMultiCampagne") END,
       coalesce(s."CodeCorrespondance", '')
FROM wdparse_import."SYS_CHAMPS_COMPLEMENTS_DEFINITION" s;
SELECT setval(pg_get_serial_sequence('"SYS_CHAMPS_COMPLEMENTS_DEFINITION"', 'IDSYS_CHAMPS_COMPLEMENTS_DEFINITION'), greatest(coalesce(max("IDSYS_CHAMPS_COMPLEMENTS_DEFINITION"), 0), 1), coalesce(max("IDSYS_CHAMPS_COMPLEMENTS_DEFINITION"), 0) > 0) FROM "SYS_CHAMPS_COMPLEMENTS_DEFINITION";

\echo SYS_Parametres_Affichages
INSERT INTO "SYS_Parametres_Affichages" ("IDParametres_Affichages", "Code_Parametres_Affichages", "TableHF_Lie", "Utilisateurs", "Colonnes", "Tris", "Coeff_Hauteur_Ligne", "Couleurs", "Filtre", "Regroupement")
SELECT wdparse_import.nombre(s."IDParametres_Affichages")::BIGINT,
       coalesce(s."Code_Parametres_Affichages", ''),
       coalesce(s."TableHF_Lie", ''),
       coalesce(s."Utilisateurs", ''),
       coalesce(s."Colonnes", ''),
       coalesce(s."Tris", ''),
       CASE WHEN wdparse_import.vide(s."Coeff_Hauteur_Ligne") THEN 0 ELSE wdparse_import.nombre(s."Coeff_Hauteur_Ligne")::SMALLINT END,
       coalesce(s."Couleurs", ''),
       coalesce(s."Filtre", ''),
       coalesce(s."Regroupement", '')
FROM wdparse_import."SYS_Parametres_Affichages" s;
SELECT setval(pg_get_serial_sequence('"SYS_Parametres_Affichages"', 'IDParametres_Affichages'), greatest(coalesce(max("IDParametres_Affichages"), 0), 1), coalesce(max("IDParametres_Affichages"), 0) > 0) FROM "SYS_Parametres_Affichages";

\echo SYS_PARAMETRES_AFFICHAGES_PRE_FILTRES
INSERT INTO "SYS_PARAMETRES_AFFICHAGES_PRE_FILTRES" ("IDSYS_PARAMETRES_AFFICHAGES_PRE_FILTRES", "TableHF_Lie", "Filtre")
SELECT wdparse_import.nombre(s."IDSYS_PARAMETRES_AFFICHAGES_PRE_FILTRES")::BIGINT,
       coalesce(s."TableHF_Lie", ''),
       coalesce(s."Filtre", '')
FROM wdparse_import."SYS_PARAMETRES_AFFICHAGES_PRE_FILTRES" s;
SELECT setval(pg_get_serial_sequence('"SYS_PARAMETRES_AFFICHAGES_PRE_FILTRES"', 'IDSYS_PARAMETRES_AFFICHAGES_PRE_FILTRES'), greatest(coalesce(max("IDSYS_PARAMETRES_AFFICHAGES_PRE_FILTRES"), 0), 1), coalesce(max("IDSYS_PARAMETRES_AFFICHAGES_PRE_FILTRES"), 0) > 0) FROM "SYS_PARAMETRES_AFFICHAGES_PRE_FILTRES";

\echo Pieces_Jointes
INSERT INTO "Pieces_Jointes" ("IDPieces_Jointes", "Table_Liee", "IDEnreg_Liee", "Chemin_Partiel", "Nom_Fichier", "DateMaj", "Operateur")
SELECT wdparse_import.nombre(s."IDPieces_Jointes")::BIGINT,
       coalesce(s."Table_Liee", ''),
       CASE WHEN wdparse_import.vide(s."IDEnreg_Liee") THEN 0 ELSE wdparse_import.nombre(s."IDEnreg_Liee")::INTEGER END,
       coalesce(s."Chemin_Partiel", ''),
       coalesce(s."Nom_Fichier", ''),
       wdparse_import.horodatage(s."DateMaj"),
       coalesce(s."Operateur", '')
FROM wdparse_import."Pieces_Jointes" s;
SELECT setval(pg_get_serial_sequence('"Pieces_Jointes"', 'IDPieces_Jointes'), greatest(coalesce(max("IDPieces_Jointes"), 0), 1), coalesce(max("IDPieces_Jointes"), 0) > 0) FROM "Pieces_Jointes";

\echo SYS_Parametres_Version
INSERT INTO "SYS_Parametres_Version" ("IDParametres_Version", "Numero_Version_Analyse", "AnalyseCuverieWDD", "Numero_Version_Logiciel", "Date_Sauvegarde")
SELECT wdparse_import.nombre(s."IDParametres_Version")::BIGINT,
       CASE WHEN wdparse_import.vide(s."Numero_Version_Analyse") THEN 0 ELSE wdparse_import.nombre(s."Numero_Version_Analyse")::BIGINT END,
       '\x'::BYTEA,
       coalesce(s."Numero_Version_Logiciel", ''),
       wdparse_import.horodatage(s."Date_Sauvegarde")
FROM wdparse_import."SYS_Parametres_Version" s;
SELECT setval(pg_get_serial_sequence('"SYS_Parametres_Version"', 'IDParametres_Version'), greatest(coalesce(max("IDParametres_Version"), 0), 1), coalesce(max("IDParametres_Version"), 0) > 0) FROM "SYS_Parametres_Version";
-- SYS_Parametres_Version.AnalyseCuverieWDD : mémo binaire, absent des CSV, à reprendre à part.

\echo GESTION_GROUPES_UTILISATEURS
INSERT INTO "GESTION_GROUPES_UTILISATEURS" ("IDGESTION_GROUPES_UTILISATEURS", "CodeGroupe", "Module", "Valide")
SELECT wdparse_import.nombre(s."IDGESTION_GROUPES_UTILISATEURS")::BIGINT,
       s."CodeGroupe",
       wdparse_import.nombre(s."Module")::SMALLINT,
       wdparse_import.booleen(s."Valide")
FROM wdparse_import."GESTION_GROUPES_UTILISATEURS" s;
SELECT setval(pg_get_serial_sequence('"GESTION_GROUPES_UTILISATEURS"', 'IDGESTION_GROUPES_UTILISATEURS'), greatest(coalesce(max("IDGESTION_GROUPES_UTILISATEURS"), 0), 1), coalesce(max("IDGESTION_GROUPES_UTILISATEURS"), 0) > 0) FROM "GESTION_GROUPES_UTILISATEURS";

\echo SOCIETE
INSERT INTO "SOCIETE" ("IdSocieteSoc", "Nom", "Raison_sociale", "Adresse1", "Adresse2", "CodePostal", "Ville", "Telephone1", "Telephone2", "Telephone3", "Telecopie", "AdresseEMail", "ADRESSESITE", "DateDerniereMAJ", "RC_SIRET", "CodeAPE", "NoAgrement", "NoCVI_EVV", "NoONIVINS", "NoMSA", "NoCCPMA", "President_Nom", "Logo", "NoSIREN", "NoEmbouteilleur", "CampagneEnCours", "Commentaires", "NoTVAcommunautaire", "NoACCISE", "SocieteArchive", "DATEHEURE_MODIFICATION", "FACTURE_ENTETE", "FACTURE_PIEDS", "DACAUTRAISON", "DACAUTAD1", "DACAUTAD2", "DACAUTCP", "DACAUTVILLE", "DACORGANISATEURTRANSPORT", "DACREFBURDEPART", "LIEU_SERVICE_IMPOTS")
SELECT wdparse_import.nombre(s."IdSocieteSoc")::BIGINT,
       s."Nom",
       s."Raison_sociale",
       s."Adresse1",
       s."Adresse2",
       s."CodePostal",
       s."Ville",
       s."Telephone1",
       s."Telephone2",
       s."Telephone3",
       s."Telecopie",
       s."AdresseEMail",
       s."ADRESSESITE",
       wdparse_import.horodatage(s."DateDerniereMAJ"),
       s."RC_SIRET",
       s."CodeAPE",
       s."NoAgrement",
       s."NoCVI_EVV",
       s."NoONIVINS",
       s."NoMSA",
       s."NoCCPMA",
       s."President_Nom",
       NULL,
       s."NoSIREN",
       s."NoEmbouteilleur",
       wdparse_import.nombre(s."CampagneEnCours")::INTEGER,
       s."Commentaires",
       s."NoTVAcommunautaire",
       s."NoACCISE",
       wdparse_import.booleen(s."SocieteArchive"),
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION"),
       s."FACTURE_ENTETE",
       s."FACTURE_PIEDS",
       s."DACAUTRAISON",
       s."DACAUTAD1",
       s."DACAUTAD2",
       s."DACAUTCP",
       s."DACAUTVILLE",
       wdparse_import.nombre(s."DACORGANISATEURTRANSPORT")::INTEGER,
       s."DACREFBURDEPART",
       s."LIEU_SERVICE_IMPOTS"
FROM wdparse_import."SOCIETE" s;
SELECT setval(pg_get_serial_sequence('"SOCIETE"', 'IdSocieteSoc'), greatest(coalesce(max("IdSocieteSoc"), 0), 1), coalesce(max("IdSocieteSoc"), 0) > 0) FROM "SOCIETE";
-- SOCIETE.Logo : mémo binaire, absent des CSV, à reprendre à part.

\echo ZCODESPOSTAUX
INSERT INTO "ZCODESPOSTAUX" ("IDZCODESPOSTAUX", "CodePostal", "Ville", "Département", "Region", "Commune", "Arrondissement", "Canton", "ChefLieu", "CDC", "FlagCommune")
SELECT wdparse_import.nombre(s."IDZCODESPOSTAUX")::BIGINT,
       s."CodePostal",
       s."Ville",
       s."Département",
       s."Region",
       s."Commune",
       s."Arrondissement",
       s."Canton",
       wdparse_import.nombre(s."ChefLieu")::INTEGER,
       s."CDC",
       wdparse_import.booleen(s."FlagCommune")
FROM wdparse_import."ZCODESPOSTAUX" s;
SELECT setval(pg_get_serial_sequence('"ZCODESPOSTAUX"', 'IDZCODESPOSTAUX'), greatest(coalesce(max("IDZCODESPOSTAUX"), 0), 1), coalesce(max("IDZCODESPOSTAUX"), 0) > 0) FROM "ZCODESPOSTAUX";

\echo LIEN_INTERNET
INSERT INTO "LIEN_INTERNET" ("IDLIEN_INTERNET", "IDTypeLien", "Libelle_TypeLien", "Famille", "Designation", "Adresse", "DATEHEURE_MODIFICATION")
SELECT wdparse_import.nombre(s."IDLIEN_INTERNET")::BIGINT,
       wdparse_import.nombre(s."IDTypeLien")::BIGINT,
       s."Libelle_TypeLien",
       s."Famille",
       s."Designation",
       s."Adresse",
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION")
FROM wdparse_import."LIEN_INTERNET" s;
SELECT setval(pg_get_serial_sequence('"LIEN_INTERNET"', 'IDLIEN_INTERNET'), greatest(coalesce(max("IDLIEN_INTERNET"), 0), 1), coalesce(max("IDLIEN_INTERNET"), 0) > 0) FROM "LIEN_INTERNET";

\echo TYPES_DROITS
INSERT INTO "TYPES_DROITS" ("IDTYPES_DROITS", "CODE_TYPE_DROIT", "LIBELLE", "DROIT_CIRCULATION", "DROIT_SECU", "DATEHEURE_MODIFICATION")
SELECT wdparse_import.nombre(s."IDTYPES_DROITS")::BIGINT,
       s."CODE_TYPE_DROIT",
       s."LIBELLE",
       wdparse_import.nombre(s."DROIT_CIRCULATION")::NUMERIC(24, 6),
       wdparse_import.nombre(s."DROIT_SECU")::NUMERIC(24, 6),
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION")
FROM wdparse_import."TYPES_DROITS" s;
SELECT setval(pg_get_serial_sequence('"TYPES_DROITS"', 'IDTYPES_DROITS'), greatest(coalesce(max("IDTYPES_DROITS"), 0), 1), coalesce(max("IDTYPES_DROITS"), 0) > 0) FROM "TYPES_DROITS";

\echo FAMILLES_PRODUITS
INSERT INTO "FAMILLES_PRODUITS" ("IDFAMILLES_PRODUITS", "CODE_FAMILLE", "LIBELLE", "DATEHEURE_MODIFICATION")
SELECT wdparse_import.nombre(s."IDFAMILLES_PRODUITS")::BIGINT,
       s."CODE_FAMILLE",
       s."LIBELLE",
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION")
FROM wdparse_import."FAMILLES_PRODUITS" s;
SELECT setval(pg_get_serial_sequence('"FAMILLES_PRODUITS"', 'IDFAMILLES_PRODUITS'), greatest(coalesce(max("IDFAMILLES_PRODUITS"), 0), 1), coalesce(max("IDFAMILLES_PRODUITS"), 0) > 0) FROM "FAMILLES_PRODUITS";

\echo UNITES_STOCKAGES
INSERT INTO "UNITES_STOCKAGES" ("IDUNITES_STOCKAGES", "CODE_UNITE", "LIBELLE", "DATEHEURE_MODIFICATION")
SELECT wdparse_import.nombre(s."IDUNITES_STOCKAGES")::BIGINT,
       s."CODE_UNITE",
       s."LIBELLE",
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION")
FROM wdparse_import."UNITES_STOCKAGES" s;
SELECT setval(pg_get_serial_sequence('"UNITES_STOCKAGES"', 'IDUNITES_STOCKAGES'), greatest(coalesce(max("IDUNITES_STOCKAGES"), 0), 1), coalesce(max("IDUNITES_STOCKAGES"), 0) > 0) FROM "UNITES_STOCKAGES";

\echo FOURNISSEURS
INSERT INTO "FOURNISSEURS" ("IDFOURNISSEURS", "CODE_FOURNISSEUR", "RAISON_SOCIALE", "NOM", "PRENOM", "ADRESSE1", "ADRESSE2", "CODEPOSTAL", "VILLE", "TELEPHONE1", "TELEPHONE2", "TELEPHONEPORTABLEE", "TELECOPIEE", "ADRESSEEMAIL", "ADRESSESITE", "DATEHEURE_MODIFICATION")
SELECT wdparse_import.nombre(s."IDFOURNISSEURS")::BIGINT,
       s."CODE_FOURNISSEUR",
       s."RAISON_SOCIALE",
       s."NOM",
       s."PRENOM",
       s."ADRESSE1",
       s."ADRESSE2",
       s."CODEPOSTAL",
       s."VILLE",
       s."TELEPHONE1",
       s."TELEPHONE2",
       s."TELEPHONEPORTABLEE",
       s."TELECOPIEE",
       s."ADRESSEEMAIL",
       s."ADRESSESITE",
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION")
FROM wdparse_import."FOURNISSEURS" s;
SELECT setval(pg_get_serial_sequence('"FOURNISSEURS"', 'IDFOURNISSEURS'), greatest(coalesce(max("IDFOURNISSEURS"), 0), 1), coalesce(max("IDFOURNISSEURS"), 0) > 0) FROM "FOURNISSEURS";

\echo PARTS_TYPES
INSERT INTO "PARTS_TYPES" ("IDPARTS_TYPE", "CODE", "LIBELLE", "PU", "DATEHEURE_MODIFICATION")
SELECT wdparse_import.nombre(s."IDPARTS_TYPE")::BIGINT,
       s."CODE",
       s."LIBELLE",
       wdparse_import.nombre(s."PU")::NUMERIC(24, 6),
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION")
FROM wdparse_import."PARTS_TYPES" s;
SELECT setval(pg_get_serial_sequence('"PARTS_TYPES"', 'IDPARTS_TYPE'), greatest(coalesce(max("IDPARTS_TYPE"), 0), 1), coalesce(max("IDPARTS_TYPE"), 0) > 0) FROM "PARTS_TYPES";

\echo PARTS_CODEMVT
INSERT INTO "PARTS_CODEMVT" ("IDPARTS_CODEMVT", "CODE", "LIBELLE", "SENS", "CONTREPARTIE", "DATEHEURE_MODIFICATION")
SELECT wdparse_import.nombre(s."IDPARTS_CODEMVT")::BIGINT,
       s."CODE",
       s."LIBELLE",
       s."SENS",
       wdparse_import.booleen(s."CONTREPARTIE"),
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION")
FROM wdparse_import."PARTS_CODEMVT" s;
SELECT setval(pg_get_serial_sequence('"PARTS_CODEMVT"', 'IDPARTS_CODEMVT'), greatest(coalesce(max("IDPARTS_CODEMVT"), 0), 1), coalesce(max("IDPARTS_CODEMVT"), 0) > 0) FROM "PARTS_CODEMVT";

\echo PARTS_LIBELLE_MVT
INSERT INTO "PARTS_LIBELLE_MVT" ("IDPARTS_LIBELLE_MVT", "CODE", "LIBELLE", "DATEHEURE_MODIFICATION")
SELECT wdparse_import.nombre(s."IDPARTS_LIBELLE_MVT")::BIGINT,
       s."CODE",
       s."LIBELLE",
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION")
FROM wdparse_import."PARTS_LIBELLE_MVT" s;
SELECT setval(pg_get_serial_sequence('"PARTS_LIBELLE_MVT"', 'IDPARTS_LIBELLE_MVT'), greatest(coalesce(max("IDPARTS_LIBELLE_MVT"), 0), 1), coalesce(max("IDPARTS_LIBELLE_MVT"), 0) > 0) FROM "PARTS_LIBELLE_MVT";

\echo VITI_SERVICES
INSERT INTO "VITI_SERVICES" ("IDVITI_SERVICES", "CODE", "LIBELLE", "ADRESSE1", "ADRESSE2", "CODEPOSTAL", "VILLE", "TELEPHONE1", "TELEPHONE2", "TELEPHONEPORTABLE", "TELECOPIE", "ADRESSEEMAIL", "DATEHEURE_MODIFICATION")
SELECT wdparse_import.nombre(s."IDVITI_SERVICES")::BIGINT,
       s."CODE",
       s."LIBELLE",
       s."ADRESSE1",
       s."ADRESSE2",
       s."CODEPOSTAL",
       s."VILLE",
       s."TELEPHONE1",
       s."TELEPHONE2",
       s."TELEPHONEPORTABLE",
       s."TELECOPIE",
       s."ADRESSEEMAIL",
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION")
FROM wdparse_import."VITI_SERVICES" s;
SELECT setval(pg_get_serial_sequence('"VITI_SERVICES"', 'IDVITI_SERVICES'), greatest(coalesce(max("IDVITI_SERVICES"), 0), 1), coalesce(max("IDVITI_SERVICES"), 0) > 0) FROM "VITI_SERVICES";

\echo VITI_RECETTES_DOUANES
INSERT INTO "VITI_RECETTES_DOUANES" ("IDVITI_RECETTES_DOUANES", "CODE", "LIBELLE", "ADRESSE1", "ADRESSE2", "CODEPOSTAL", "VILLE", "TELEPHONE1", "TELEPHONE2", "TELEPHONEPORTABLE", "TELECOPIE", "ADRESSEEMAIL", "DATEHEURE_MODIFICATION")
SELECT wdparse_import.nombre(s."IDVITI_RECETTES_DOUANES")::BIGINT,
       s."CODE",
       s."LIBELLE",
       s."ADRESSE1",
       s."ADRESSE2",
       s."CODEPOSTAL",
       s."VILLE",
       s."TELEPHONE1",
       s."TELEPHONE2",
       s."TELEPHONEPORTABLE",
       s."TELECOPIE",
       s."ADRESSEEMAIL",
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION")
FROM wdparse_import."VITI_RECETTES_DOUANES" s;
SELECT setval(pg_get_serial_sequence('"VITI_RECETTES_DOUANES"', 'IDVITI_RECETTES_DOUANES'), greatest(coalesce(max("IDVITI_RECETTES_DOUANES"), 0), 1), coalesce(max("IDVITI_RECETTES_DOUANES"), 0) > 0) FROM "VITI_RECETTES_DOUANES";

\echo TRANSPORTEURS
INSERT INTO "TRANSPORTEURS" ("IDTRANSPORTEURS", "CODE", "RAISON_SOCIALE", "NOM", "PRENOM", "ADRESSE1", "ADRESSE2", "CODEPOSTAL", "VILLE", "TELEPHONE1", "TELEPHONE2", "TELEPHONEPORTABLE", "TELECOPIE", "ADRESSEEMAIL", "ADRESSESITE", "FACTRS", "DATEHEURE_MODIFICATION", "OBSERVATION", "PAYS", "NUM_TVA")
SELECT wdparse_import.nombre(s."IDTRANSPORTEURS")::BIGINT,
       s."CODE",
       s."RAISON_SOCIALE",
       s."NOM",
       s."PRENOM",
       s."ADRESSE1",
       s."ADRESSE2",
       s."CODEPOSTAL",
       s."VILLE",
       s."TELEPHONE1",
       s."TELEPHONE2",
       s."TELEPHONEPORTABLE",
       s."TELECOPIE",
       s."ADRESSEEMAIL",
       s."ADRESSESITE",
       wdparse_import.booleen(s."FACTRS"),
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION"),
       s."OBSERVATION",
       s."PAYS",
       s."NUM_TVA"
FROM wdparse_import."TRANSPORTEURS" s;
SELECT setval(pg_get_serial_sequence('"TRANSPORTEURS"', 'IDTRANSPORTEURS'), greatest(coalesce(max("IDTRANSPORTEURS"), 0), 1), coalesce(max("IDTRANSPORTEURS"), 0) > 0) FROM "TRANSPORTEURS";

\echo MODE_REGLEMENT
INSERT INTO "MODE_REGLEMENT" ("IDMODE_REGLEMENT", "CODE", "LIBELLE", "CODE_GC", "DATEHEURE_MODIFICATION")
SELECT wdparse_import.nombre(s."IDMODE_REGLEMENT")::BIGINT,
       s."CODE",
       s."LIBELLE",
       s."CODE_GC",
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION")
FROM wdparse_import."MODE_REGLEMENT" s;
SELECT setval(pg_get_serial_sequence('"MODE_REGLEMENT"', 'IDMODE_REGLEMENT'), greatest(coalesce(max("IDMODE_REGLEMENT"), 0), 1), coalesce(max("IDMODE_REGLEMENT"), 0) > 0) FROM "MODE_REGLEMENT";

\echo SECTEUR
INSERT INTO "SECTEUR" ("IDSECTEUR", "CODE", "LIBELLE", "DATEHEURE_MODIFICATION")
SELECT wdparse_import.nombre(s."IDSECTEUR")::BIGINT,
       s."CODE",
       s."LIBELLE",
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION")
FROM wdparse_import."SECTEUR" s;
SELECT setval(pg_get_serial_sequence('"SECTEUR"', 'IDSECTEUR'), greatest(coalesce(max("IDSECTEUR"), 0), 1), coalesce(max("IDSECTEUR"), 0) > 0) FROM "SECTEUR";

\echo CONTACT_FONCTION
INSERT INTO "CONTACT_FONCTION" ("IDCONTACT_FONCTION", "CODE", "LIBELLE", "DATEHEURE_MODIFICATION")
SELECT wdparse_import.nombre(s."IDCONTACT_FONCTION")::BIGINT,
       s."CODE",
       s."LIBELLE",
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION")
FROM wdparse_import."CONTACT_FONCTION" s;
SELECT setval(pg_get_serial_sequence('"CONTACT_FONCTION"', 'IDCONTACT_FONCTION'), greatest(coalesce(max("IDCONTACT_FONCTION"), 0), 1), coalesce(max("IDCONTACT_FONCTION"), 0) > 0) FROM "CONTACT_FONCTION";

\echo EMAILING_ENTETE
INSERT INTO "EMAILING_ENTETE" ("IDEMAILING_ENTETE", "DATE", "HEURE", "LIBELLE", "OBJETDUMAIL", "CORPSDUMAIL", "LETTRESCOURRIER", "DEMANDEACCUSEDELECTURE", "DATEHEURE_MODIFICATION", "PIECEJOINTE_COMPLEMENTAIRE_NOM", "PIECEJOINTE_COMPLEMENTAIRE", "STATUTENVOI")
SELECT wdparse_import.nombre(s."IDEMAILING_ENTETE")::BIGINT,
       wdparse_import.date(s."DATE"),
       wdparse_import.heure(s."HEURE"),
       s."LIBELLE",
       s."OBJETDUMAIL",
       s."CORPSDUMAIL",
       NULL,
       wdparse_import.booleen(s."DEMANDEACCUSEDELECTURE"),
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION"),
       s."PIECEJOINTE_COMPLEMENTAIRE_NOM",
       NULL,
       s."STATUTENVOI"
FROM wdparse_import."EMAILING_ENTETE" s;
SELECT setval(pg_get_serial_sequence('"EMAILING_ENTETE"', 'IDEMAILING_ENTETE'), greatest(coalesce(max("IDEMAILING_ENTETE"), 0), 1), coalesce(max("IDEMAILING_ENTETE"), 0) > 0) FROM "EMAILING_ENTETE";
-- EMAILING_ENTETE.LETTRESCOURRIER : mémo binaire, absent des CSV, à reprendre à part.
-- EMAILING_ENTETE.PIECEJOINTE_COMPLEMENTAIRE : mémo binaire, absent des CSV, à reprendre à part.

\echo TYPE_APPORTEUR
INSERT INTO "TYPE_APPORTEUR" ("IDTYPE_APPORTEUR", "CODE", "LIBELLE", "TYPE_TRAITEMENT", "DATEHEURE_MODIFICATION")
SELECT wdparse_import.nombre(s."IDTYPE_APPORTEUR")::BIGINT,
       s."CODE",
       s."LIBELLE",
       wdparse_import.nombre(s."TYPE_TRAITEMENT")::INTEGER,
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION")
FROM wdparse_import."TYPE_APPORTEUR" s;
SELECT setval(pg_get_serial_sequence('"TYPE_APPORTEUR"', 'IDTYPE_APPORTEUR'), greatest(coalesce(max("IDTYPE_APPORTEUR"), 0), 1), coalesce(max("IDTYPE_APPORTEUR"), 0) > 0) FROM "TYPE_APPORTEUR";

\echo RACINE_COMPTABLE
INSERT INTO "RACINE_COMPTABLE" ("IDRACINE_COMPTABLE", "CODE", "LIBELLE", "RACINE_COMPTABLE", "DATEHEURE_MODIFICATION")
SELECT wdparse_import.nombre(s."IDRACINE_COMPTABLE")::BIGINT,
       s."CODE",
       s."LIBELLE",
       s."RACINE_COMPTABLE",
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION")
FROM wdparse_import."RACINE_COMPTABLE" s;
SELECT setval(pg_get_serial_sequence('"RACINE_COMPTABLE"', 'IDRACINE_COMPTABLE'), greatest(coalesce(max("IDRACINE_COMPTABLE"), 0), 1), coalesce(max("IDRACINE_COMPTABLE"), 0) > 0) FROM "RACINE_COMPTABLE";

\echo DISTILLERIE_APPORTEUSE
INSERT INTO "DISTILLERIE_APPORTEUSE" ("IDDISTILLERIE_APPORTEUSE", "CODE", "LIBELLE", "DATEHEURE_MODIFICATION")
SELECT wdparse_import.nombre(s."IDDISTILLERIE_APPORTEUSE")::BIGINT,
       s."CODE",
       s."LIBELLE",
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION")
FROM wdparse_import."DISTILLERIE_APPORTEUSE" s;
SELECT setval(pg_get_serial_sequence('"DISTILLERIE_APPORTEUSE"', 'IDDISTILLERIE_APPORTEUSE'), greatest(coalesce(max("IDDISTILLERIE_APPORTEUSE"), 0), 1), coalesce(max("IDDISTILLERIE_APPORTEUSE"), 0) > 0) FROM "DISTILLERIE_APPORTEUSE";

\echo CAMPAGNES
INSERT INTO "CAMPAGNES" ("IDCAMPAGNES", "CAMPAGNE", "DATEHEURE_MODIFICATION")
SELECT wdparse_import.nombre(s."IDCAMPAGNES")::BIGINT,
       wdparse_import.nombre(s."CAMPAGNE")::INTEGER,
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION")
FROM wdparse_import."CAMPAGNES" s;
SELECT setval(pg_get_serial_sequence('"CAMPAGNES"', 'IDCAMPAGNES'), greatest(coalesce(max("IDCAMPAGNES"), 0), 1), coalesce(max("IDCAMPAGNES"), 0) > 0) FROM "CAMPAGNES";

\echo COMPTEURS
INSERT INTO "COMPTEURS" ("IDCOMPTEURS", "COMPTEUR_OPERATION", "COMPTEUR_PARTS", "COMPTEUR_REPARTITIONS_APPORTS", "COMPTEUR_PREFACTURES_COLLECTES", "COMPTEUR_PREFACTURES_APPORTS", "COMPTEUR_PREFACTURES_MANUELS", "COMPTEUR_FACTURES", "COMPTEUR_CPT", "COMPTEUR_DAE", "COMPTEUR_DSAE", "COMPTEUR_PREFACTURES_GROUPEMENTS")
SELECT wdparse_import.nombre(s."IDCOMPTEURS")::BIGINT,
       wdparse_import.nombre(s."COMPTEUR_OPERATION")::NUMERIC(20),
       wdparse_import.nombre(s."COMPTEUR_PARTS")::BIGINT,
       wdparse_import.nombre(s."COMPTEUR_REPARTITIONS_APPORTS")::NUMERIC(20),
       wdparse_import.nombre(s."COMPTEUR_PREFACTURES_COLLECTES")::NUMERIC(20),
       wdparse_import.nombre(s."COMPTEUR_PREFACTURES_APPORTS")::NUMERIC(20),
       wdparse_import.nombre(s."COMPTEUR_PREFACTURES_MANUELS")::NUMERIC(20),
       wdparse_import.nombre(s."COMPTEUR_FACTURES")::NUMERIC(20),
       wdparse_import.nombre(s."COMPTEUR_CPT")::NUMERIC(20),
       wdparse_import.nombre(s."COMPTEUR_DAE")::NUMERIC(20),
       wdparse_import.nombre(s."COMPTEUR_DSAE")::NUMERIC(20),
       wdparse_import.nombre(s."COMPTEUR_PREFACTURES_GROUPEMENTS")::NUMERIC(20)
FROM wdparse_import."COMPTEURS" s;
SELECT setval(pg_get_serial_sequence('"COMPTEURS"', 'IDCOMPTEURS'), greatest(coalesce(max("IDCOMPTEURS"), 0), 1), coalesce(max("IDCOMPTEURS"), 0) > 0) FROM "COMPTEURS";

\echo TYPEVIN
INSERT INTO "TYPEVIN" ("IDTYPEVIN", "CODE", "LIBELLE", "DATEHEURE_MODIFICATION")
SELECT wdparse_import.nombre(s."IDTYPEVIN")::BIGINT,
       s."CODE",
       s."LIBELLE",
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION")
FROM wdparse_import."TYPEVIN" s;
SELECT setval(pg_get_serial_sequence('"TYPEVIN"', 'IDTYPEVIN'), greatest(coalesce(max("IDTYPEVIN"), 0), 1), coalesce(max("IDTYPEVIN"), 0) > 0) FROM "TYPEVIN";

\echo APPORT_FAMILLE
INSERT INTO "APPORT_FAMILLE" ("IDAPPORT_FAMILLE", "CODE", "LIBELLE", "CVOL", "CDEG", "CALC", "APURATION", "ABRUT", "ATARE", "ANET", "AVOL", "ADEGRE", "AALC", "DATEHEURE_MODIFICATION")
SELECT wdparse_import.nombre(s."IDAPPORT_FAMILLE")::BIGINT,
       s."CODE",
       s."LIBELLE",
       wdparse_import.booleen(s."CVOL"),
       wdparse_import.booleen(s."CDEG"),
       wdparse_import.booleen(s."CALC"),
       s."APURATION",
       wdparse_import.booleen(s."ABRUT"),
       wdparse_import.booleen(s."ATARE"),
       wdparse_import.booleen(s."ANET"),
       wdparse_import.booleen(s."AVOL"),
       wdparse_import.booleen(s."ADEGRE"),
       wdparse_import.booleen(s."AALC"),
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION")
FROM wdparse_import."APPORT_FAMILLE" s;
SELECT setval(pg_get_serial_sequence('"APPORT_FAMILLE"', 'IDAPPORT_FAMILLE'), greatest(coalesce(max("IDAPPORT_FAMILLE"), 0), 1), coalesce(max("IDAPPORT_FAMILLE"), 0) > 0) FROM "APPORT_FAMILLE";

\echo CLIENTS
INSERT INTO "CLIENTS" ("IDCLIENTS", "CODE", "RAISON_SOCIALE", "NOM", "PRENOM", "ADRESSE1", "ADRESSE2", "CODEPOSTAL", "VILLE", "TELEPHONE1", "TELEPHONE2", "TELEPHONEPORTABLE", "TELECOPIE", "ADRESSEEMAIL", "ADRESSESITE", "DATEHEURE_MODIFICATION", "PAYS", "NUM_TVA", "NUM_ACCISE")
SELECT wdparse_import.nombre(s."IDCLIENTS")::BIGINT,
       s."CODE",
       s."RAISON_SOCIALE",
       s."NOM",
       s."PRENOM",
       s."ADRESSE1",
       s."ADRESSE2",
       s."CODEPOSTAL",
       s."VILLE",
       s."TELEPHONE1",
       s."TELEPHONE2",
       s."TELEPHONEPORTABLE",
       s."TELECOPIE",
       s."ADRESSEEMAIL",
       s."ADRESSESITE",
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION"),
       s."PAYS",
       s."NUM_TVA",
       s."NUM_ACCISE"
FROM wdparse_import."CLIENTS" s;
SELECT setval(pg_get_serial_sequence('"CLIENTS"', 'IDCLIENTS'), greatest(coalesce(max("IDCLIENTS"), 0), 1), coalesce(max("IDCLIENTS"), 0) > 0) FROM "CLIENTS";

\echo TEXTE_COURRIER
INSERT INTO "TEXTE_COURRIER" ("IDTEXTE_COURRIER", "CODE", "LIBELLE", "TEXTE", "DATEHEURE_MODIFICATION")
SELECT wdparse_import.nombre(s."IDTEXTE_COURRIER")::BIGINT,
       s."CODE",
       s."LIBELLE",
       s."TEXTE",
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION")
FROM wdparse_import."TEXTE_COURRIER" s;
SELECT setval(pg_get_serial_sequence('"TEXTE_COURRIER"', 'IDTEXTE_COURRIER'), greatest(coalesce(max("IDTEXTE_COURRIER"), 0), 1), coalesce(max("IDTEXTE_COURRIER"), 0) > 0) FROM "TEXTE_COURRIER";

\echo FAMILLES_PRODUITS_DOUANES
INSERT INTO "FAMILLES_PRODUITS_DOUANES" ("IDFAMILLES_PRODUITS_DOUANES", "CODE_FAMILLE", "LIBELLE", "ORDRE_REGIE", "DATEHEURE_MODIFICATION")
SELECT wdparse_import.nombre(s."IDFAMILLES_PRODUITS_DOUANES")::BIGINT,
       s."CODE_FAMILLE",
       s."LIBELLE",
       wdparse_import.nombre(s."ORDRE_REGIE")::INTEGER,
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION")
FROM wdparse_import."FAMILLES_PRODUITS_DOUANES" s;
SELECT setval(pg_get_serial_sequence('"FAMILLES_PRODUITS_DOUANES"', 'IDFAMILLES_PRODUITS_DOUANES'), greatest(coalesce(max("IDFAMILLES_PRODUITS_DOUANES"), 0), 1), coalesce(max("IDFAMILLES_PRODUITS_DOUANES"), 0) > 0) FROM "FAMILLES_PRODUITS_DOUANES";

\echo ZONE_VITICOLE
INSERT INTO "ZONE_VITICOLE" ("IDZONE_VITICOLE", "CODE", "LIBELLE", "DATEHEURE_MODIFICATION", "IDZONEPRODOUANE")
SELECT wdparse_import.nombre(s."IDZONE_VITICOLE")::BIGINT,
       s."CODE",
       s."LIBELLE",
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION"),
       wdparse_import.nombre(s."IDZONEPRODOUANE")::INTEGER
FROM wdparse_import."ZONE_VITICOLE" s;
SELECT setval(pg_get_serial_sequence('"ZONE_VITICOLE"', 'IDZONE_VITICOLE'), greatest(coalesce(max("IDZONE_VITICOLE"), 0), 1), coalesce(max("IDZONE_VITICOLE"), 0) > 0) FROM "ZONE_VITICOLE";

\echo SV8_PRODUIT
INSERT INTO "SV8_PRODUIT" ("IDSV8_PRODUIT", "CODE", "LIBELLE", "DATEHEURE_MODIFICATION")
SELECT wdparse_import.nombre(s."IDSV8_PRODUIT")::BIGINT,
       s."CODE",
       s."LIBELLE",
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION")
FROM wdparse_import."SV8_PRODUIT" s;
SELECT setval(pg_get_serial_sequence('"SV8_PRODUIT"', 'IDSV8_PRODUIT'), greatest(coalesce(max("IDSV8_PRODUIT"), 0), 1), coalesce(max("IDSV8_PRODUIT"), 0) > 0) FROM "SV8_PRODUIT";

\echo EMAIL_EDITON
INSERT INTO "EMAIL_EDITON" ("IDEMAIL_EDITON", "ReferenceEtat", "Objetemail", "CorpsEmail")
SELECT wdparse_import.nombre(s."IDEMAIL_EDITON")::BIGINT,
       s."ReferenceEtat",
       s."Objetemail",
       s."CorpsEmail"
FROM wdparse_import."EMAIL_EDITON" s;
SELECT setval(pg_get_serial_sequence('"EMAIL_EDITON"', 'IDEMAIL_EDITON'), greatest(coalesce(max("IDEMAIL_EDITON"), 0), 1), coalesce(max("IDEMAIL_EDITON"), 0) > 0) FROM "EMAIL_EDITON";

\echo MESSAGESEDITIONS
INSERT INTO "MESSAGESEDITIONS" ("IdMessageEdition", "NoTable", "NoOrdre", "NomEtat", "TexteParametre", "TexteOfficiel", "TexteOfficielON", "TexteofficielModifie", "IdTypeMessage", "EnFctCritere", "IdCritGenRef")
SELECT wdparse_import.nombre(s."IdMessageEdition")::BIGINT,
       wdparse_import.nombre(s."NoTable")::INTEGER,
       wdparse_import.nombre(s."NoOrdre")::INTEGER,
       s."NomEtat",
       s."TexteParametre",
       s."TexteOfficiel",
       wdparse_import.booleen(s."TexteOfficielON"),
       wdparse_import.booleen(s."TexteofficielModifie"),
       wdparse_import.nombre(s."IdTypeMessage")::INTEGER,
       wdparse_import.booleen(s."EnFctCritere"),
       wdparse_import.nombre(s."IdCritGenRef")::INTEGER
FROM wdparse_import."MESSAGESEDITIONS" s;
SELECT setval(pg_get_serial_sequence('"MESSAGESEDITIONS"', 'IdMessageEdition'), greatest(coalesce(max("IdMessageEdition"), 0), 1), coalesce(max("IdMessageEdition"), 0) > 0) FROM "MESSAGESEDITIONS";

\echo MODELE_IMPORTAPPORT_ENTETE
INSERT INTO "MODELE_IMPORTAPPORT_ENTETE" ("IDMODELE_IMPORTAPPORT_ENTETE", "CODE", "LIBELLE", "Format", "DelimiteurASCII", "FormatDate", "NbLigneEntete", "DATEHEURE_MODIFICATION", "DelimiteurClair", "CoefPoids", "CoefVolume")
SELECT wdparse_import.nombre(s."IDMODELE_IMPORTAPPORT_ENTETE")::BIGINT,
       s."CODE",
       s."LIBELLE",
       wdparse_import.nombre(s."Format")::SMALLINT,
       wdparse_import.nombre(s."DelimiteurASCII")::SMALLINT,
       s."FormatDate",
       wdparse_import.nombre(s."NbLigneEntete")::SMALLINT,
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION"),
       s."DelimiteurClair",
       wdparse_import.nombre(s."CoefPoids")::NUMERIC(24, 6),
       wdparse_import.nombre(s."CoefVolume")::NUMERIC(24, 6)
FROM wdparse_import."MODELE_IMPORTAPPORT_ENTETE" s;
SELECT setval(pg_get_serial_sequence('"MODELE_IMPORTAPPORT_ENTETE"', 'IDMODELE_IMPORTAPPORT_ENTETE'), greatest(coalesce(max("IDMODELE_IMPORTAPPORT_ENTETE"), 0), 1), coalesce(max("IDMODELE_IMPORTAPPORT_ENTETE"), 0) > 0) FROM "MODELE_IMPORTAPPORT_ENTETE";

\echo DEPOTS
INSERT INTO "DEPOTS" ("IDDEPOTS", "CODE", "LIBELLE", "NOMPROPRIETAIRE", "GEOLOCALISATION", "OBSERVATION", "DATEHEURE_MODIFICATION")
SELECT wdparse_import.nombre(s."IDDEPOTS")::BIGINT,
       s."CODE",
       s."LIBELLE",
       coalesce(s."NOMPROPRIETAIRE", ''),
       coalesce(s."GEOLOCALISATION", ''),
       coalesce(s."OBSERVATION", ''),
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION")
FROM wdparse_import."DEPOTS" s;
SELECT setval(pg_get_serial_sequence('"DEPOTS"', 'IDDEPOTS'), greatest(coalesce(max("IDDEPOTS"), 0), 1), coalesce(max("IDDEPOTS"), 0) > 0) FROM "DEPOTS";

\echo COURTIERS
INSERT INTO "COURTIERS" ("IDCOURTIERS", "CODE", "RAISON_SOCIALE", "NOM", "PRENOM", "ADRESSE1", "ADRESSE2", "CODEPOSTAL", "VILLE", "TELEPHONE1", "TELEPHONE2", "TELEPHONEPORTABLE", "TELECOPIE", "ADRESSEEMAIL", "ADRESSESITE", "DATEHEURE_MODIFICATION")
SELECT wdparse_import.nombre(s."IDCOURTIERS")::BIGINT,
       s."CODE",
       s."RAISON_SOCIALE",
       s."NOM",
       s."PRENOM",
       s."ADRESSE1",
       s."ADRESSE2",
       s."CODEPOSTAL",
       s."VILLE",
       s."TELEPHONE1",
       s."TELEPHONE2",
       s."TELEPHONEPORTABLE",
       s."TELECOPIE",
       s."ADRESSEEMAIL",
       s."ADRESSESITE",
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION")
FROM wdparse_import."COURTIERS" s;
SELECT setval(pg_get_serial_sequence('"COURTIERS"', 'IDCOURTIERS'), greatest(coalesce(max("IDCOURTIERS"), 0), 1), coalesce(max("IDCOURTIERS"), 0) > 0) FROM "COURTIERS";

\echo TVA_TAUX
INSERT INTO "TVA_TAUX" ("IDTVA_TAUX", "CODE", "LIBELLE", "TAUX", "NUM_CPT", "DATEHEURE_MODIFICATION")
SELECT wdparse_import.nombre(s."IDTVA_TAUX")::BIGINT,
       s."CODE",
       s."LIBELLE",
       wdparse_import.nombre(s."TAUX")::NUMERIC(24, 6),
       s."NUM_CPT",
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION")
FROM wdparse_import."TVA_TAUX" s;
SELECT setval(pg_get_serial_sequence('"TVA_TAUX"', 'IDTVA_TAUX'), greatest(coalesce(max("IDTVA_TAUX"), 0), 1), coalesce(max("IDTVA_TAUX"), 0) > 0) FROM "TVA_TAUX";

\echo FAMILLES_PRODUITS_PAIEMENT
INSERT INTO "FAMILLES_PRODUITS_PAIEMENT" ("IDFAMILLES_PRODUITS_PAIEMENT", "CODE_FAMILLE", "LIBELLE", "DATEHEURE_MODIFICATION", "NUM_CPT_ADH", "NUM_CPT_NADH", "SECTION_ANALYTIQUE_ADH", "SECTION_ANALYTIQUE_NADH")
SELECT wdparse_import.nombre(s."IDFAMILLES_PRODUITS_PAIEMENT")::BIGINT,
       s."CODE_FAMILLE",
       s."LIBELLE",
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION"),
       s."NUM_CPT_ADH",
       s."NUM_CPT_NADH",
       s."SECTION_ANALYTIQUE_ADH",
       s."SECTION_ANALYTIQUE_NADH"
FROM wdparse_import."FAMILLES_PRODUITS_PAIEMENT" s;
SELECT setval(pg_get_serial_sequence('"FAMILLES_PRODUITS_PAIEMENT"', 'IDFAMILLES_PRODUITS_PAIEMENT'), greatest(coalesce(max("IDFAMILLES_PRODUITS_PAIEMENT"), 0), 1), coalesce(max("IDFAMILLES_PRODUITS_PAIEMENT"), 0) > 0) FROM "FAMILLES_PRODUITS_PAIEMENT";

\echo EXPORTS_COMPTABLES
INSERT INTO "EXPORTS_COMPTABLES" ("IDEXPORTS_COMPTABLES", "DATE_EXPORT", "DATEHEURE_MODIFICATION", "GENERATION_FACTURATION", "GENERATION_REGLEMENT", "CAMPAGNE", "TYPE", "DATE_DU", "DATE_AU", "FACTURE_DISTILLERIE", "FACTURE_GROUPEMENT", "LIBELLE_COMPTABLE", "LIBELLE")
SELECT wdparse_import.nombre(s."IDEXPORTS_COMPTABLES")::BIGINT,
       wdparse_import.date(s."DATE_EXPORT"),
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION"),
       wdparse_import.booleen(s."GENERATION_FACTURATION"),
       wdparse_import.booleen(s."GENERATION_REGLEMENT"),
       wdparse_import.nombre(s."CAMPAGNE")::INTEGER,
       wdparse_import.nombre(s."TYPE")::SMALLINT,
       wdparse_import.date(s."DATE_DU"),
       wdparse_import.date(s."DATE_AU"),
       wdparse_import.booleen(s."FACTURE_DISTILLERIE"),
       wdparse_import.booleen(s."FACTURE_GROUPEMENT"),
       s."LIBELLE_COMPTABLE",
       s."LIBELLE"
FROM wdparse_import."EXPORTS_COMPTABLES" s;
SELECT setval(pg_get_serial_sequence('"EXPORTS_COMPTABLES"', 'IDEXPORTS_COMPTABLES'), greatest(coalesce(max("IDEXPORTS_COMPTABLES"), 0), 1), coalesce(max("IDEXPORTS_COMPTABLES"), 0) > 0) FROM "EXPORTS_COMPTABLES";

\echo TYPE_ALCOOL
INSERT INTO "TYPE_ALCOOL" ("IDTYPE_ALCOOL", "CodeTypeAlcool", "TypeOnivin", "TAVAlcool", "DATEHEURE_MODIFICATION", "Colonne_FrAgrimer")
SELECT wdparse_import.nombre(s."IDTYPE_ALCOOL")::BIGINT,
       s."CodeTypeAlcool",
       s."TypeOnivin",
       s."TAVAlcool",
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION"),
       wdparse_import.nombre(s."Colonne_FrAgrimer")::INTEGER
FROM wdparse_import."TYPE_ALCOOL" s;
SELECT setval(pg_get_serial_sequence('"TYPE_ALCOOL"', 'IDTYPE_ALCOOL'), greatest(coalesce(max("IDTYPE_ALCOOL"), 0), 1), coalesce(max("IDTYPE_ALCOOL"), 0) > 0) FROM "TYPE_ALCOOL";

\echo NOMENCLATURE_CEE
INSERT INTO "NOMENCLATURE_CEE" ("IDNOMENCLATURE_CEE", "CODE", "LIBELLE", "CODE_STAT_REGION", "DATEHEURE_MODIFICATION")
SELECT wdparse_import.nombre(s."IDNOMENCLATURE_CEE")::BIGINT,
       s."CODE",
       s."LIBELLE",
       s."CODE_STAT_REGION",
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION")
FROM wdparse_import."NOMENCLATURE_CEE" s;
SELECT setval(pg_get_serial_sequence('"NOMENCLATURE_CEE"', 'IDNOMENCLATURE_CEE'), greatest(coalesce(max("IDNOMENCLATURE_CEE"), 0), 1), coalesce(max("IDNOMENCLATURE_CEE"), 0) > 0) FROM "NOMENCLATURE_CEE";

\echo GPU_HistoMdp
INSERT INTO "GPU_HistoMdp" ("IDGPU_HistoMdp", "Login", "Date_Maj", "MotPasse1", "MotPasse2", "MotPasse3")
SELECT wdparse_import.nombre(s."IDGPU_HistoMdp")::BIGINT,
       coalesce(s."Login", ''),
       wdparse_import.date(s."Date_Maj"),
       coalesce(s."MotPasse1", ''),
       coalesce(s."MotPasse2", ''),
       coalesce(s."MotPasse3", '')
FROM wdparse_import."GPU_HistoMdp" s;
SELECT setval(pg_get_serial_sequence('"GPU_HistoMdp"', 'IDGPU_HistoMdp'), greatest(coalesce(max("IDGPU_HistoMdp"), 0), 1), coalesce(max("IDGPU_HistoMdp"), 0) > 0) FROM "GPU_HistoMdp";

\echo PAYS
INSERT INTO "PAYS" ("IDPAYS", "Code", "Libelle", "CodeISO")
SELECT wdparse_import.nombre(s."IDPAYS")::BIGINT,
       coalesce(s."Code", ''),
       coalesce(s."Libelle", ''),
       coalesce(s."CodeISO", '')
FROM wdparse_import."PAYS" s;
SELECT setval(pg_get_serial_sequence('"PAYS"', 'IDPAYS'), greatest(coalesce(max("IDPAYS"), 0), 1), coalesce(max("IDPAYS"), 0) > 0) FROM "PAYS";

\echo SYS_PARAMS_VALEURS
INSERT INTO "SYS_PARAMS_VALEURS" ("IDSYS_PARAMS_VALEURS", "IDSYS_PARAMS_DEFINITIONS", "Utilisateurs", "Campagne", "Valeur", "IDSociete")
SELECT wdparse_import.nombre(s."IDSYS_PARAMS_VALEURS")::BIGINT,
       nullif(wdparse_import.nombre(s."IDSYS_PARAMS_DEFINITIONS"), 0)::INTEGER,
       coalesce(s."Utilisateurs", ''),
       CASE WHEN wdparse_import.vide(s."Campagne") THEN 0 ELSE wdparse_import.nombre(s."Campagne")::INTEGER END,
       coalesce(s."Valeur", ''),
       nullif(wdparse_import.nombre(s."IDSociete"), 0)::INTEGER
FROM wdparse_import."SYS_PARAMS_VALEURS" s;
SELECT setval(pg_get_serial_sequence('"SYS_PARAMS_VALEURS"', 'IDSYS_PARAMS_VALEURS'), greatest(coalesce(max("IDSYS_PARAMS_VALEURS"), 0), 1), coalesce(max("IDSYS_PARAMS_VALEURS"), 0) > 0) FROM "SYS_PARAMS_VALEURS";

\echo SYS_CHAMPS_COMPLEMENTS_VALEURS
INSERT INTO "SYS_CHAMPS_COMPLEMENTS_VALEURS" ("IDSYS_CHAMPS_COMPLEMENTS_VALEURS", "IDSYS_CHAMPS_COMPLEMENTS_DEFINITION", "Complement_Numero", "Table_Lie", "IdEnrLie", "Valeur", "Campagne")
SELECT wdparse_import.nombre(s."IDSYS_CHAMPS_COMPLEMENTS_VALEURS")::BIGINT,
       nullif(wdparse_import.nombre(s."IDSYS_CHAMPS_COMPLEMENTS_DEFINITION"), 0)::BIGINT,
       CASE WHEN wdparse_import.vide(s."Complement_Numero") THEN 0 ELSE wdparse_import.nombre(s."Complement_Numero")::SMALLINT END,
       coalesce(s."Table_Lie", ''),
       CASE WHEN wdparse_import.vide(s."IdEnrLie") THEN 0 ELSE wdparse_import.nombre(s."IdEnrLie")::BIGINT END,
       coalesce(s."Valeur", ''),
       CASE WHEN wdparse_import.vide(s."Campagne") THEN 0 ELSE wdparse_import.nombre(s."Campagne")::INTEGER END
FROM wdparse_import."SYS_CHAMPS_COMPLEMENTS_VALEURS" s;
SELECT setval(pg_get_serial_sequence('"SYS_CHAMPS_COMPLEMENTS_VALEURS"', 'IDSYS_CHAMPS_COMPLEMENTS_VALEURS'), greatest(coalesce(max("IDSYS_CHAMPS_COMPLEMENTS_VALEURS"), 0), 1), coalesce(max("IDSYS_CHAMPS_COMPLEMENTS_VALEURS"), 0) > 0) FROM "SYS_CHAMPS_COMPLEMENTS_VALEURS";

\echo SYS_Parametres_Affichages_Defaut
INSERT INTO "SYS_Parametres_Affichages_Defaut" ("IDParametres_Affichages_Defaut", "IDParametres_Affichages", "Utilisateurs")
SELECT wdparse_import.nombre(s."IDParametres_Affichages_Defaut")::BIGINT,
       nullif(wdparse_import.nombre(s."IDParametres_Affichages"), 0)::INTEGER,
       coalesce(s."Utilisateurs", '')
FROM wdparse_import."SYS_Parametres_Affichages_Defaut" s;
SELECT setval(pg_get_serial_sequence('"SYS_Parametres_Affichages_Defaut"', 'IDParametres_Affichages_Defaut'), greatest(coalesce(max("IDParametres_Affichages_Defaut"), 0), 1), coalesce(max("IDParametres_Affichages_Defaut"), 0) > 0) FROM "SYS_Parametres_Affichages_Defaut";

\echo PRODUITS_DOUANES
INSERT INTO "PRODUITS_DOUANES" ("IDPRODUITS_DOUANES", "CODE_PRODUIT_DOUANE", "LIBELLE", "ID_CATEGORIE_PRODUIT", "CODE_PRODOUANE", "IDTYPES_DROITS", "DATEHEURE_MODIFICATION", "IDFAMILLES_PRODUITS_DOUANES", "DEGRE")
SELECT wdparse_import.nombre(s."IDPRODUITS_DOUANES")::BIGINT,
       s."CODE_PRODUIT_DOUANE",
       s."LIBELLE",
       wdparse_import.nombre(s."ID_CATEGORIE_PRODUIT")::INTEGER,
       s."CODE_PRODOUANE",
       nullif(wdparse_import.nombre(s."IDTYPES_DROITS"), 0)::BIGINT,
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION"),
       nullif(wdparse_import.nombre(s."IDFAMILLES_PRODUITS_DOUANES"), 0)::BIGINT,
       wdparse_import.nombre(s."DEGRE")::NUMERIC(24, 6)
FROM wdparse_import."PRODUITS_DOUANES" s;
SELECT setval(pg_get_serial_sequence('"PRODUITS_DOUANES"', 'IDPRODUITS_DOUANES'), greatest(coalesce(max("IDPRODUITS_DOUANES"), 0), 1), coalesce(max("IDPRODUITS_DOUANES"), 0) > 0) FROM "PRODUITS_DOUANES";

\echo VITI_COMMUNES
INSERT INTO "VITI_COMMUNES" ("IDVITI_COMMUNES", "CODE", "NOM", "ZONE", "VITICULTURE", "SACI", "OBSERVATION", "IDVITI_RECETTES_DOUANES", "IDVITI_SERVICES", "DATEHEURE_MODIFICATION")
SELECT wdparse_import.nombre(s."IDVITI_COMMUNES")::BIGINT,
       s."CODE",
       s."NOM",
       s."ZONE",
       s."VITICULTURE",
       s."SACI",
       s."OBSERVATION",
       nullif(wdparse_import.nombre(s."IDVITI_RECETTES_DOUANES"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDVITI_SERVICES"), 0)::BIGINT,
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION")
FROM wdparse_import."VITI_COMMUNES" s;
SELECT setval(pg_get_serial_sequence('"VITI_COMMUNES"', 'IDVITI_COMMUNES'), greatest(coalesce(max("IDVITI_COMMUNES"), 0), 1), coalesce(max("IDVITI_COMMUNES"), 0) > 0) FROM "VITI_COMMUNES";

\echo CONTACTS
INSERT INTO "CONTACTS" ("IDCONTACTS", "NOM", "PRENOM", "TELEPHONE1", "TELEPHONE2", "TELEPHONEPORTABLE", "ADRESSEEMAIL", "ENVOI_EMAILING", "IDCONTACT_FONCTION", "DATEHEURE_MODIFICATION", "ADRESSE1", "ADRESSE2", "CODEPOSTAL", "VILLE", "PAYS", "NUM_MANDAT", "OBSERVATIONS", "INVITATIONAG")
SELECT wdparse_import.nombre(s."IDCONTACTS")::BIGINT,
       s."NOM",
       s."PRENOM",
       s."TELEPHONE1",
       s."TELEPHONE2",
       s."TELEPHONEPORTABLE",
       s."ADRESSEEMAIL",
       wdparse_import.booleen(s."ENVOI_EMAILING"),
       nullif(wdparse_import.nombre(s."IDCONTACT_FONCTION"), 0)::BIGINT,
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION"),
       s."ADRESSE1",
       s."ADRESSE2",
       s."CODEPOSTAL",
       s."VILLE",
       s."PAYS",
       s."NUM_MANDAT",
       s."OBSERVATIONS",
       wdparse_import.booleen(s."INVITATIONAG")
FROM wdparse_import."CONTACTS" s;
SELECT setval(pg_get_serial_sequence('"CONTACTS"', 'IDCONTACTS'), greatest(coalesce(max("IDCONTACTS"), 0), 1), coalesce(max("IDCONTACTS"), 0) > 0) FROM "CONTACTS";

\echo APPORT_TYPE
INSERT INTO "APPORT_TYPE" ("IDAPPORT_TYPE", "CODE", "LIBELLE", "IDAPPORT_FAMILLE", "REGL", "SANSCONTRAT", "TVP", "TVM", "TDP", "TCLIENTX", "TAP", "TAM", "OBSERVATION", "MODEECH", "BPDAPP", "NBRMOIS", "NBRJOURS", "DTECH", "TAUXR", "TAUXP", "DATEHEURE_MODIFICATION", "CodeFrAgriMer", "CodeFrAgriMerTypeVin", "APPORTPERIODEDEBUT", "APPORTPERIODEFIN", "APPORTANNEEDEBUT", "APPORTANNEEFIN")
SELECT wdparse_import.nombre(s."IDAPPORT_TYPE")::BIGINT,
       s."CODE",
       s."LIBELLE",
       nullif(wdparse_import.nombre(s."IDAPPORT_FAMILLE"), 0)::BIGINT,
       s."REGL",
       wdparse_import.booleen(s."SANSCONTRAT"),
       wdparse_import.nombre(s."TVP")::NUMERIC(24, 6),
       wdparse_import.nombre(s."TVM")::NUMERIC(24, 6),
       wdparse_import.nombre(s."TDP")::NUMERIC(24, 6),
       wdparse_import.nombre(s."TCLIENTX")::NUMERIC(24, 6),
       wdparse_import.nombre(s."TAP")::NUMERIC(24, 6),
       wdparse_import.nombre(s."TAM")::NUMERIC(24, 6),
       s."OBSERVATION",
       wdparse_import.nombre(s."MODEECH")::SMALLINT,
       wdparse_import.nombre(s."BPDAPP")::SMALLINT,
       wdparse_import.nombre(s."NBRMOIS")::SMALLINT,
       wdparse_import.nombre(s."NBRJOURS")::SMALLINT,
       wdparse_import.date(s."DTECH"),
       wdparse_import.nombre(s."TAUXR")::NUMERIC(24, 6),
       wdparse_import.nombre(s."TAUXP")::NUMERIC(24, 6),
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION"),
       s."CodeFrAgriMer",
       s."CodeFrAgriMerTypeVin",
       wdparse_import.date(s."APPORTPERIODEDEBUT"),
       wdparse_import.date(s."APPORTPERIODEFIN"),
       wdparse_import.nombre(s."APPORTANNEEDEBUT")::SMALLINT,
       wdparse_import.nombre(s."APPORTANNEEFIN")::SMALLINT
FROM wdparse_import."APPORT_TYPE" s;
SELECT setval(pg_get_serial_sequence('"APPORT_TYPE"', 'IDAPPORT_TYPE'), greatest(coalesce(max("IDAPPORT_TYPE"), 0), 1), coalesce(max("IDAPPORT_TYPE"), 0) > 0) FROM "APPORT_TYPE";

\echo SV8_ZONE_VITICOLE_PRODUIT
INSERT INTO "SV8_ZONE_VITICOLE_PRODUIT" ("IDSV8_PRODUIT", "IDZONE_VITICOLE", "TAUX", "DATEHEURE_MODIFICATION")
SELECT wdparse_import.nombre(s."IDSV8_PRODUIT")::BIGINT,
       wdparse_import.nombre(s."IDZONE_VITICOLE")::BIGINT,
       CASE WHEN wdparse_import.vide(s."TAUX") THEN 0 ELSE wdparse_import.nombre(s."TAUX")::NUMERIC(24, 6) END,
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION")
FROM wdparse_import."SV8_ZONE_VITICOLE_PRODUIT" s;

\echo MODELE_IMPORTAPPORT_DETAIL
INSERT INTO "MODELE_IMPORTAPPORT_DETAIL" ("IDMODELE_IMPORTAPPORT_DETAIL", "IDMODELE_IMPORTAPPORT_ENTETE", "NomChamp", "PositionDebut", "Longueur", "ValeurDefaut", "ASaisir")
SELECT wdparse_import.nombre(s."IDMODELE_IMPORTAPPORT_DETAIL")::BIGINT,
       nullif(wdparse_import.nombre(s."IDMODELE_IMPORTAPPORT_ENTETE"), 0)::BIGINT,
       s."NomChamp",
       wdparse_import.nombre(s."PositionDebut")::BIGINT,
       wdparse_import.nombre(s."Longueur")::BIGINT,
       s."ValeurDefaut",
       wdparse_import.booleen(s."ASaisir")
FROM wdparse_import."MODELE_IMPORTAPPORT_DETAIL" s;
SELECT setval(pg_get_serial_sequence('"MODELE_IMPORTAPPORT_DETAIL"', 'IDMODELE_IMPORTAPPORT_DETAIL'), greatest(coalesce(max("IDMODELE_IMPORTAPPORT_DETAIL"), 0), 1), coalesce(max("IDMODELE_IMPORTAPPORT_DETAIL"), 0) > 0) FROM "MODELE_IMPORTAPPORT_DETAIL";

\echo BANQUES
INSERT INTO "BANQUES" ("IDBANQUES", "T4RIBBANQ", "T4RIBGUI", "T4RIBCPTE", "T4RIBCLE", "T4RIBTITU", "T4RIBNOMBANQ", "T4RIBADRBANQ", "T4RIBNO", "T4BICCodeBANQ", "T4BICCodeIsoPays", "T4BICLocalisation", "T4BICBranchCode", "T4IBANCodePays", "T4IBANCle", "T4IBANBBAN", "T4RUM", "T4RUMDATE", "T4FRST", "DATEHEURE_MODIFICATION", "NUM_CPT", "CODE_JOURNAL_CPT", "PREFIXE_CPT", "COMPTEUR_CPT", "Ville", "CodePostal", "IDPAYS")
SELECT wdparse_import.nombre(s."IDBANQUES")::BIGINT,
       coalesce(s."T4RIBBANQ", ''),
       coalesce(s."T4RIBGUI", ''),
       coalesce(s."T4RIBCPTE", ''),
       coalesce(s."T4RIBCLE", ''),
       coalesce(s."T4RIBTITU", ''),
       coalesce(s."T4RIBNOMBANQ", ''),
       coalesce(s."T4RIBADRBANQ", ''),
       coalesce(s."T4RIBNO", ''),
       coalesce(s."T4BICCodeBANQ", ''),
       coalesce(s."T4BICCodeIsoPays", ''),
       coalesce(s."T4BICLocalisation", ''),
       coalesce(s."T4BICBranchCode", ''),
       coalesce(s."T4IBANCodePays", ''),
       coalesce(s."T4IBANCle", ''),
       coalesce(s."T4IBANBBAN", ''),
       coalesce(s."T4RUM", ''),
       CASE WHEN wdparse_import.date_vide(s."T4RUMDATE") THEN DATE '1980-01-01' ELSE wdparse_import.date(s."T4RUMDATE") END,
       CASE WHEN wdparse_import.vide(s."T4FRST") THEN FALSE ELSE wdparse_import.booleen(s."T4FRST") END,
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION"),
       coalesce(s."NUM_CPT", ''),
       coalesce(s."CODE_JOURNAL_CPT", ''),
       coalesce(s."PREFIXE_CPT", ''),
       CASE WHEN wdparse_import.vide(s."COMPTEUR_CPT") THEN 0 ELSE wdparse_import.nombre(s."COMPTEUR_CPT")::NUMERIC(20) END,
       coalesce(s."Ville", ''),
       coalesce(s."CodePostal", ''),
       nullif(wdparse_import.nombre(s."IDPAYS"), 0)::BIGINT
FROM wdparse_import."BANQUES" s;
SELECT setval(pg_get_serial_sequence('"BANQUES"', 'IDBANQUES'), greatest(coalesce(max("IDBANQUES"), 0), 1), coalesce(max("IDBANQUES"), 0) > 0) FROM "BANQUES";

\echo PRODUITS_PAIEMENT
INSERT INTO "PRODUITS_PAIEMENT" ("IDPRODUITS_PAIEMENT", "CODE", "LIBELLE", "IDFAMILLES_PRODUITS_PAIEMENT", "IDTVA_TAUX", "PU", "PARAM_QUANTITE", "PARAM_DEGRE", "PARAM_TYPEALCOOL", "PARAM_ALCOOL", "PARAM_MONTANT", "DATEHEURE_MODIFICATION", "COEFF_CONV_ALCP", "DEDUCTIONCOLLECTE", "FACTURE_QTE", "FACTURE_DEGRE", "FACTURE_ALCP", "FACTURE_PUHT")
SELECT wdparse_import.nombre(s."IDPRODUITS_PAIEMENT")::BIGINT,
       s."CODE",
       s."LIBELLE",
       nullif(wdparse_import.nombre(s."IDFAMILLES_PRODUITS_PAIEMENT"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDTVA_TAUX"), 0)::BIGINT,
       wdparse_import.nombre(s."PU")::NUMERIC(24, 6),
       wdparse_import.nombre(s."PARAM_QUANTITE")::SMALLINT,
       wdparse_import.nombre(s."PARAM_DEGRE")::SMALLINT,
       wdparse_import.nombre(s."PARAM_TYPEALCOOL")::SMALLINT,
       wdparse_import.nombre(s."PARAM_ALCOOL")::SMALLINT,
       wdparse_import.nombre(s."PARAM_MONTANT")::SMALLINT,
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION"),
       wdparse_import.nombre(s."COEFF_CONV_ALCP")::INTEGER,
       wdparse_import.booleen(s."DEDUCTIONCOLLECTE"),
       wdparse_import.booleen(s."FACTURE_QTE"),
       wdparse_import.booleen(s."FACTURE_DEGRE"),
       wdparse_import.booleen(s."FACTURE_ALCP"),
       wdparse_import.booleen(s."FACTURE_PUHT")
FROM wdparse_import."PRODUITS_PAIEMENT" s;
SELECT setval(pg_get_serial_sequence('"PRODUITS_PAIEMENT"', 'IDPRODUITS_PAIEMENT'), greatest(coalesce(max("IDPRODUITS_PAIEMENT"), 0), 1), coalesce(max("IDPRODUITS_PAIEMENT"), 0) > 0) FROM "PRODUITS_PAIEMENT";

\echo SITES_DISTILLERIES
INSERT INTO "SITES_DISTILLERIES" ("IDSITES_DISTILLERIES", "CODE_SITE", "LIBELLE", "CODE_APPORT", "NOM_SITE", "ADRESSE1", "ADRESSE2", "CODEPOSTAL", "VILLE", "TELEPHONE1", "TELEPHONE2", "TELEPHONEPORTABLE", "TELECOPIE", "ADRESSEEMAIL", "ADRESSESITE", "CodeFRAgrimer", "GRPFRAgrimer", "INSE", "APE", "PPMCVI", "NUM_ACCISE", "NUM_TVA", "NUM_SIRET", "DATEHEURE_MODIFICATION", "IDDISTILLERIE_APPORTEUSE", "GENERATION_RELOGEMENT_ENTREE", "IDVITI_RECETTES_DOUANES", "Logo", "IDBANQUES")
SELECT wdparse_import.nombre(s."IDSITES_DISTILLERIES")::BIGINT,
       s."CODE_SITE",
       s."LIBELLE",
       s."CODE_APPORT",
       s."NOM_SITE",
       s."ADRESSE1",
       s."ADRESSE2",
       s."CODEPOSTAL",
       s."VILLE",
       s."TELEPHONE1",
       s."TELEPHONE2",
       s."TELEPHONEPORTABLE",
       s."TELECOPIE",
       s."ADRESSEEMAIL",
       s."ADRESSESITE",
       s."CodeFRAgrimer",
       s."GRPFRAgrimer",
       s."INSE",
       s."APE",
       s."PPMCVI",
       s."NUM_ACCISE",
       s."NUM_TVA",
       s."NUM_SIRET",
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION"),
       nullif(wdparse_import.nombre(s."IDDISTILLERIE_APPORTEUSE"), 0)::BIGINT,
       wdparse_import.booleen(s."GENERATION_RELOGEMENT_ENTREE"),
       nullif(wdparse_import.nombre(s."IDVITI_RECETTES_DOUANES"), 0)::BIGINT,
       NULL,
       nullif(wdparse_import.nombre(s."IDBANQUES"), 0)::BIGINT
FROM wdparse_import."SITES_DISTILLERIES" s;
SELECT setval(pg_get_serial_sequence('"SITES_DISTILLERIES"', 'IDSITES_DISTILLERIES'), greatest(coalesce(max("IDSITES_DISTILLERIES"), 0), 1), coalesce(max("IDSITES_DISTILLERIES"), 0) > 0) FROM "SITES_DISTILLERIES";
-- SITES_DISTILLERIES.Logo : mémo binaire, absent des CSV, à reprendre à part.

\echo PRODUITS
INSERT INTO "PRODUITS" ("IDPRODUITS", "CODE_PRODUIT", "LIBELLE", "IDPRODUITS_DOUANES", "IDUNITES_STOCKAGES_1", "IDUNITES_STOCKAGES_2", "IDFAMILLES_PRODUITS", "CODE_APPORT", "CAPACITE_BOUTEILLE", "DATEHEURE_MODIFICATION", "DEGRE_MIN", "DEGRE_MAX", "DEGRE_BOUTEILLE", "TypeMLV", "IDPRODUITS_PAIEMENT", "CONDITIONNEMENT", "FISCALISE", "POIDSBRUT", "POIDSNET", "IDTYPEPRODUITPRODOUANE", "IDCATEGORIEPRODUITPRODOUANE", "IDNOMENCLATURE_CEE", "IDZONE_VITICOLE", "DESCRIPTION_COMMERCIALE", "MARQUE_COMMERCIALE", "IDPRODUITS_STOCK", "EXPORT_SORTIE", "EXPORT_LIBELLE", "ESTINACTIF")
SELECT wdparse_import.nombre(s."IDPRODUITS")::BIGINT,
       s."CODE_PRODUIT",
       s."LIBELLE",
       nullif(wdparse_import.nombre(s."IDPRODUITS_DOUANES"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDUNITES_STOCKAGES_1"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDUNITES_STOCKAGES_2"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDFAMILLES_PRODUITS"), 0)::BIGINT,
       s."CODE_APPORT",
       wdparse_import.nombre(s."CAPACITE_BOUTEILLE")::NUMERIC(24, 6),
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION"),
       wdparse_import.nombre(s."DEGRE_MIN")::NUMERIC(24, 6),
       wdparse_import.nombre(s."DEGRE_MAX")::NUMERIC(24, 6),
       wdparse_import.nombre(s."DEGRE_BOUTEILLE")::NUMERIC(24, 6),
       s."TypeMLV",
       nullif(wdparse_import.nombre(s."IDPRODUITS_PAIEMENT"), 0)::BIGINT,
       wdparse_import.nombre(s."CONDITIONNEMENT")::BIGINT,
       wdparse_import.booleen(s."FISCALISE"),
       wdparse_import.nombre(s."POIDSBRUT")::NUMERIC(24, 6),
       wdparse_import.nombre(s."POIDSNET")::NUMERIC(24, 6),
       wdparse_import.nombre(s."IDTYPEPRODUITPRODOUANE")::INTEGER,
       wdparse_import.nombre(s."IDCATEGORIEPRODUITPRODOUANE")::INTEGER,
       nullif(wdparse_import.nombre(s."IDNOMENCLATURE_CEE"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDZONE_VITICOLE"), 0)::BIGINT,
       s."DESCRIPTION_COMMERCIALE",
       s."MARQUE_COMMERCIALE",
       nullif(wdparse_import.nombre(s."IDPRODUITS_STOCK"), 0)::BIGINT,
       wdparse_import.booleen(s."EXPORT_SORTIE"),
       s."EXPORT_LIBELLE",
       wdparse_import.booleen(s."ESTINACTIF")
FROM wdparse_import."PRODUITS" s;
SELECT setval(pg_get_serial_sequence('"PRODUITS"', 'IDPRODUITS'), greatest(coalesce(max("IDPRODUITS"), 0), 1), coalesce(max("IDPRODUITS"), 0) > 0) FROM "PRODUITS";

\echo SOUS_ENTREPOSITAIRES
INSERT INTO "SOUS_ENTREPOSITAIRES" ("IDSOUS_ENTREPOSITAIRES", "IDSITES_DISTILLERIES", "CODE_SOUS_ENTREPOSITAIRE", "LIBELLE", "NUM_ACCISE", "DATEHEURE_MODIFICATION", "CodeFRAgrimer")
SELECT wdparse_import.nombre(s."IDSOUS_ENTREPOSITAIRES")::BIGINT,
       nullif(wdparse_import.nombre(s."IDSITES_DISTILLERIES"), 0)::BIGINT,
       s."CODE_SOUS_ENTREPOSITAIRE",
       s."LIBELLE",
       s."NUM_ACCISE",
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION"),
       s."CodeFRAgrimer"
FROM wdparse_import."SOUS_ENTREPOSITAIRES" s;
SELECT setval(pg_get_serial_sequence('"SOUS_ENTREPOSITAIRES"', 'IDSOUS_ENTREPOSITAIRES'), greatest(coalesce(max("IDSOUS_ENTREPOSITAIRES"), 0), 1), coalesce(max("IDSOUS_ENTREPOSITAIRES"), 0) > 0) FROM "SOUS_ENTREPOSITAIRES";

\echo COMPTEURS_ALCOOL
INSERT INTO "COMPTEURS_ALCOOL" ("IDCOMPTEURS_ALCOOL", "IDSITES_DISTILLERIES", "NUM_COMPTEUR", "INDEX_VOLUME", "INDEX_ALCOOL", "DATEHEURE_MODIFICATION", "PRCT_FREINTE")
SELECT wdparse_import.nombre(s."IDCOMPTEURS_ALCOOL")::BIGINT,
       nullif(wdparse_import.nombre(s."IDSITES_DISTILLERIES"), 0)::BIGINT,
       s."NUM_COMPTEUR",
       wdparse_import.nombre(s."INDEX_VOLUME")::NUMERIC(24, 6),
       wdparse_import.nombre(s."INDEX_ALCOOL")::NUMERIC(24, 6),
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION"),
       wdparse_import.nombre(s."PRCT_FREINTE")::NUMERIC(24, 6)
FROM wdparse_import."COMPTEURS_ALCOOL" s;
SELECT setval(pg_get_serial_sequence('"COMPTEURS_ALCOOL"', 'IDCOMPTEURS_ALCOOL'), greatest(coalesce(max("IDCOMPTEURS_ALCOOL"), 0), 1), coalesce(max("IDCOMPTEURS_ALCOOL"), 0) > 0) FROM "COMPTEURS_ALCOOL";

\echo APPORTEURS
INSERT INTO "APPORTEURS" ("IDAPPORTEURS", "CODE_APPORTEUR", "EST_INACTIF", "RAISON_SOCIALE", "IDSITES_DISTILLERIES", "IDDISTILLERIE_APPORTEUSE", "IDAPPORTEURS_GROUPEMENT", "IDTYPE_APPORTEUR", "ADHERENT", "NOCVI_EVV", "IDVITI_COMMUNES", "ASSUJETTITVA", "NUM_TVA", "NUM_ACCISE", "NUM_BOUILLEUR", "NUM_SIRET", "RENTE", "DEMITARIF", "NOM", "PRENOM", "ADRESSE1", "ADRESSE2", "CODEPOSTAL", "VILLE", "TELEPHONE1", "TELEPHONE2", "TELEPHONEPORTABLE", "TELECOPIE", "ADRESSEEMAIL", "ENVOI_EMAILING", "ADRESSESITE", "DATENAISSANCE", "IDSECTEUR", "IDRACINE_COMPTABLE", "NUM_CPT", "APPORTEUR_MARC", "IDTRANSPORTEURS", "TRANSPORT_ADHERENT", "IDMODE_REGLEMENT", "ENRICHISSEMENT", "DATE_ADHESION", "DATE_FIN_ENGAGEMENT", "MANDAT", "DATE_MANDAT", "NUM_MANDAT", "NOME", "ADRESSE1E", "ADRESSE2E", "CODEPOSTALE", "VILLEE", "TELEPHONE1E", "TELEPHONE2E", "TELEPHONEPORTABLEE", "TELECOPIEE", "ADRESSEEMAILE", "ENVOI_EMAILINGE", "ADRESSESITEE", "OBSERVATIONS", "DATE_CREATION", "DATEHEURE_MODIFICATION", "IDZONE_VITICOLE", "IDDEPOTS", "IDCOURTIERS", "REGISTRE_COMMERCE", "APPORTEUR_PARTIEL", "APPORTEUR_LIES", "APPORTEUR_HORSGROUPEMENT", "ADRESSE_COMMUNICATION", "LIEU_SERVICE_IMPOTS", "IDPAYS", "AdresseElectronique")
SELECT wdparse_import.nombre(s."IDAPPORTEURS")::BIGINT,
       s."CODE_APPORTEUR",
       wdparse_import.booleen(s."EST_INACTIF"),
       s."RAISON_SOCIALE",
       nullif(wdparse_import.nombre(s."IDSITES_DISTILLERIES"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDDISTILLERIE_APPORTEUSE"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDAPPORTEURS_GROUPEMENT"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDTYPE_APPORTEUR"), 0)::BIGINT,
       wdparse_import.booleen(s."ADHERENT"),
       s."NOCVI_EVV",
       nullif(wdparse_import.nombre(s."IDVITI_COMMUNES"), 0)::BIGINT,
       wdparse_import.booleen(s."ASSUJETTITVA"),
       s."NUM_TVA",
       s."NUM_ACCISE",
       s."NUM_BOUILLEUR",
       s."NUM_SIRET",
       wdparse_import.booleen(s."RENTE"),
       wdparse_import.booleen(s."DEMITARIF"),
       s."NOM",
       s."PRENOM",
       s."ADRESSE1",
       s."ADRESSE2",
       s."CODEPOSTAL",
       s."VILLE",
       s."TELEPHONE1",
       s."TELEPHONE2",
       s."TELEPHONEPORTABLE",
       s."TELECOPIE",
       s."ADRESSEEMAIL",
       wdparse_import.booleen(s."ENVOI_EMAILING"),
       s."ADRESSESITE",
       wdparse_import.date(s."DATENAISSANCE"),
       nullif(wdparse_import.nombre(s."IDSECTEUR"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDRACINE_COMPTABLE"), 0)::BIGINT,
       s."NUM_CPT",
       wdparse_import.booleen(s."APPORTEUR_MARC"),
       nullif(wdparse_import.nombre(s."IDTRANSPORTEURS"), 0)::BIGINT,
       wdparse_import.booleen(s."TRANSPORT_ADHERENT"),
       nullif(wdparse_import.nombre(s."IDMODE_REGLEMENT"), 0)::BIGINT,
       wdparse_import.booleen(s."ENRICHISSEMENT"),
       wdparse_import.date(s."DATE_ADHESION"),
       wdparse_import.date(s."DATE_FIN_ENGAGEMENT"),
       wdparse_import.booleen(s."MANDAT"),
       wdparse_import.date(s."DATE_MANDAT"),
       s."NUM_MANDAT",
       s."NOME",
       s."ADRESSE1E",
       s."ADRESSE2E",
       s."CODEPOSTALE",
       s."VILLEE",
       s."TELEPHONE1E",
       s."TELEPHONE2E",
       s."TELEPHONEPORTABLEE",
       s."TELECOPIEE",
       s."ADRESSEEMAILE",
       wdparse_import.booleen(s."ENVOI_EMAILINGE"),
       s."ADRESSESITEE",
       s."OBSERVATIONS",
       s."DATE_CREATION",
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION"),
       nullif(wdparse_import.nombre(s."IDZONE_VITICOLE"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDDEPOTS"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDCOURTIERS"), 0)::BIGINT,
       s."REGISTRE_COMMERCE",
       wdparse_import.booleen(s."APPORTEUR_PARTIEL"),
       wdparse_import.booleen(s."APPORTEUR_LIES"),
       wdparse_import.booleen(s."APPORTEUR_HORSGROUPEMENT"),
       wdparse_import.nombre(s."ADRESSE_COMMUNICATION")::SMALLINT,
       s."LIEU_SERVICE_IMPOTS",
       nullif(wdparse_import.nombre(s."IDPAYS"), 0)::BIGINT,
       coalesce(s."AdresseElectronique", '')
FROM wdparse_import."APPORTEURS" s;
SELECT setval(pg_get_serial_sequence('"APPORTEURS"', 'IDAPPORTEURS'), greatest(coalesce(max("IDAPPORTEURS"), 0), 1), coalesce(max("IDAPPORTEURS"), 0) > 0) FROM "APPORTEURS";

\echo APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN
INSERT INTO "APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN" ("IDAPPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN", "DEGMAXI", "DEGMINI", "IDAPPORT_TYPE", "IDTYPEVIN", "IDPRODUITS", "DATEHEURE_MODIFICATION", "IDZONE_VITICOLE", "DEGOBL")
SELECT wdparse_import.nombre(s."IDAPPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN")::BIGINT,
       wdparse_import.nombre(s."DEGMAXI")::NUMERIC(24, 6),
       wdparse_import.nombre(s."DEGMINI")::NUMERIC(24, 6),
       nullif(wdparse_import.nombre(s."IDAPPORT_TYPE"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDTYPEVIN"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDPRODUITS"), 0)::BIGINT,
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION"),
       nullif(wdparse_import.nombre(s."IDZONE_VITICOLE"), 0)::BIGINT,
       wdparse_import.booleen(s."DEGOBL")
FROM wdparse_import."APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN" s;
SELECT setval(pg_get_serial_sequence('"APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN"', 'IDAPPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN'), greatest(coalesce(max("IDAPPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN"), 0), 1), coalesce(max("IDAPPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN"), 0) > 0) FROM "APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN";

\echo VIREMENTS
INSERT INTO "VIREMENTS" ("IDVIREMENTS", "DATE_VIREMENT", "IDBANQUES", "DATEHEURE_MODIFICATION", "IDMODE_REGLEMENT", "DATE_DU", "DATE_AU", "TYPE", "CAMPAGNE", "LIBELLE", "IDSITES_DISTILLERIES")
SELECT wdparse_import.nombre(s."IDVIREMENTS")::BIGINT,
       wdparse_import.date(s."DATE_VIREMENT"),
       nullif(wdparse_import.nombre(s."IDBANQUES"), 0)::BIGINT,
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION"),
       nullif(wdparse_import.nombre(s."IDMODE_REGLEMENT"), 0)::BIGINT,
       wdparse_import.date(s."DATE_DU"),
       wdparse_import.date(s."DATE_AU"),
       wdparse_import.nombre(s."TYPE")::SMALLINT,
       wdparse_import.nombre(s."CAMPAGNE")::INTEGER,
       s."LIBELLE",
       nullif(wdparse_import.nombre(s."IDSITES_DISTILLERIES"), 0)::BIGINT
FROM wdparse_import."VIREMENTS" s;
SELECT setval(pg_get_serial_sequence('"VIREMENTS"', 'IDVIREMENTS'), greatest(coalesce(max("IDVIREMENTS"), 0), 1), coalesce(max("IDVIREMENTS"), 0) > 0) FROM "VIREMENTS";

\echo ALCOOL_OBTENU
INSERT INTO "ALCOOL_OBTENU" ("IDALCOOL_OBTENU", "IDSITES_DISTILLERIES", "TypeMLV", "HLAlcoolObtenu", "CAMPAGNE", "DATEHEURE_MODIFICATION", "DegreObtenu", "DoitEtreAffecte", "DegréObtenuNonarrondi")
SELECT wdparse_import.nombre(s."IDALCOOL_OBTENU")::BIGINT,
       nullif(wdparse_import.nombre(s."IDSITES_DISTILLERIES"), 0)::BIGINT,
       s."TypeMLV",
       wdparse_import.nombre(s."HLAlcoolObtenu")::NUMERIC(24, 6),
       wdparse_import.nombre(s."CAMPAGNE")::INTEGER,
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION"),
       wdparse_import.nombre(s."DegreObtenu")::NUMERIC(24, 6),
       wdparse_import.booleen(s."DoitEtreAffecte"),
       wdparse_import.nombre(s."DegréObtenuNonarrondi")::NUMERIC(24, 6)
FROM wdparse_import."ALCOOL_OBTENU" s;
SELECT setval(pg_get_serial_sequence('"ALCOOL_OBTENU"', 'IDALCOOL_OBTENU'), greatest(coalesce(max("IDALCOOL_OBTENU"), 0), 1), coalesce(max("IDALCOOL_OBTENU"), 0) > 0) FROM "ALCOOL_OBTENU";

\echo CUVES
INSERT INTO "CUVES" ("IDCUVES", "CODE", "LIBELLE", "IDSITES_DISTILLERIES", "EST_INACTIF", "DATEHEURE_MODIFICATION")
SELECT wdparse_import.nombre(s."IDCUVES")::BIGINT,
       s."CODE",
       s."LIBELLE",
       nullif(wdparse_import.nombre(s."IDSITES_DISTILLERIES"), 0)::BIGINT,
       wdparse_import.booleen(s."EST_INACTIF"),
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION")
FROM wdparse_import."CUVES" s;
SELECT setval(pg_get_serial_sequence('"CUVES"', 'IDCUVES'), greatest(coalesce(max("IDCUVES"), 0), 1), coalesce(max("IDCUVES"), 0) > 0) FROM "CUVES";

\echo ETAT_FRAGRIMER_ENTETE
INSERT INTO "ETAT_FRAGRIMER_ENTETE" ("IDETAT_FRAGRIMER_ENTETE", "TypeEtat", "LIBELLE", "DateEtat", "DebutPeriode", "FinPeriode", "OBSERVATIONS", "Commentaire", "TypeMLV", "ALCPAAffecter", "VOLUMEAAffecter", "PDSAAffecter", "CoefObtentionAlcool", "AlcoolAObtenir", "AideDistillation", "Experimentation", "Collecte", "SoldeAnnexe", "Redistillation", "AideCarbuIndustrie", "DateExport", "Campagne", "IDAPPORT_TYPE", "IDSITES_DISTILLERIES_Apport", "IDSITES_DISTILLERIES_Annexe", "IDTYPE_ALCOOL", "TypeDeVin", "DATEHEURE_MODIFICATION", "ModeCalcul", "AlcoolLivre", "DateLivraison")
SELECT wdparse_import.nombre(s."IDETAT_FRAGRIMER_ENTETE")::BIGINT,
       s."TypeEtat",
       s."LIBELLE",
       wdparse_import.date(s."DateEtat"),
       wdparse_import.date(s."DebutPeriode"),
       wdparse_import.date(s."FinPeriode"),
       s."OBSERVATIONS",
       s."Commentaire",
       s."TypeMLV",
       wdparse_import.nombre(s."ALCPAAffecter")::NUMERIC(24, 6),
       wdparse_import.nombre(s."VOLUMEAAffecter")::NUMERIC(24, 6),
       wdparse_import.nombre(s."PDSAAffecter")::INTEGER,
       wdparse_import.nombre(s."CoefObtentionAlcool")::NUMERIC(24, 6),
       wdparse_import.nombre(s."AlcoolAObtenir")::NUMERIC(24, 6),
       wdparse_import.booleen(s."AideDistillation"),
       wdparse_import.booleen(s."Experimentation"),
       wdparse_import.booleen(s."Collecte"),
       wdparse_import.booleen(s."SoldeAnnexe"),
       wdparse_import.booleen(s."Redistillation"),
       wdparse_import.booleen(s."AideCarbuIndustrie"),
       wdparse_import.date(s."DateExport"),
       wdparse_import.nombre(s."Campagne")::INTEGER,
       nullif(wdparse_import.nombre(s."IDAPPORT_TYPE"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDSITES_DISTILLERIES_Apport"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDSITES_DISTILLERIES_Annexe"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDTYPE_ALCOOL"), 0)::BIGINT,
       s."TypeDeVin",
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION"),
       wdparse_import.nombre(s."ModeCalcul")::INTEGER,
       wdparse_import.nombre(s."AlcoolLivre")::NUMERIC(24, 6),
       wdparse_import.date(s."DateLivraison")
FROM wdparse_import."ETAT_FRAGRIMER_ENTETE" s;
SELECT setval(pg_get_serial_sequence('"ETAT_FRAGRIMER_ENTETE"', 'IDETAT_FRAGRIMER_ENTETE'), greatest(coalesce(max("IDETAT_FRAGRIMER_ENTETE"), 0), 1), coalesce(max("IDETAT_FRAGRIMER_ENTETE"), 0) > 0) FROM "ETAT_FRAGRIMER_ENTETE";

\echo OPERATIONS_ENTETES
INSERT INTO "OPERATIONS_ENTETES" ("IDOPERATIONS_ENTETES", "NUM_OPERATION", "AAAAMM", "CAMPAGNE", "DATE_MVT", "LIBELLE_OPERATION", "IDTYPE_OPERATION", "CODE_TYPE_MOUVEMENT", "IDSITES_DISTILLERIES", "LIBELLE_SITE", "NUM_ACCISE_ENTREPOT", "IDSOUS_ENTREPOSITAIRES", "LIBELLE_SOUS_ENTREPOSITAIRE", "NUM_ACCISE_SOUS_ENTREPOSITAIRE", "IDCOMPTEURS_ALCOOL", "NUM_COMPTEUR", "INDEX_VOLUME_AVANT", "INDEX_VOLUME_APRES", "INDEX_ALCOOL_AVANT", "INDEX_ALCOOL_APRES", "NUM_TIMBRE", "NUM_DOC_ACCOMPAGNEMENT", "NUM_LAISSEZ_PASSER", "IDFOURNISSEURS", "RAISON_SOCIALE_FOURNISSEUR", "IDSITES_DISTILLERIES_EXTERNE", "LIBELLE_SITE_EXTERNE", "NUM_ACCISE_SITE_EXTERNE", "IDSOUS_ENTREPOSITAIRES_EXTERNE", "LIBELLE_SOUS_ENTREPOSITAIRE_EXTERNE", "NUM_ACCISE_SOUS_ENTREPOSITAIRE_EXTERNE", "IDTYPE_SORTIE", "CODE_TYPE_SORTIE", "IDTYPE_REGIE", "CODE_TYPE_REGIE", "IDCLIENTS", "RAISON_SOCIALE_CLIENT", "DATEHEURE_MODIFICATION", "IDTRANSPORTEURS", "RAISON_SOCIALE_TRANSPORTEUR", "IMMATRICULATION", "PARCOURS", "NUM_PLOMB", "DELAI_HEURES", "DELAI_JOURS", "HEURE_DEPART", "POINT_SORTIE_CEE", "TRANSPORT_COMMENTAIRE", "NUM_FACTURE", "DCANOOR", "DCADATE", "DATE_DEBUT", "IDDESTINATAIRE", "RAISON_SOCIALE_DESTINATAIRE")
SELECT wdparse_import.nombre(s."IDOPERATIONS_ENTETES")::BIGINT,
       s."NUM_OPERATION",
       s."AAAAMM",
       wdparse_import.nombre(s."CAMPAGNE")::INTEGER,
       wdparse_import.horodatage(s."DATE_MVT"),
       s."LIBELLE_OPERATION",
       wdparse_import.nombre(s."IDTYPE_OPERATION")::INTEGER,
       s."CODE_TYPE_MOUVEMENT",
       nullif(wdparse_import.nombre(s."IDSITES_DISTILLERIES"), 0)::BIGINT,
       s."LIBELLE_SITE",
       s."NUM_ACCISE_ENTREPOT",
       nullif(wdparse_import.nombre(s."IDSOUS_ENTREPOSITAIRES"), 0)::BIGINT,
       s."LIBELLE_SOUS_ENTREPOSITAIRE",
       s."NUM_ACCISE_SOUS_ENTREPOSITAIRE",
       nullif(wdparse_import.nombre(s."IDCOMPTEURS_ALCOOL"), 0)::BIGINT,
       s."NUM_COMPTEUR",
       wdparse_import.nombre(s."INDEX_VOLUME_AVANT")::NUMERIC(24, 6),
       wdparse_import.nombre(s."INDEX_VOLUME_APRES")::NUMERIC(24, 6),
       wdparse_import.nombre(s."INDEX_ALCOOL_AVANT")::NUMERIC(24, 6),
       wdparse_import.nombre(s."INDEX_ALCOOL_APRES")::NUMERIC(24, 6),
       s."NUM_TIMBRE",
       s."NUM_DOC_ACCOMPAGNEMENT",
       s."NUM_LAISSEZ_PASSER",
       nullif(wdparse_import.nombre(s."IDFOURNISSEURS"), 0)::BIGINT,
       s."RAISON_SOCIALE_FOURNISSEUR",
       nullif(wdparse_import.nombre(s."IDSITES_DISTILLERIES_EXTERNE"), 0)::BIGINT,
       s."LIBELLE_SITE_EXTERNE",
       s."NUM_ACCISE_SITE_EXTERNE",
       nullif(wdparse_import.nombre(s."IDSOUS_ENTREPOSITAIRES_EXTERNE"), 0)::BIGINT,
       s."LIBELLE_SOUS_ENTREPOSITAIRE_EXTERNE",
       s."NUM_ACCISE_SOUS_ENTREPOSITAIRE_EXTERNE",
       wdparse_import.nombre(s."IDTYPE_SORTIE")::INTEGER,
       s."CODE_TYPE_SORTIE",
       wdparse_import.nombre(s."IDTYPE_REGIE")::INTEGER,
       s."CODE_TYPE_REGIE",
       nullif(wdparse_import.nombre(s."IDCLIENTS"), 0)::BIGINT,
       s."RAISON_SOCIALE_CLIENT",
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION"),
       nullif(wdparse_import.nombre(s."IDTRANSPORTEURS"), 0)::BIGINT,
       s."RAISON_SOCIALE_TRANSPORTEUR",
       s."IMMATRICULATION",
       s."PARCOURS",
       s."NUM_PLOMB",
       wdparse_import.nombre(s."DELAI_HEURES")::SMALLINT,
       wdparse_import.nombre(s."DELAI_JOURS")::SMALLINT,
       wdparse_import.heure(s."HEURE_DEPART"),
       s."POINT_SORTIE_CEE",
       s."TRANSPORT_COMMENTAIRE",
       s."NUM_FACTURE",
       s."DCANOOR",
       wdparse_import.date(s."DCADATE"),
       wdparse_import.horodatage(s."DATE_DEBUT"),
       wdparse_import.nombre(s."IDDESTINATAIRE")::BIGINT,
       s."RAISON_SOCIALE_DESTINATAIRE"
FROM wdparse_import."OPERATIONS_ENTETES" s;
SELECT setval(pg_get_serial_sequence('"OPERATIONS_ENTETES"', 'IDOPERATIONS_ENTETES'), greatest(coalesce(max("IDOPERATIONS_ENTETES"), 0), 1), coalesce(max("IDOPERATIONS_ENTETES"), 0) > 0) FROM "OPERATIONS_ENTETES";

\echo STOCKS_PRODUITS
INSERT INTO "STOCKS_PRODUITS" ("IDSTOCKS_PRODUITS", "IDPRODUITS", "IDSITES_DISTILLERIES", "IDSOUS_ENTREPOSITAIRES", "QTE", "QTE_PIQUETTE", "DATEHEURE_MODIFICATION", "QTE_ALCOOL")
SELECT wdparse_import.nombre(s."IDSTOCKS_PRODUITS")::BIGINT,
       nullif(wdparse_import.nombre(s."IDPRODUITS"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDSITES_DISTILLERIES"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDSOUS_ENTREPOSITAIRES"), 0)::BIGINT,
       wdparse_import.nombre(s."QTE")::NUMERIC(24, 6),
       wdparse_import.nombre(s."QTE_PIQUETTE")::NUMERIC(24, 6),
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION"),
       wdparse_import.nombre(s."QTE_ALCOOL")::NUMERIC(24, 6)
FROM wdparse_import."STOCKS_PRODUITS" s;
SELECT setval(pg_get_serial_sequence('"STOCKS_PRODUITS"', 'IDSTOCKS_PRODUITS'), greatest(coalesce(max("IDSTOCKS_PRODUITS"), 0), 1), coalesce(max("IDSTOCKS_PRODUITS"), 0) > 0) FROM "STOCKS_PRODUITS";

\echo PARTS_HISTORIQUE_MVT
INSERT INTO "PARTS_HISTORIQUE_MVT" ("IDPARTS_HISTORIQUE", "CAMPAGNE", "NUM_ORDRE", "NUM_FOLIO", "DATE_MVT", "IDPARTS_CODEMVT", "IDPARTS_TYPE", "IDAPPORTEURS", "DEBIT", "CREDIT", "LIBELLE", "OBSERVATION", "IDAPPORTEURS_CONTREPARTIE", "MOUVEMENT_VALIDE", "DATEHEURE_MODIFICATION")
SELECT wdparse_import.nombre(s."IDPARTS_HISTORIQUE")::BIGINT,
       wdparse_import.nombre(s."CAMPAGNE")::INTEGER,
       s."NUM_ORDRE",
       s."NUM_FOLIO",
       wdparse_import.date(s."DATE_MVT"),
       nullif(wdparse_import.nombre(s."IDPARTS_CODEMVT"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDPARTS_TYPE"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDAPPORTEURS"), 0)::BIGINT,
       wdparse_import.nombre(s."DEBIT")::INTEGER,
       wdparse_import.nombre(s."CREDIT")::INTEGER,
       s."LIBELLE",
       s."OBSERVATION",
       nullif(wdparse_import.nombre(s."IDAPPORTEURS_CONTREPARTIE"), 0)::BIGINT,
       wdparse_import.booleen(s."MOUVEMENT_VALIDE"),
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION")
FROM wdparse_import."PARTS_HISTORIQUE_MVT" s;
SELECT setval(pg_get_serial_sequence('"PARTS_HISTORIQUE_MVT"', 'IDPARTS_HISTORIQUE'), greatest(coalesce(max("IDPARTS_HISTORIQUE"), 0), 1), coalesce(max("IDPARTS_HISTORIQUE"), 0) > 0) FROM "PARTS_HISTORIQUE_MVT";

\echo DECLARATION_RECOLTE
INSERT INTO "DECLARATION_RECOLTE" ("IDDECLARATION_RECOLTE", "CAMPAGNE", "IDAPPORTEURS", "VOLUME", "DATEHEURE_MODIFICATION", "SURFACE", "ALCOOL_EN_FRANCHISE", "RENDEMENT_KG_HL", "VOLUME_LIES", "ALCOOL_APPORTE_AILLEURS", "DEGRE")
SELECT wdparse_import.nombre(s."IDDECLARATION_RECOLTE")::BIGINT,
       wdparse_import.nombre(s."CAMPAGNE")::INTEGER,
       nullif(wdparse_import.nombre(s."IDAPPORTEURS"), 0)::BIGINT,
       wdparse_import.nombre(s."VOLUME")::NUMERIC(24, 6),
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION"),
       wdparse_import.nombre(s."SURFACE")::NUMERIC(24, 6),
       wdparse_import.nombre(s."ALCOOL_EN_FRANCHISE")::NUMERIC(24, 6),
       wdparse_import.nombre(s."RENDEMENT_KG_HL")::NUMERIC(24, 6),
       wdparse_import.nombre(s."VOLUME_LIES")::NUMERIC(24, 6),
       wdparse_import.nombre(s."ALCOOL_APPORTE_AILLEURS")::NUMERIC(24, 6),
       wdparse_import.nombre(s."DEGRE")::NUMERIC(24, 6)
FROM wdparse_import."DECLARATION_RECOLTE" s;
SELECT setval(pg_get_serial_sequence('"DECLARATION_RECOLTE"', 'IDDECLARATION_RECOLTE'), greatest(coalesce(max("IDDECLARATION_RECOLTE"), 0), 1), coalesce(max("IDDECLARATION_RECOLTE"), 0) > 0) FROM "DECLARATION_RECOLTE";

\echo APPORTEURS_CONTACTS
INSERT INTO "APPORTEURS_CONTACTS" ("IDAPPORTEURS_CONTACTS", "IDCONTACTS", "IDAPPORTEURS", "DATEHEURE_MODIFICATION")
SELECT wdparse_import.nombre(s."IDAPPORTEURS_CONTACTS")::BIGINT,
       nullif(wdparse_import.nombre(s."IDCONTACTS"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDAPPORTEURS"), 0)::BIGINT,
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION")
FROM wdparse_import."APPORTEURS_CONTACTS" s;
SELECT setval(pg_get_serial_sequence('"APPORTEURS_CONTACTS"', 'IDAPPORTEURS_CONTACTS'), greatest(coalesce(max("IDAPPORTEURS_CONTACTS"), 0), 1), coalesce(max("IDAPPORTEURS_CONTACTS"), 0) > 0) FROM "APPORTEURS_CONTACTS";

\echo CCCAVET4
INSERT INTO "CCCAVET4" ("IDCCCAVET4", "T4RIBBANQ", "T4RIBGUI", "T4RIBCPTE", "T4RIBCLE", "T4RIBTITU", "T4RIBNOMBANQ", "T4RIBADRBANQ", "T4RIBNO", "T4BICCodeBANQ", "T4BICCodeIsoPays", "T4BICLocalisation", "T4BICBranchCode", "T4IBANCodePays", "T4IBANCle", "T4IBANBBAN", "T4RUM", "T4RUMDATE", "T4FRST", "IDAPPORTEURS", "DATEHEURE_MODIFICATION", "CodePostal", "Ville", "IDPAYS", "AdresseSpecifique")
SELECT wdparse_import.nombre(s."IDCCCAVET4")::BIGINT,
       coalesce(s."T4RIBBANQ", ''),
       coalesce(s."T4RIBGUI", ''),
       coalesce(s."T4RIBCPTE", ''),
       coalesce(s."T4RIBCLE", ''),
       coalesce(s."T4RIBTITU", ''),
       coalesce(s."T4RIBNOMBANQ", ''),
       coalesce(s."T4RIBADRBANQ", ''),
       coalesce(s."T4RIBNO", ''),
       coalesce(s."T4BICCodeBANQ", ''),
       coalesce(s."T4BICCodeIsoPays", ''),
       coalesce(s."T4BICLocalisation", ''),
       coalesce(s."T4BICBranchCode", ''),
       coalesce(s."T4IBANCodePays", ''),
       coalesce(s."T4IBANCle", ''),
       coalesce(s."T4IBANBBAN", ''),
       coalesce(s."T4RUM", ''),
       CASE WHEN wdparse_import.date_vide(s."T4RUMDATE") THEN DATE '1980-01-01' ELSE wdparse_import.date(s."T4RUMDATE") END,
       CASE WHEN wdparse_import.vide(s."T4FRST") THEN FALSE ELSE wdparse_import.booleen(s."T4FRST") END,
       nullif(wdparse_import.nombre(s."IDAPPORTEURS"), 0)::BIGINT,
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION"),
       coalesce(s."CodePostal", ''),
       coalesce(s."Ville", ''),
       nullif(wdparse_import.nombre(s."IDPAYS"), 0)::BIGINT,
       CASE WHEN wdparse_import.vide(s."AdresseSpecifique") THEN FALSE ELSE wdparse_import.booleen(s."AdresseSpecifique") END
FROM wdparse_import."CCCAVET4" s;
SELECT setval(pg_get_serial_sequence('"CCCAVET4"', 'IDCCCAVET4'), greatest(coalesce(max("IDCCCAVET4"), 0), 1), coalesce(max("IDCCCAVET4"), 0) > 0) FROM "CCCAVET4";

\echo EMAILING_DETAIL
INSERT INTO "EMAILING_DETAIL" ("IDEMAILING_DETAIL", "IDEMAILING_ENTETE", "IDAPPORTEURS", "ADRESSEEMAIL", "PIECEJOINTE", "ENVOIPARCOURRIER", "DATEHEURE_MODIFICATION", "ADRESSEEMAIL2", "ADRESSEEMAIL3", "STATUTENVOI")
SELECT wdparse_import.nombre(s."IDEMAILING_DETAIL")::BIGINT,
       nullif(wdparse_import.nombre(s."IDEMAILING_ENTETE"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDAPPORTEURS"), 0)::BIGINT,
       s."ADRESSEEMAIL",
       NULL,
       wdparse_import.booleen(s."ENVOIPARCOURRIER"),
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION"),
       s."ADRESSEEMAIL2",
       s."ADRESSEEMAIL3",
       s."STATUTENVOI"
FROM wdparse_import."EMAILING_DETAIL" s;
SELECT setval(pg_get_serial_sequence('"EMAILING_DETAIL"', 'IDEMAILING_DETAIL'), greatest(coalesce(max("IDEMAILING_DETAIL"), 0), 1), coalesce(max("IDEMAILING_DETAIL"), 0) > 0) FROM "EMAILING_DETAIL";
-- EMAILING_DETAIL.PIECEJOINTE : mémo binaire, absent des CSV, à reprendre à part.

\echo CONTRAT
INSERT INTO "CONTRAT" ("IDCONTRAT", "IDAPPORT_TYPE", "IDAPPORTEURS", "DATEHEURE_MODIFICATION", "NUMC", "DATEC", "IDTYPEVIN", "IDZONE_VITICOLE", "VOLS", "DEGS", "APS", "VOLE", "AVANCE", "OBSERVATION", "APURE", "APURECONF", "DATEECHP", "FLFACTURE", "FLAVANCE", "CAMPAGNE", "TypeMLV", "IDSITES_DISTILLERIES", "VOLSI", "DEGSI", "APSI", "TRANCHE")
SELECT wdparse_import.nombre(s."IDCONTRAT")::BIGINT,
       nullif(wdparse_import.nombre(s."IDAPPORT_TYPE"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDAPPORTEURS"), 0)::BIGINT,
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION"),
       CASE WHEN wdparse_import.vide(s."NUMC") THEN 0 ELSE wdparse_import.nombre(s."NUMC")::BIGINT END,
       wdparse_import.date(s."DATEC"),
       nullif(wdparse_import.nombre(s."IDTYPEVIN"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDZONE_VITICOLE"), 0)::BIGINT,
       CASE WHEN wdparse_import.vide(s."VOLS") THEN 0 ELSE wdparse_import.nombre(s."VOLS")::NUMERIC(24, 6) END,
       CASE WHEN wdparse_import.vide(s."DEGS") THEN 0 ELSE wdparse_import.nombre(s."DEGS")::NUMERIC(24, 6) END,
       CASE WHEN wdparse_import.vide(s."APS") THEN 0 ELSE wdparse_import.nombre(s."APS")::NUMERIC(24, 6) END,
       CASE WHEN wdparse_import.vide(s."VOLE") THEN 0 ELSE wdparse_import.nombre(s."VOLE")::NUMERIC(24, 6) END,
       CASE WHEN wdparse_import.vide(s."AVANCE") THEN FALSE ELSE wdparse_import.booleen(s."AVANCE") END,
       coalesce(s."OBSERVATION", ''),
       CASE WHEN wdparse_import.vide(s."APURE") THEN FALSE ELSE wdparse_import.booleen(s."APURE") END,
       CASE WHEN wdparse_import.vide(s."APURECONF") THEN FALSE ELSE wdparse_import.booleen(s."APURECONF") END,
       wdparse_import.date(s."DATEECHP"),
       coalesce(s."FLFACTURE", ''),
       coalesce(s."FLAVANCE", ''),
       CASE WHEN wdparse_import.vide(s."CAMPAGNE") THEN 0 ELSE wdparse_import.nombre(s."CAMPAGNE")::INTEGER END,
       coalesce(s."TypeMLV", ''),
       nullif(wdparse_import.nombre(s."IDSITES_DISTILLERIES"), 0)::BIGINT,
       CASE WHEN wdparse_import.vide(s."VOLSI") THEN 0 ELSE wdparse_import.nombre(s."VOLSI")::NUMERIC(24, 6) END,
       CASE WHEN wdparse_import.vide(s."DEGSI") THEN 0 ELSE wdparse_import.nombre(s."DEGSI")::NUMERIC(24, 6) END,
       CASE WHEN wdparse_import.vide(s."APSI") THEN 0 ELSE wdparse_import.nombre(s."APSI")::NUMERIC(24, 6) END,
       coalesce(s."TRANCHE", '')
FROM wdparse_import."CONTRAT" s;
SELECT setval(pg_get_serial_sequence('"CONTRAT"', 'IDCONTRAT'), greatest(coalesce(max("IDCONTRAT"), 0), 1), coalesce(max("IDCONTRAT"), 0) > 0) FROM "CONTRAT";

\echo SV8_VOLUME
INSERT INTO "SV8_VOLUME" ("IDSV8_VOLUME", "CAMPAGNE", "IDSV8_PRODUIT", "IDAPPORTEURS", "IDZONE_VITICOLE", "HLPRO", "TAUX", "ALCLIV", "DATEHEURE_MODIFICATION", "HLTOTAUX")
SELECT wdparse_import.nombre(s."IDSV8_VOLUME")::BIGINT,
       CASE WHEN wdparse_import.vide(s."CAMPAGNE") THEN 0 ELSE wdparse_import.nombre(s."CAMPAGNE")::INTEGER END,
       nullif(wdparse_import.nombre(s."IDSV8_PRODUIT"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDAPPORTEURS"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDZONE_VITICOLE"), 0)::BIGINT,
       CASE WHEN wdparse_import.vide(s."HLPRO") THEN 0 ELSE wdparse_import.nombre(s."HLPRO")::NUMERIC(24, 6) END,
       CASE WHEN wdparse_import.vide(s."TAUX") THEN 0 ELSE wdparse_import.nombre(s."TAUX")::NUMERIC(24, 6) END,
       CASE WHEN wdparse_import.vide(s."ALCLIV") THEN 0 ELSE wdparse_import.nombre(s."ALCLIV")::NUMERIC(24, 6) END,
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION"),
       CASE WHEN wdparse_import.vide(s."HLTOTAUX") THEN 0 ELSE wdparse_import.nombre(s."HLTOTAUX")::NUMERIC(24, 6) END
FROM wdparse_import."SV8_VOLUME" s;
SELECT setval(pg_get_serial_sequence('"SV8_VOLUME"', 'IDSV8_VOLUME'), greatest(coalesce(max("IDSV8_VOLUME"), 0), 1), coalesce(max("IDSV8_VOLUME"), 0) > 0) FROM "SV8_VOLUME";

\echo ETAT_FRAGRIMER_PRODUITS
INSERT INTO "ETAT_FRAGRIMER_PRODUITS" ("IDETAT_FRAGRIMER_PRODUITS", "IDETAT_FRAGRIMER_ENTETE", "IDPRODUITS", "DATEHEURE_MODIFICATION")
SELECT wdparse_import.nombre(s."IDETAT_FRAGRIMER_PRODUITS")::BIGINT,
       nullif(wdparse_import.nombre(s."IDETAT_FRAGRIMER_ENTETE"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDPRODUITS"), 0)::BIGINT,
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION")
FROM wdparse_import."ETAT_FRAGRIMER_PRODUITS" s;
SELECT setval(pg_get_serial_sequence('"ETAT_FRAGRIMER_PRODUITS"', 'IDETAT_FRAGRIMER_PRODUITS'), greatest(coalesce(max("IDETAT_FRAGRIMER_PRODUITS"), 0), 1), coalesce(max("IDETAT_FRAGRIMER_PRODUITS"), 0) > 0) FROM "ETAT_FRAGRIMER_PRODUITS";

\echo ETAT_FRAGRIMER_APPORTEURS
INSERT INTO "ETAT_FRAGRIMER_APPORTEURS" ("IDETAT_FRAGRIMER_APPORTEURS", "IDETAT_FRAGRIMER_ENTETE", "IDAPPORTEURS", "DATEHEURE_MODIFICATION")
SELECT wdparse_import.nombre(s."IDETAT_FRAGRIMER_APPORTEURS")::BIGINT,
       nullif(wdparse_import.nombre(s."IDETAT_FRAGRIMER_ENTETE"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDAPPORTEURS"), 0)::BIGINT,
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION")
FROM wdparse_import."ETAT_FRAGRIMER_APPORTEURS" s;
SELECT setval(pg_get_serial_sequence('"ETAT_FRAGRIMER_APPORTEURS"', 'IDETAT_FRAGRIMER_APPORTEURS'), greatest(coalesce(max("IDETAT_FRAGRIMER_APPORTEURS"), 0), 1), coalesce(max("IDETAT_FRAGRIMER_APPORTEURS"), 0) > 0) FROM "ETAT_FRAGRIMER_APPORTEURS";

\echo OPERATIONS_ENTETES_SUPPRIMEES
INSERT INTO "OPERATIONS_ENTETES_SUPPRIMEES" ("IDOPERATIONS_ENTETES", "NUM_OPERATION", "AAAAMM", "CAMPAGNE", "DATE_MVT", "LIBELLE_OPERATION", "IDTYPE_OPERATION", "CODE_TYPE_MOUVEMENT", "IDSITES_DISTILLERIES", "LIBELLE_SITE", "NUM_ACCISE_ENTREPOT", "IDSOUS_ENTREPOSITAIRES", "LIBELLE_SOUS_ENTREPOSITAIRE", "NUM_ACCISE_SOUS_ENTREPOSITAIRE", "IDCOMPTEURS_ALCOOL", "NUM_COMPTEUR", "INDEX_VOLUME_AVANT", "INDEX_VOLUME_APRES", "INDEX_ALCOOL_AVANT", "INDEX_ALCOOL_APRES", "NUM_TIMBRE", "NUM_DOC_ACCOMPAGNEMENT", "NUM_LAISSEZ_PASSER", "IDFOURNISSEURS", "RAISON_SOCIALE_FOURNISSEUR", "IDSITES_DISTILLERIES_EXTERNE", "LIBELLE_SITE_EXTERNE", "NUM_ACCISE_SITE_EXTERNE", "IDSOUS_ENTREPOSITAIRES_EXTERNE", "LIBELLE_SOUS_ENTREPOSITAIRE_EXTERNE", "NUM_ACCISE_SOUS_ENTREPOSITAIRE_EXTERNE", "IDTYPE_SORTIE", "CODE_TYPE_SORTIE", "IDTYPE_REGIE", "CODE_TYPE_REGIE", "IDCLIENTS", "RAISON_SOCIALE_CLIENT", "DATEHEURE_MODIFICATION", "IDTRANSPORTEURS", "RAISON_SOCIALE_TRANSPORTEUR", "IMMATRICULATION", "PARCOURS", "NUM_PLOMB", "DELAI_HEURES", "DELAI_JOURS", "HEURE_DEPART", "POINT_SORTIE_CEE", "TRANSPORT_COMMENTAIRE", "NUM_FACTURE", "DCANOOR", "DCADATE", "DATE_DEBUT", "IDDESTINATAIRE", "RAISON_SOCIALE_DESTINATAIRE")
SELECT wdparse_import.nombre(s."IDOPERATIONS_ENTETES")::BIGINT,
       s."NUM_OPERATION",
       s."AAAAMM",
       wdparse_import.nombre(s."CAMPAGNE")::INTEGER,
       wdparse_import.horodatage(s."DATE_MVT"),
       s."LIBELLE_OPERATION",
       wdparse_import.nombre(s."IDTYPE_OPERATION")::INTEGER,
       s."CODE_TYPE_MOUVEMENT",
       nullif(wdparse_import.nombre(s."IDSITES_DISTILLERIES"), 0)::BIGINT,
       s."LIBELLE_SITE",
       s."NUM_ACCISE_ENTREPOT",
       nullif(wdparse_import.nombre(s."IDSOUS_ENTREPOSITAIRES"), 0)::BIGINT,
       s."LIBELLE_SOUS_ENTREPOSITAIRE",
       s."NUM_ACCISE_SOUS_ENTREPOSITAIRE",
       nullif(wdparse_import.nombre(s."IDCOMPTEURS_ALCOOL"), 0)::BIGINT,
       s."NUM_COMPTEUR",
       wdparse_import.nombre(s."INDEX_VOLUME_AVANT")::NUMERIC(24, 6),
       wdparse_import.nombre(s."INDEX_VOLUME_APRES")::NUMERIC(24, 6),
       wdparse_import.nombre(s."INDEX_ALCOOL_AVANT")::NUMERIC(24, 6),
       wdparse_import.nombre(s."INDEX_ALCOOL_APRES")::NUMERIC(24, 6),
       s."NUM_TIMBRE",
       s."NUM_DOC_ACCOMPAGNEMENT",
       s."NUM_LAISSEZ_PASSER",
       nullif(wdparse_import.nombre(s."IDFOURNISSEURS"), 0)::BIGINT,
       s."RAISON_SOCIALE_FOURNISSEUR",
       nullif(wdparse_import.nombre(s."IDSITES_DISTILLERIES_EXTERNE"), 0)::BIGINT,
       s."LIBELLE_SITE_EXTERNE",
       s."NUM_ACCISE_SITE_EXTERNE",
       nullif(wdparse_import.nombre(s."IDSOUS_ENTREPOSITAIRES_EXTERNE"), 0)::BIGINT,
       s."LIBELLE_SOUS_ENTREPOSITAIRE_EXTERNE",
       s."NUM_ACCISE_SOUS_ENTREPOSITAIRE_EXTERNE",
       wdparse_import.nombre(s."IDTYPE_SORTIE")::INTEGER,
       s."CODE_TYPE_SORTIE",
       wdparse_import.nombre(s."IDTYPE_REGIE")::INTEGER,
       s."CODE_TYPE_REGIE",
       nullif(wdparse_import.nombre(s."IDCLIENTS"), 0)::BIGINT,
       s."RAISON_SOCIALE_CLIENT",
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION"),
       nullif(wdparse_import.nombre(s."IDTRANSPORTEURS"), 0)::BIGINT,
       s."RAISON_SOCIALE_TRANSPORTEUR",
       s."IMMATRICULATION",
       s."PARCOURS",
       s."NUM_PLOMB",
       wdparse_import.nombre(s."DELAI_HEURES")::SMALLINT,
       wdparse_import.nombre(s."DELAI_JOURS")::SMALLINT,
       wdparse_import.heure(s."HEURE_DEPART"),
       s."POINT_SORTIE_CEE",
       s."TRANSPORT_COMMENTAIRE",
       s."NUM_FACTURE",
       s."DCANOOR",
       wdparse_import.date(s."DCADATE"),
       wdparse_import.horodatage(s."DATE_DEBUT"),
       wdparse_import.nombre(s."IDDESTINATAIRE")::BIGINT,
       s."RAISON_SOCIALE_DESTINATAIRE"
FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s;
SELECT setval(pg_get_serial_sequence('"OPERATIONS_ENTETES_SUPPRIMEES"', 'IDOPERATIONS_ENTETES'), greatest(coalesce(max("IDOPERATIONS_ENTETES"), 0), 1), coalesce(max("IDOPERATIONS_ENTETES"), 0) > 0) FROM "OPERATIONS_ENTETES_SUPPRIMEES";

\echo DRM_COMPTEURS_ALCOOL_MENSUEL
INSERT INTO "DRM_COMPTEURS_ALCOOL_MENSUEL" ("IDSITES_DISTILLERIES", "IDCOMPTEURS_ALCOOL", "NUM_COMPTEUR", "AAAAMM", "INDEX_VOLUME", "INDEX_ALCOOL")
SELECT nullif(wdparse_import.nombre(s."IDSITES_DISTILLERIES"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDCOMPTEURS_ALCOOL"), 0)::BIGINT,
       s."NUM_COMPTEUR",
       s."AAAAMM",
       wdparse_import.nombre(s."INDEX_VOLUME")::NUMERIC(24, 6),
       wdparse_import.nombre(s."INDEX_ALCOOL")::NUMERIC(24, 6)
FROM wdparse_import."DRM_COMPTEURS_ALCOOL_MENSUEL" s;

\echo BON_LIVRAISON
INSERT INTO "BON_LIVRAISON" ("IDBON_LIVRAISON", "CAMPAGNE", "IDAPPORTEURS", "IDTRANSPORTEURS", "IDPRODUITS", "IDSITES_DISTILLERIES", "QUANTITE", "CODEPOSTAL", "VILLE", "NUM_ENVELOPPE", "DATEHEURE_MODIFICATION", "DATE_ENVELOPPE")
SELECT wdparse_import.nombre(s."IDBON_LIVRAISON")::BIGINT,
       wdparse_import.nombre(s."CAMPAGNE")::INTEGER,
       nullif(wdparse_import.nombre(s."IDAPPORTEURS"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDTRANSPORTEURS"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDPRODUITS"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDSITES_DISTILLERIES"), 0)::BIGINT,
       wdparse_import.nombre(s."QUANTITE")::NUMERIC(24, 6),
       s."CODEPOSTAL",
       s."VILLE",
       wdparse_import.nombre(s."NUM_ENVELOPPE")::INTEGER,
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION"),
       wdparse_import.date(s."DATE_ENVELOPPE")
FROM wdparse_import."BON_LIVRAISON" s;
SELECT setval(pg_get_serial_sequence('"BON_LIVRAISON"', 'IDBON_LIVRAISON'), greatest(coalesce(max("IDBON_LIVRAISON"), 0), 1), coalesce(max("IDBON_LIVRAISON"), 0) > 0) FROM "BON_LIVRAISON";

\echo EMAILING_DETAIL_CONTACTS
INSERT INTO "EMAILING_DETAIL_CONTACTS" ("IDEMAILING_DETAIL_CONTACTS", "IDCONTACTS", "IDEMAILING_DETAIL", "ADRESSEEMAIL", "DATEHEURE_MODIFICATION")
SELECT wdparse_import.nombre(s."IDEMAILING_DETAIL_CONTACTS")::BIGINT,
       nullif(wdparse_import.nombre(s."IDCONTACTS"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDEMAILING_DETAIL"), 0)::BIGINT,
       coalesce(s."ADRESSEEMAIL", ''),
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION")
FROM wdparse_import."EMAILING_DETAIL_CONTACTS" s;
SELECT setval(pg_get_serial_sequence('"EMAILING_DETAIL_CONTACTS"', 'IDEMAILING_DETAIL_CONTACTS'), greatest(coalesce(max("IDEMAILING_DETAIL_CONTACTS"), 0), 1), coalesce(max("IDEMAILING_DETAIL_CONTACTS"), 0) > 0) FROM "EMAILING_DETAIL_CONTACTS";

\echo OPERATIONS_LIGNES
INSERT INTO "OPERATIONS_LIGNES" ("IDOPERATIONS_LIGNES", "IDOPERATIONS_ENTETES", "IDPRODUITS", "LIBELLE_PRODUIT", "IDPRODUITS_DOUANES", "LIBELLE_PRODUIT_DOUANE", "ID_CATEGORIE_PRODUIT", "CODE_CATEGORIE_PRODUIT", "IDTYPES_DROITS", "LIBELLE_TYPE_DROIT", "DROIT_CIRCULATION", "DROIT_SECU", "IDFAMILLES_PRODUITS_DOUANES", "LIBELLE_FAMILLE_PRODUIT_DOUANE", "IDUNITES_STOCKAGES_1", "LIBELLE_UNITE_1", "IDUNITES_STOCKAGES_2", "LIBELLE_UNITE_2", "IDFAMILLES_PRODUITS", "LIBELLE_FAMILLE", "DEGRE", "CAPACITE_BOUTEILLE", "PRODUIT_ENTREE", "QTE_ENTREE", "QTE_PIQUETTE_ENTREE", "QTE_SORTIE", "QTE_PIQUETTE_SORTIE", "QTE_CONSTATEE", "QTE_PIQUETTE_CONSTATEE", "IDCUVES", "LIBELLE_CUVE", "QTE_ALCOOL_ENTREE", "QTE_ALCOOL_SORTIE", "QTE_ALCOOL_CONSTATEE", "VOLUME_ALCOOL", "VOLUME")
SELECT wdparse_import.nombre(s."IDOPERATIONS_LIGNES")::BIGINT,
       nullif(wdparse_import.nombre(s."IDOPERATIONS_ENTETES"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDPRODUITS"), 0)::BIGINT,
       s."LIBELLE_PRODUIT",
       nullif(wdparse_import.nombre(s."IDPRODUITS_DOUANES"), 0)::BIGINT,
       s."LIBELLE_PRODUIT_DOUANE",
       wdparse_import.nombre(s."ID_CATEGORIE_PRODUIT")::INTEGER,
       s."CODE_CATEGORIE_PRODUIT",
       nullif(wdparse_import.nombre(s."IDTYPES_DROITS"), 0)::BIGINT,
       s."LIBELLE_TYPE_DROIT",
       wdparse_import.nombre(s."DROIT_CIRCULATION")::NUMERIC(24, 6),
       wdparse_import.nombre(s."DROIT_SECU")::NUMERIC(24, 6),
       nullif(wdparse_import.nombre(s."IDFAMILLES_PRODUITS_DOUANES"), 0)::BIGINT,
       s."LIBELLE_FAMILLE_PRODUIT_DOUANE",
       nullif(wdparse_import.nombre(s."IDUNITES_STOCKAGES_1"), 0)::BIGINT,
       s."LIBELLE_UNITE_1",
       nullif(wdparse_import.nombre(s."IDUNITES_STOCKAGES_2"), 0)::BIGINT,
       s."LIBELLE_UNITE_2",
       nullif(wdparse_import.nombre(s."IDFAMILLES_PRODUITS"), 0)::BIGINT,
       s."LIBELLE_FAMILLE",
       wdparse_import.nombre(s."DEGRE")::NUMERIC(24, 6),
       wdparse_import.nombre(s."CAPACITE_BOUTEILLE")::NUMERIC(24, 6),
       wdparse_import.booleen(s."PRODUIT_ENTREE"),
       wdparse_import.nombre(s."QTE_ENTREE")::NUMERIC(24, 6),
       wdparse_import.nombre(s."QTE_PIQUETTE_ENTREE")::NUMERIC(24, 6),
       wdparse_import.nombre(s."QTE_SORTIE")::NUMERIC(24, 6),
       wdparse_import.nombre(s."QTE_PIQUETTE_SORTIE")::NUMERIC(24, 6),
       wdparse_import.nombre(s."QTE_CONSTATEE")::NUMERIC(24, 6),
       wdparse_import.nombre(s."QTE_PIQUETTE_CONSTATEE")::NUMERIC(24, 6),
       nullif(wdparse_import.nombre(s."IDCUVES"), 0)::BIGINT,
       s."LIBELLE_CUVE",
       wdparse_import.nombre(s."QTE_ALCOOL_ENTREE")::NUMERIC(24, 6),
       wdparse_import.nombre(s."QTE_ALCOOL_SORTIE")::NUMERIC(24, 6),
       wdparse_import.nombre(s."QTE_ALCOOL_CONSTATEE")::NUMERIC(24, 6),
       wdparse_import.nombre(s."VOLUME_ALCOOL")::NUMERIC(24, 6),
       wdparse_import.nombre(s."VOLUME")::NUMERIC(24, 6)
FROM wdparse_import."OPERATIONS_LIGNES" s;
SELECT setval(pg_get_serial_sequence('"OPERATIONS_LIGNES"', 'IDOPERATIONS_LIGNES'), greatest(coalesce(max("IDOPERATIONS_LIGNES"), 0), 1), coalesce(max("IDOPERATIONS_LIGNES"), 0) > 0) FROM "OPERATIONS_LIGNES";

\echo APPORT_TRANSFERT
INSERT INTO "APPORT_TRANSFERT" ("IDAPPORT_TRANSFERT", "CAMPAGNE", "IDAPPORT_TYPE", "IDSITES_DISTILLERIES_ORIGINE", "IDSITES_DISTILLERIES_DESTINATION", "DATE_MVT", "LIBELLE", "IDPRODUITS", "IDTRANSPORTEURS", "NUM_TIMBRE", "NUM_DOC_ACCOMPAGNEMENT", "POIDSNET", "VOLUME", "DEGRE", "OBSERVATION", "ALCP", "DATEHEURE_MODIFICATION", "IDVITI_RECETTES_DOUANES", "NUM_TICKET", "DATE_ARRIVEE", "FLAGFACTURETRANSPORTEUR", "NUMFACTURETRANSPORTEUR", "DATEFACTURETRANSPORTEUR", "IDOPERATIONS_ENTETES_SORTIE", "IDOPERATIONS_ENTETES_ENTREE")
SELECT wdparse_import.nombre(s."IDAPPORT_TRANSFERT")::BIGINT,
       wdparse_import.nombre(s."CAMPAGNE")::INTEGER,
       nullif(wdparse_import.nombre(s."IDAPPORT_TYPE"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDSITES_DISTILLERIES_ORIGINE"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDSITES_DISTILLERIES_DESTINATION"), 0)::BIGINT,
       wdparse_import.horodatage(s."DATE_MVT"),
       s."LIBELLE",
       nullif(wdparse_import.nombre(s."IDPRODUITS"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDTRANSPORTEURS"), 0)::BIGINT,
       s."NUM_TIMBRE",
       s."NUM_DOC_ACCOMPAGNEMENT",
       wdparse_import.nombre(s."POIDSNET")::INTEGER,
       wdparse_import.nombre(s."VOLUME")::NUMERIC(24, 6),
       wdparse_import.nombre(s."DEGRE")::NUMERIC(24, 6),
       s."OBSERVATION",
       wdparse_import.nombre(s."ALCP")::NUMERIC(24, 6),
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION"),
       nullif(wdparse_import.nombre(s."IDVITI_RECETTES_DOUANES"), 0)::BIGINT,
       s."NUM_TICKET",
       wdparse_import.horodatage(s."DATE_ARRIVEE"),
       wdparse_import.booleen(s."FLAGFACTURETRANSPORTEUR"),
       s."NUMFACTURETRANSPORTEUR",
       wdparse_import.date(s."DATEFACTURETRANSPORTEUR"),
       nullif(wdparse_import.nombre(s."IDOPERATIONS_ENTETES_SORTIE"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDOPERATIONS_ENTETES_ENTREE"), 0)::BIGINT
FROM wdparse_import."APPORT_TRANSFERT" s;
SELECT setval(pg_get_serial_sequence('"APPORT_TRANSFERT"', 'IDAPPORT_TRANSFERT'), greatest(coalesce(max("IDAPPORT_TRANSFERT"), 0), 1), coalesce(max("IDAPPORT_TRANSFERT"), 0) > 0) FROM "APPORT_TRANSFERT";

\echo PREFACTURES_ENTETES
INSERT INTO "PREFACTURES_ENTETES" ("IDPREFACTURES_ENTETES", "CAMPAGNE", "NUM_PREFACTURE", "DATE_PREFACTURE", "TYPE", "IDAPPORTEURS", "CODE_APPORTEUR", "RAISON_SOCIALE", "NOM", "PRENOM", "ADRESSE1", "ADRESSE2", "CODEPOSTAL", "VILLE", "TEXTE_ENTETE", "TEXTE_PIED", "DATEHEURE_MODIFICATION", "IDCONTRAT", "MONTANT_HT", "MONTANT_TVA", "MONTANT_TTC", "IDMODE_REGLEMENT", "DATE_REGLEMENT", "ASSUJETTITVA", "DESTINATION_GROUPEMENT", "TITRE", "IDSITES_DISTILLERIES")
SELECT wdparse_import.nombre(s."IDPREFACTURES_ENTETES")::BIGINT,
       wdparse_import.nombre(s."CAMPAGNE")::INTEGER,
       s."NUM_PREFACTURE",
       wdparse_import.date(s."DATE_PREFACTURE"),
       wdparse_import.nombre(s."TYPE")::SMALLINT,
       nullif(wdparse_import.nombre(s."IDAPPORTEURS"), 0)::BIGINT,
       s."CODE_APPORTEUR",
       s."RAISON_SOCIALE",
       s."NOM",
       s."PRENOM",
       s."ADRESSE1",
       s."ADRESSE2",
       s."CODEPOSTAL",
       s."VILLE",
       s."TEXTE_ENTETE",
       s."TEXTE_PIED",
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION"),
       nullif(wdparse_import.nombre(s."IDCONTRAT"), 0)::BIGINT,
       wdparse_import.nombre(s."MONTANT_HT")::NUMERIC(24, 6),
       wdparse_import.nombre(s."MONTANT_TVA")::NUMERIC(24, 6),
       wdparse_import.nombre(s."MONTANT_TTC")::NUMERIC(24, 6),
       nullif(wdparse_import.nombre(s."IDMODE_REGLEMENT"), 0)::BIGINT,
       wdparse_import.date(s."DATE_REGLEMENT"),
       wdparse_import.booleen(s."ASSUJETTITVA"),
       wdparse_import.booleen(s."DESTINATION_GROUPEMENT"),
       s."TITRE",
       nullif(wdparse_import.nombre(s."IDSITES_DISTILLERIES"), 0)::BIGINT
FROM wdparse_import."PREFACTURES_ENTETES" s;
SELECT setval(pg_get_serial_sequence('"PREFACTURES_ENTETES"', 'IDPREFACTURES_ENTETES'), greatest(coalesce(max("IDPREFACTURES_ENTETES"), 0), 1), coalesce(max("IDPREFACTURES_ENTETES"), 0) > 0) FROM "PREFACTURES_ENTETES";

\echo OPERATIONS_LIGNES_SUPPRIMEES
INSERT INTO "OPERATIONS_LIGNES_SUPPRIMEES" ("IDOPERATIONS_LIGNES", "IDOPERATIONS_ENTETES", "IDPRODUITS", "LIBELLE_PRODUIT", "IDPRODUITS_DOUANES", "LIBELLE_PRODUIT_DOUANE", "ID_CATEGORIE_PRODUIT", "CODE_CATEGORIE_PRODUIT", "IDTYPES_DROITS", "LIBELLE_TYPE_DROIT", "DROIT_CIRCULATION", "DROIT_SECU", "IDFAMILLES_PRODUITS_DOUANES", "LIBELLE_FAMILLE_PRODUIT_DOUANE", "IDUNITES_STOCKAGES_1", "LIBELLE_UNITE_1", "IDUNITES_STOCKAGES_2", "LIBELLE_UNITE_2", "IDFAMILLES_PRODUITS", "LIBELLE_FAMILLE", "DEGRE", "CAPACITE_BOUTEILLE", "PRODUIT_ENTREE", "QTE_ENTREE", "QTE_PIQUETTE_ENTREE", "QTE_SORTIE", "QTE_PIQUETTE_SORTIE", "QTE_CONSTATEE", "QTE_PIQUETTE_CONSTATEE", "IDCUVES", "LIBELLE_CUVE", "QTE_ALCOOL_ENTREE", "QTE_ALCOOL_SORTIE", "QTE_ALCOOL_CONSTATEE", "VOLUME_ALCOOL", "VOLUME")
SELECT wdparse_import.nombre(s."IDOPERATIONS_LIGNES")::BIGINT,
       nullif(wdparse_import.nombre(s."IDOPERATIONS_ENTETES"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDPRODUITS"), 0)::BIGINT,
       s."LIBELLE_PRODUIT",
       nullif(wdparse_import.nombre(s."IDPRODUITS_DOUANES"), 0)::BIGINT,
       s."LIBELLE_PRODUIT_DOUANE",
       wdparse_import.nombre(s."ID_CATEGORIE_PRODUIT")::INTEGER,
       s."CODE_CATEGORIE_PRODUIT",
       nullif(wdparse_import.nombre(s."IDTYPES_DROITS"), 0)::BIGINT,
       s."LIBELLE_TYPE_DROIT",
       wdparse_import.nombre(s."DROIT_CIRCULATION")::NUMERIC(24, 6),
       wdparse_import.nombre(s."DROIT_SECU")::NUMERIC(24, 6),
       nullif(wdparse_import.nombre(s."IDFAMILLES_PRODUITS_DOUANES"), 0)::BIGINT,
       s."LIBELLE_FAMILLE_PRODUIT_DOUANE",
       nullif(wdparse_import.nombre(s."IDUNITES_STOCKAGES_1"), 0)::BIGINT,
       s."LIBELLE_UNITE_1",
       nullif(wdparse_import.nombre(s."IDUNITES_STOCKAGES_2"), 0)::BIGINT,
       s."LIBELLE_UNITE_2",
       nullif(wdparse_import.nombre(s."IDFAMILLES_PRODUITS"), 0)::BIGINT,
       s."LIBELLE_FAMILLE",
       wdparse_import.nombre(s."DEGRE")::NUMERIC(24, 6),
       wdparse_import.nombre(s."CAPACITE_BOUTEILLE")::NUMERIC(24, 6),
       wdparse_import.booleen(s."PRODUIT_ENTREE"),
       wdparse_import.nombre(s."QTE_ENTREE")::NUMERIC(24, 6),
       wdparse_import.nombre(s."QTE_PIQUETTE_ENTREE")::NUMERIC(24, 6),
       wdparse_import.nombre(s."QTE_SORTIE")::NUMERIC(24, 6),
       wdparse_import.nombre(s."QTE_PIQUETTE_SORTIE")::NUMERIC(24, 6),
       wdparse_import.nombre(s."QTE_CONSTATEE")::NUMERIC(24, 6),
       wdparse_import.nombre(s."QTE_PIQUETTE_CONSTATEE")::NUMERIC(24, 6),
       nullif(wdparse_import.nombre(s."IDCUVES"), 0)::BIGINT,
       s."LIBELLE_CUVE",
       wdparse_import.nombre(s."QTE_ALCOOL_ENTREE")::NUMERIC(24, 6),
       wdparse_import.nombre(s."QTE_ALCOOL_SORTIE")::NUMERIC(24, 6),
       wdparse_import.nombre(s."QTE_ALCOOL_CONSTATEE")::NUMERIC(24, 6),
       wdparse_import.nombre(s."VOLUME_ALCOOL")::NUMERIC(24, 6),
       wdparse_import.nombre(s."VOLUME")::NUMERIC(24, 6)
FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s;
SELECT setval(pg_get_serial_sequence('"OPERATIONS_LIGNES_SUPPRIMEES"', 'IDOPERATIONS_LIGNES'), greatest(coalesce(max("IDOPERATIONS_LIGNES"), 0), 1), coalesce(max("IDOPERATIONS_LIGNES"), 0) > 0) FROM "OPERATIONS_LIGNES_SUPPRIMEES";

\echo APPORTS
INSERT INTO "APPORTS" ("IDAPPORTS", "CAMPAGNE", "NUM_APPORT", "FLAG_FICTIF", "IDAPPORT_TYPE", "IDAPPORTEURS", "IDCONTRAT", "IDPRODUITS", "IDSITES_DISTILLERIES", "IDSOUS_ENTREPOSITAIRES", "IDOPERATIONS_LIGNES", "DATE", "POIDSBRUT", "TARE", "POIDSNET", "VOLUME", "DEGRE", "DEGREB", "DEGREA", "ALCP", "ALCPB", "IDTRANSPORTEURS", "TRANSPORT_ADHERENT", "NUM_DOC_ACCOMPAGNEMENT", "NUEMPD", "NUEMPA", "NETRAF", "ALCRAF", "NETLAF", "ALCLAF", "FLFACTURE", "OBSERVATION", "FLAGANALYSE", "FLAGAPPORTANNULE", "NUM_APPORTANNULE", "DATEANNULATION", "DATEHEURE_MODIFICATION", "TypeMLV", "POIDSNETM", "POIDSNETS", "VOLUMEL", "VOLUMEV", "VOLUMEF", "ALCPM", "ALCPL", "ALCPV", "ALCPF", "ALCPS", "IDZONE_VITICOLE", "IDTYPEVIN", "NUM_ApportNumerique", "ID_REPARTION", "IDPRODUITS_PAIEMENT", "IDPREFACTURES_ENTETES", "ALCOOLOBTENU", "ALCOOLOBTENUHorsTransport", "BureauAccompagnement", "FLAGFACTURETRANSPORTEUR", "NUMFACTURETRANSPORTEUR", "DATEFACTURETRANSPORTEUR", "IDPREFACTURES_ENTETES_GROUPEMENT", "DEGREALCOOL_OBTENU", "FLAGCONTRATTERMINE")
SELECT wdparse_import.nombre(s."IDAPPORTS")::BIGINT,
       wdparse_import.nombre(s."CAMPAGNE")::INTEGER,
       s."NUM_APPORT",
       wdparse_import.booleen(s."FLAG_FICTIF"),
       nullif(wdparse_import.nombre(s."IDAPPORT_TYPE"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDAPPORTEURS"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDCONTRAT"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDPRODUITS"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDSITES_DISTILLERIES"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDSOUS_ENTREPOSITAIRES"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDOPERATIONS_LIGNES"), 0)::BIGINT,
       wdparse_import.date(s."DATE"),
       wdparse_import.nombre(s."POIDSBRUT")::INTEGER,
       wdparse_import.nombre(s."TARE")::INTEGER,
       wdparse_import.nombre(s."POIDSNET")::INTEGER,
       wdparse_import.nombre(s."VOLUME")::NUMERIC(24, 6),
       wdparse_import.nombre(s."DEGRE")::NUMERIC(24, 6),
       wdparse_import.nombre(s."DEGREB")::NUMERIC(24, 6),
       wdparse_import.nombre(s."DEGREA")::NUMERIC(24, 6),
       wdparse_import.nombre(s."ALCP")::NUMERIC(24, 6),
       wdparse_import.nombre(s."ALCPB")::NUMERIC(24, 6),
       nullif(wdparse_import.nombre(s."IDTRANSPORTEURS"), 0)::BIGINT,
       wdparse_import.booleen(s."TRANSPORT_ADHERENT"),
       s."NUM_DOC_ACCOMPAGNEMENT",
       s."NUEMPD",
       s."NUEMPA",
       wdparse_import.nombre(s."NETRAF")::INTEGER,
       wdparse_import.nombre(s."ALCRAF")::NUMERIC(24, 6),
       wdparse_import.nombre(s."NETLAF")::INTEGER,
       wdparse_import.nombre(s."ALCLAF")::NUMERIC(24, 6),
       s."FLFACTURE",
       s."OBSERVATION",
       wdparse_import.booleen(s."FLAGANALYSE"),
       wdparse_import.booleen(s."FLAGAPPORTANNULE"),
       s."NUM_APPORTANNULE",
       wdparse_import.date(s."DATEANNULATION"),
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION"),
       s."TypeMLV",
       wdparse_import.nombre(s."POIDSNETM")::INTEGER,
       wdparse_import.nombre(s."POIDSNETS")::INTEGER,
       wdparse_import.nombre(s."VOLUMEL")::NUMERIC(24, 6),
       wdparse_import.nombre(s."VOLUMEV")::NUMERIC(24, 6),
       wdparse_import.nombre(s."VOLUMEF")::NUMERIC(24, 6),
       wdparse_import.nombre(s."ALCPM")::NUMERIC(24, 6),
       wdparse_import.nombre(s."ALCPL")::NUMERIC(24, 6),
       wdparse_import.nombre(s."ALCPV")::NUMERIC(24, 6),
       wdparse_import.nombre(s."ALCPF")::NUMERIC(24, 6),
       wdparse_import.nombre(s."ALCPS")::NUMERIC(24, 6),
       nullif(wdparse_import.nombre(s."IDZONE_VITICOLE"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDTYPEVIN"), 0)::BIGINT,
       wdparse_import.nombre(s."NUM_ApportNumerique")::BIGINT,
       wdparse_import.nombre(s."ID_REPARTION")::NUMERIC(20),
       nullif(wdparse_import.nombre(s."IDPRODUITS_PAIEMENT"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDPREFACTURES_ENTETES"), 0)::BIGINT,
       wdparse_import.nombre(s."ALCOOLOBTENU")::NUMERIC(24, 6),
       wdparse_import.nombre(s."ALCOOLOBTENUHorsTransport")::NUMERIC(24, 6),
       s."BureauAccompagnement",
       wdparse_import.booleen(s."FLAGFACTURETRANSPORTEUR"),
       s."NUMFACTURETRANSPORTEUR",
       wdparse_import.date(s."DATEFACTURETRANSPORTEUR"),
       nullif(wdparse_import.nombre(s."IDPREFACTURES_ENTETES_GROUPEMENT"), 0)::BIGINT,
       wdparse_import.nombre(s."DEGREALCOOL_OBTENU")::DOUBLE PRECISION,
       wdparse_import.booleen(s."FLAGCONTRATTERMINE")
FROM wdparse_import."APPORTS" s;
SELECT setval(pg_get_serial_sequence('"APPORTS"', 'IDAPPORTS'), greatest(coalesce(max("IDAPPORTS"), 0), 1), coalesce(max("IDAPPORTS"), 0) > 0) FROM "APPORTS";

\echo BASE_PAIEMENT_COLLECTE
INSERT INTO "BASE_PAIEMENT_COLLECTE" ("IDBASE_PAIEMENT_COLLECTE", "IDAPPORTEURS", "CAMPAGNE", "ALCOOL", "TARIF", "MONTANT", "DATEHEURE_MODIFICATION", "IDPREFACTURES_ENTETES")
SELECT wdparse_import.nombre(s."IDBASE_PAIEMENT_COLLECTE")::BIGINT,
       nullif(wdparse_import.nombre(s."IDAPPORTEURS"), 0)::BIGINT,
       wdparse_import.nombre(s."CAMPAGNE")::INTEGER,
       wdparse_import.nombre(s."ALCOOL")::NUMERIC(24, 6),
       wdparse_import.nombre(s."TARIF")::NUMERIC(24, 6),
       wdparse_import.nombre(s."MONTANT")::NUMERIC(24, 6),
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION"),
       nullif(wdparse_import.nombre(s."IDPREFACTURES_ENTETES"), 0)::BIGINT
FROM wdparse_import."BASE_PAIEMENT_COLLECTE" s;
SELECT setval(pg_get_serial_sequence('"BASE_PAIEMENT_COLLECTE"', 'IDBASE_PAIEMENT_COLLECTE'), greatest(coalesce(max("IDBASE_PAIEMENT_COLLECTE"), 0), 1), coalesce(max("IDBASE_PAIEMENT_COLLECTE"), 0) > 0) FROM "BASE_PAIEMENT_COLLECTE";

\echo PREFACTURES_LIGNES
INSERT INTO "PREFACTURES_LIGNES" ("IDPREFACTURES_LIGNES", "IDPREFACTURES_ENTETES", "NUM_LIGNE", "IDPRODUITS_PAIEMENT", "CODE_PRODUITS_PAIEMENT", "LIBELLE_PRODUITS_PAIEMENT", "QTE", "DEGRE", "ALCP", "PU", "PN", "IDTVA_TAUX", "CODE_TVA_TAUX", "TVA_TAUX", "DATEHEURE_MODIFICATION", "IDFAMILLES_PRODUITS_PAIEMENT")
SELECT wdparse_import.nombre(s."IDPREFACTURES_LIGNES")::BIGINT,
       nullif(wdparse_import.nombre(s."IDPREFACTURES_ENTETES"), 0)::BIGINT,
       wdparse_import.nombre(s."NUM_LIGNE")::BIGINT,
       nullif(wdparse_import.nombre(s."IDPRODUITS_PAIEMENT"), 0)::BIGINT,
       s."CODE_PRODUITS_PAIEMENT",
       s."LIBELLE_PRODUITS_PAIEMENT",
       wdparse_import.nombre(s."QTE")::NUMERIC(24, 6),
       wdparse_import.nombre(s."DEGRE")::NUMERIC(24, 6),
       wdparse_import.nombre(s."ALCP")::NUMERIC(24, 6),
       wdparse_import.nombre(s."PU")::NUMERIC(24, 6),
       wdparse_import.nombre(s."PN")::NUMERIC(24, 6),
       nullif(wdparse_import.nombre(s."IDTVA_TAUX"), 0)::BIGINT,
       s."CODE_TVA_TAUX",
       wdparse_import.nombre(s."TVA_TAUX")::NUMERIC(24, 6),
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION"),
       nullif(wdparse_import.nombre(s."IDFAMILLES_PRODUITS_PAIEMENT"), 0)::BIGINT
FROM wdparse_import."PREFACTURES_LIGNES" s;
SELECT setval(pg_get_serial_sequence('"PREFACTURES_LIGNES"', 'IDPREFACTURES_LIGNES'), greatest(coalesce(max("IDPREFACTURES_LIGNES"), 0), 1), coalesce(max("IDPREFACTURES_LIGNES"), 0) > 0) FROM "PREFACTURES_LIGNES";

\echo FACTURES_ENTETES
INSERT INTO "FACTURES_ENTETES" ("IDFACTURES_ENTETES", "IDPREFACTURES_ENTETES", "NUM_FACTURE", "DATE_FACTURE", "PAYEE", "IDCCCAVET4", "IDVIREMENTS", "IDEXPORTS_COMPTABLES_FACTURE", "DATEHEURE_MODIFICATION", "IDEXPORTS_COMPTABLES_REGLEMENT", "NUM_PIECE_CPT_FACTURE", "NUM_PIECE_CPT_REGLEMENT")
SELECT wdparse_import.nombre(s."IDFACTURES_ENTETES")::BIGINT,
       nullif(wdparse_import.nombre(s."IDPREFACTURES_ENTETES"), 0)::BIGINT,
       s."NUM_FACTURE",
       wdparse_import.date(s."DATE_FACTURE"),
       wdparse_import.booleen(s."PAYEE"),
       nullif(wdparse_import.nombre(s."IDCCCAVET4"), 0)::INTEGER,
       nullif(wdparse_import.nombre(s."IDVIREMENTS"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDEXPORTS_COMPTABLES_FACTURE"), 0)::BIGINT,
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION"),
       nullif(wdparse_import.nombre(s."IDEXPORTS_COMPTABLES_REGLEMENT"), 0)::BIGINT,
       s."NUM_PIECE_CPT_FACTURE",
       s."NUM_PIECE_CPT_REGLEMENT"
FROM wdparse_import."FACTURES_ENTETES" s;
SELECT setval(pg_get_serial_sequence('"FACTURES_ENTETES"', 'IDFACTURES_ENTETES'), greatest(coalesce(max("IDFACTURES_ENTETES"), 0), 1), coalesce(max("IDFACTURES_ENTETES"), 0) > 0) FROM "FACTURES_ENTETES";

\echo PREFACTURES_TVA_DETAIL
INSERT INTO "PREFACTURES_TVA_DETAIL" ("IDPREFACTURES_TVA_DETAIL", "IDPREFACTURES_ENTETES", "MONTANT_HT", "IDTVA_TAUX", "CODE_TVA_TAUX", "TVA_TAUX", "MONTANT_TVA", "MONTANT_TTC", "DATEHEURE_MODIFICATION")
SELECT wdparse_import.nombre(s."IDPREFACTURES_TVA_DETAIL")::BIGINT,
       nullif(wdparse_import.nombre(s."IDPREFACTURES_ENTETES"), 0)::BIGINT,
       wdparse_import.nombre(s."MONTANT_HT")::NUMERIC(24, 6),
       nullif(wdparse_import.nombre(s."IDTVA_TAUX"), 0)::BIGINT,
       s."CODE_TVA_TAUX",
       wdparse_import.nombre(s."TVA_TAUX")::NUMERIC(24, 6),
       wdparse_import.nombre(s."MONTANT_TVA")::NUMERIC(24, 6),
       wdparse_import.nombre(s."MONTANT_TTC")::NUMERIC(24, 6),
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION")
FROM wdparse_import."PREFACTURES_TVA_DETAIL" s;
SELECT setval(pg_get_serial_sequence('"PREFACTURES_TVA_DETAIL"', 'IDPREFACTURES_TVA_DETAIL'), greatest(coalesce(max("IDPREFACTURES_TVA_DETAIL"), 0), 1), coalesce(max("IDPREFACTURES_TVA_DETAIL"), 0) > 0) FROM "PREFACTURES_TVA_DETAIL";

\echo APPORT_TRANSFERT_REPARTITION
INSERT INTO "APPORT_TRANSFERT_REPARTITION" ("IDAPPORT_TRANSFERT_REPARTITION", "POIDSNET", "VOLUME", "ALCP", "IDAPPORT_TRANSFERT", "IDAPPORTS", "ALCOOLOBTENU")
SELECT wdparse_import.nombre(s."IDAPPORT_TRANSFERT_REPARTITION")::BIGINT,
       wdparse_import.nombre(s."POIDSNET")::INTEGER,
       wdparse_import.nombre(s."VOLUME")::NUMERIC(24, 6),
       wdparse_import.nombre(s."ALCP")::NUMERIC(24, 6),
       nullif(wdparse_import.nombre(s."IDAPPORT_TRANSFERT"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDAPPORTS"), 0)::BIGINT,
       wdparse_import.nombre(s."ALCOOLOBTENU")::NUMERIC(24, 6)
FROM wdparse_import."APPORT_TRANSFERT_REPARTITION" s;
SELECT setval(pg_get_serial_sequence('"APPORT_TRANSFERT_REPARTITION"', 'IDAPPORT_TRANSFERT_REPARTITION'), greatest(coalesce(max("IDAPPORT_TRANSFERT_REPARTITION"), 0), 1), coalesce(max("IDAPPORT_TRANSFERT_REPARTITION"), 0) > 0) FROM "APPORT_TRANSFERT_REPARTITION";

\echo ETAT_FRAGRIMER_DETAIL
INSERT INTO "ETAT_FRAGRIMER_DETAIL" ("IDETAT_FRAGRIMER_DETAIL", "IDETAT_FRAGRIMER_ENTETE", "IDAPPORTS", "VSI", "PDSAffecte", "VOLAffecte", "ALCPAffecte", "AlcObtenuAffecte", "AlcLivre", "DATEHEURE_MODIFICATION")
SELECT wdparse_import.nombre(s."IDETAT_FRAGRIMER_DETAIL")::BIGINT,
       nullif(wdparse_import.nombre(s."IDETAT_FRAGRIMER_ENTETE"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDAPPORTS"), 0)::BIGINT,
       wdparse_import.booleen(s."VSI"),
       wdparse_import.nombre(s."PDSAffecte")::INTEGER,
       wdparse_import.nombre(s."VOLAffecte")::NUMERIC(24, 6),
       wdparse_import.nombre(s."ALCPAffecte")::NUMERIC(24, 6),
       wdparse_import.nombre(s."AlcObtenuAffecte")::NUMERIC(24, 6),
       wdparse_import.nombre(s."AlcLivre")::NUMERIC(24, 6),
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION")
FROM wdparse_import."ETAT_FRAGRIMER_DETAIL" s;
SELECT setval(pg_get_serial_sequence('"ETAT_FRAGRIMER_DETAIL"', 'IDETAT_FRAGRIMER_DETAIL'), greatest(coalesce(max("IDETAT_FRAGRIMER_DETAIL"), 0), 1), coalesce(max("IDETAT_FRAGRIMER_DETAIL"), 0) > 0) FROM "ETAT_FRAGRIMER_DETAIL";

\echo ETAT_FRAGRIMER_APPORTS
INSERT INTO "ETAT_FRAGRIMER_APPORTS" ("IDETAT_FRAGRIMER_APPORTS", "IDETAT_FRAGRIMER_ENTETE", "IDAPPORTS", "DATEHEURE_MODIFICATION")
SELECT wdparse_import.nombre(s."IDETAT_FRAGRIMER_APPORTS")::BIGINT,
       nullif(wdparse_import.nombre(s."IDETAT_FRAGRIMER_ENTETE"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDAPPORTS"), 0)::BIGINT,
       wdparse_import.horodatage(s."DATEHEURE_MODIFICATION")
FROM wdparse_import."ETAT_FRAGRIMER_APPORTS" s;
SELECT setval(pg_get_serial_sequence('"ETAT_FRAGRIMER_APPORTS"', 'IDETAT_FRAGRIMER_APPORTS'), greatest(coalesce(max("IDETAT_FRAGRIMER_APPORTS"), 0), 1), coalesce(max("IDETAT_FRAGRIMER_APPORTS"), 0) > 0) FROM "ETAT_FRAGRIMER_APPORTS";

\echo HISTO_BONIFICATION
INSERT INTO "HISTO_BONIFICATION" ("IDHISTO_BONIFICATION", "DegreAvant", "DegreApres", "ALCPAvant", "ALCPApres", "IDAPPORTS", "DateHeureBonif", "IDHISTO_BONIFICATION_PRECEDENTE", "IDHISTO_BONIFICATION_SUIVANTE")
SELECT wdparse_import.nombre(s."IDHISTO_BONIFICATION")::BIGINT,
       wdparse_import.nombre(s."DegreAvant")::NUMERIC(24, 6),
       wdparse_import.nombre(s."DegreApres")::NUMERIC(24, 6),
       wdparse_import.nombre(s."ALCPAvant")::NUMERIC(24, 6),
       wdparse_import.nombre(s."ALCPApres")::NUMERIC(24, 6),
       nullif(wdparse_import.nombre(s."IDAPPORTS"), 0)::BIGINT,
       wdparse_import.horodatage(s."DateHeureBonif"),
       nullif(wdparse_import.nombre(s."IDHISTO_BONIFICATION_PRECEDENTE"), 0)::BIGINT,
       nullif(wdparse_import.nombre(s."IDHISTO_BONIFICATION_SUIVANTE"), 0)::BIGINT
FROM wdparse_import."HISTO_BONIFICATION" s;
SELECT setval(pg_get_serial_sequence('"HISTO_BONIFICATION"', 'IDHISTO_BONIFICATION'), greatest(coalesce(max("IDHISTO_BONIFICATION"), 0), 1), coalesce(max("IDHISTO_BONIFICATION"), 0) > 0) FROM "HISTO_BONIFICATION";

COMMIT;

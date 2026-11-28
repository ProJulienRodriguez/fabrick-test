-- Généré par wdparse : reprise des données HFSQL dans PostgreSQL (à relire par un expert).
\set ON_ERROR_STOP on
-- Vérification avant transfert, sur les tables d'accueil : seules les anomalies sont
-- listées. Une anomalie bloquante (obligatoire vide, texte trop long, clé en double, doublon
-- sur une contrainte ou un index unique, lien orphelin) fera échouer 04-transfert.sql :
-- corriger l'export, ou adapter schema.sql, avant de continuer. Une valeur illisible devient
-- NULL au transfert (donnée perdue) : à corriger aussi.
-- Valeurs vides HFSQL, converties par 04 et donc non signalées : lien à 0 ou vide → NULL
-- (sauf dans une clé primaire, où il est signalé) ; date vide (00000000) → NULL, ou défaut
-- HFSQL si la colonne est obligatoire ; texte vide obligatoire → '' ; nombre vide
-- obligatoire → défaut HFSQL, sinon 0 ; booléen vide obligatoire → défaut, sinon faux.
-- Doublons comptés sur les valeurs converties ; NULL ignorés, comme PostgreSQL.

SELECT * FROM (
SELECT 'SYS_CompteurJDB' AS table_hfsql, 'IDSYS_CompteurJDB' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SYS_CompteurJDB" s WHERE NOT wdparse_import.vide(s."IDSYS_CompteurJDB") AND wdparse_import.nombre(s."IDSYS_CompteurJDB")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_CompteurJDB' AS table_hfsql, 'IDSYS_CompteurJDB' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."SYS_CompteurJDB" s WHERE wdparse_import.vide(s."IDSYS_CompteurJDB") AND wdparse_import.nombre(s."IDSYS_CompteurJDB")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_CompteurJDB' AS table_hfsql, 'Libelle' AS colonne, 'texte de plus de 60 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SYS_CompteurJDB" s WHERE length(s."Libelle") > 60) AS anomalies
UNION ALL
SELECT 'SYS_CompteurJDB' AS table_hfsql, 'IDSYS_CompteurJDB' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDSYS_CompteurJDB")::BIGINT AS k1 FROM wdparse_import."SYS_CompteurJDB" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'JOURNAL_DE_BORD' AS table_hfsql, 'IDJOURNAL_DE_BORD' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."JOURNAL_DE_BORD" s WHERE NOT wdparse_import.vide(s."IDJOURNAL_DE_BORD") AND wdparse_import.nombre(s."IDJOURNAL_DE_BORD")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'JOURNAL_DE_BORD' AS table_hfsql, 'IDJOURNAL_DE_BORD' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."JOURNAL_DE_BORD" s WHERE wdparse_import.vide(s."IDJOURNAL_DE_BORD") AND wdparse_import.nombre(s."IDJOURNAL_DE_BORD")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'JOURNAL_DE_BORD' AS table_hfsql, 'NumAction' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."JOURNAL_DE_BORD" s WHERE NOT wdparse_import.vide(s."NumAction") AND wdparse_import.nombre(s."NumAction")::NUMERIC(20) IS NULL) AS anomalies
UNION ALL
SELECT 'JOURNAL_DE_BORD' AS table_hfsql, 'DateHeureLocale' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."JOURNAL_DE_BORD" s WHERE NOT wdparse_import.date_vide(s."DateHeureLocale") AND wdparse_import.horodatage(s."DateHeureLocale") IS NULL) AS anomalies
UNION ALL
SELECT 'JOURNAL_DE_BORD' AS table_hfsql, 'DateHeureServeur' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."JOURNAL_DE_BORD" s WHERE NOT wdparse_import.date_vide(s."DateHeureServeur") AND wdparse_import.horodatage(s."DateHeureServeur") IS NULL) AS anomalies
UNION ALL
SELECT 'JOURNAL_DE_BORD' AS table_hfsql, 'Libelle_Action' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."JOURNAL_DE_BORD" s WHERE length(s."Libelle_Action") > 50) AS anomalies
UNION ALL
SELECT 'JOURNAL_DE_BORD' AS table_hfsql, 'Etape' AS colonne, 'texte de plus de 1 caractères' AS controle, (SELECT count(*) FROM wdparse_import."JOURNAL_DE_BORD" s WHERE length(s."Etape") > 1) AS anomalies
UNION ALL
SELECT 'JOURNAL_DE_BORD' AS table_hfsql, 'Divers1' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."JOURNAL_DE_BORD" s WHERE length(s."Divers1") > 50) AS anomalies
UNION ALL
SELECT 'JOURNAL_DE_BORD' AS table_hfsql, 'Divers2' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."JOURNAL_DE_BORD" s WHERE length(s."Divers2") > 50) AS anomalies
UNION ALL
SELECT 'JOURNAL_DE_BORD' AS table_hfsql, 'Utilisateur' AS colonne, 'texte de plus de 16 caractères' AS controle, (SELECT count(*) FROM wdparse_import."JOURNAL_DE_BORD" s WHERE length(s."Utilisateur") > 16) AS anomalies
UNION ALL
SELECT 'JOURNAL_DE_BORD' AS table_hfsql, 'NomMachine' AS colonne, 'texte de plus de 32 caractères' AS controle, (SELECT count(*) FROM wdparse_import."JOURNAL_DE_BORD" s WHERE length(s."NomMachine") > 32) AS anomalies
UNION ALL
SELECT 'JOURNAL_DE_BORD' AS table_hfsql, 'Version' AS colonne, 'texte de plus de 10 caractères' AS controle, (SELECT count(*) FROM wdparse_import."JOURNAL_DE_BORD" s WHERE length(s."Version") > 10) AS anomalies
UNION ALL
SELECT 'JOURNAL_DE_BORD' AS table_hfsql, 'IDJOURNAL_DE_BORD' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDJOURNAL_DE_BORD")::BIGINT AS k1 FROM wdparse_import."JOURNAL_DE_BORD" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'SYS_PARAMS_VALEURS' AS table_hfsql, 'IDSYS_PARAMS_VALEURS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SYS_PARAMS_VALEURS" s WHERE NOT wdparse_import.vide(s."IDSYS_PARAMS_VALEURS") AND wdparse_import.nombre(s."IDSYS_PARAMS_VALEURS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_PARAMS_VALEURS' AS table_hfsql, 'IDSYS_PARAMS_VALEURS' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."SYS_PARAMS_VALEURS" s WHERE wdparse_import.vide(s."IDSYS_PARAMS_VALEURS") AND wdparse_import.nombre(s."IDSYS_PARAMS_VALEURS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_PARAMS_VALEURS' AS table_hfsql, 'IDSYS_PARAMS_DEFINITIONS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SYS_PARAMS_VALEURS" s WHERE NOT wdparse_import.vide(s."IDSYS_PARAMS_DEFINITIONS") AND wdparse_import.nombre(s."IDSYS_PARAMS_DEFINITIONS")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_PARAMS_VALEURS' AS table_hfsql, 'Utilisateurs' AS colonne, 'texte de plus de 255 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SYS_PARAMS_VALEURS" s WHERE length(s."Utilisateurs") > 255) AS anomalies
UNION ALL
SELECT 'SYS_PARAMS_VALEURS' AS table_hfsql, 'Campagne' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SYS_PARAMS_VALEURS" s WHERE NOT wdparse_import.vide(s."Campagne") AND wdparse_import.nombre(s."Campagne")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_PARAMS_VALEURS' AS table_hfsql, 'Campagne' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."SYS_PARAMS_VALEURS" s WHERE wdparse_import.vide(s."Campagne") AND CASE WHEN wdparse_import.vide(s."Campagne") THEN 0 ELSE wdparse_import.nombre(s."Campagne")::INTEGER END IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_PARAMS_VALEURS' AS table_hfsql, 'Valeur' AS colonne, 'texte de plus de 255 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SYS_PARAMS_VALEURS" s WHERE length(s."Valeur") > 255) AS anomalies
UNION ALL
SELECT 'SYS_PARAMS_VALEURS' AS table_hfsql, 'IDSociete' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SYS_PARAMS_VALEURS" s WHERE NOT wdparse_import.vide(s."IDSociete") AND wdparse_import.nombre(s."IDSociete")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_PARAMS_VALEURS' AS table_hfsql, 'IDSYS_PARAMS_VALEURS' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDSYS_PARAMS_VALEURS")::BIGINT AS k1 FROM wdparse_import."SYS_PARAMS_VALEURS" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'SYS_PARAMS_VALEURS' AS table_hfsql, 'IDSYS_PARAMS_DEFINITIONS, Utilisateurs, Campagne' AS colonne, 'doublon (index unique IDSYS_PARAMS_DEFINITIONSUtilisateursCampagne)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT nullif(wdparse_import.nombre(s."IDSYS_PARAMS_DEFINITIONS"), 0)::INTEGER AS k1, coalesce(s."Utilisateurs", '') AS k2, CASE WHEN wdparse_import.vide(s."Campagne") THEN 0 ELSE wdparse_import.nombre(s."Campagne")::INTEGER END AS k3 FROM wdparse_import."SYS_PARAMS_VALEURS" s) k WHERE k1 IS NOT NULL AND k2 IS NOT NULL AND k3 IS NOT NULL GROUP BY k1, k2, k3 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'SYS_PARAMS_DEFINITIONS' AS table_hfsql, 'IDSYS_PARAMS_DEFINITIONS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SYS_PARAMS_DEFINITIONS" s WHERE NOT wdparse_import.vide(s."IDSYS_PARAMS_DEFINITIONS") AND wdparse_import.nombre(s."IDSYS_PARAMS_DEFINITIONS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_PARAMS_DEFINITIONS' AS table_hfsql, 'IDSYS_PARAMS_DEFINITIONS' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."SYS_PARAMS_DEFINITIONS" s WHERE wdparse_import.vide(s."IDSYS_PARAMS_DEFINITIONS") AND wdparse_import.nombre(s."IDSYS_PARAMS_DEFINITIONS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_PARAMS_DEFINITIONS' AS table_hfsql, 'Famille' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SYS_PARAMS_DEFINITIONS" s WHERE length(s."Famille") > 50) AS anomalies
UNION ALL
SELECT 'SYS_PARAMS_DEFINITIONS' AS table_hfsql, 'Clef' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SYS_PARAMS_DEFINITIONS" s WHERE length(s."Clef") > 50) AS anomalies
UNION ALL
SELECT 'SYS_PARAMS_DEFINITIONS' AS table_hfsql, 'Type_De_Valeur' AS colonne, 'texte de plus de 1 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SYS_PARAMS_DEFINITIONS" s WHERE length(s."Type_De_Valeur") > 1) AS anomalies
UNION ALL
SELECT 'SYS_PARAMS_DEFINITIONS' AS table_hfsql, 'Type_De_Parametre' AS colonne, 'texte de plus de 1 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SYS_PARAMS_DEFINITIONS" s WHERE length(s."Type_De_Parametre") > 1) AS anomalies
UNION ALL
SELECT 'SYS_PARAMS_DEFINITIONS' AS table_hfsql, 'Niveau_De_Deploiement' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SYS_PARAMS_DEFINITIONS" s WHERE NOT wdparse_import.vide(s."Niveau_De_Deploiement") AND wdparse_import.nombre(s."Niveau_De_Deploiement")::SMALLINT IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_PARAMS_DEFINITIONS' AS table_hfsql, 'Niveau_De_Deploiement' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."SYS_PARAMS_DEFINITIONS" s WHERE wdparse_import.vide(s."Niveau_De_Deploiement") AND CASE WHEN wdparse_import.vide(s."Niveau_De_Deploiement") THEN 0 ELSE wdparse_import.nombre(s."Niveau_De_Deploiement")::SMALLINT END IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_PARAMS_DEFINITIONS' AS table_hfsql, 'Nombre_Decimale' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SYS_PARAMS_DEFINITIONS" s WHERE NOT wdparse_import.vide(s."Nombre_Decimale") AND wdparse_import.nombre(s."Nombre_Decimale")::SMALLINT IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_PARAMS_DEFINITIONS' AS table_hfsql, 'Nombre_Decimale' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."SYS_PARAMS_DEFINITIONS" s WHERE wdparse_import.vide(s."Nombre_Decimale") AND CASE WHEN wdparse_import.vide(s."Nombre_Decimale") THEN 0 ELSE wdparse_import.nombre(s."Nombre_Decimale")::SMALLINT END IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_PARAMS_DEFINITIONS' AS table_hfsql, 'Titre' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SYS_PARAMS_DEFINITIONS" s WHERE length(s."Titre") > 50) AS anomalies
UNION ALL
SELECT 'SYS_PARAMS_DEFINITIONS' AS table_hfsql, 'Valeur_Par_Defaut' AS colonne, 'texte de plus de 255 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SYS_PARAMS_DEFINITIONS" s WHERE length(s."Valeur_Par_Defaut") > 255) AS anomalies
UNION ALL
SELECT 'SYS_PARAMS_DEFINITIONS' AS table_hfsql, 'Borne_Min' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SYS_PARAMS_DEFINITIONS" s WHERE length(s."Borne_Min") > 50) AS anomalies
UNION ALL
SELECT 'SYS_PARAMS_DEFINITIONS' AS table_hfsql, 'Borne_Max' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SYS_PARAMS_DEFINITIONS" s WHERE length(s."Borne_Max") > 50) AS anomalies
UNION ALL
SELECT 'SYS_PARAMS_DEFINITIONS' AS table_hfsql, 'Liste_Valeurs_Possibles' AS colonne, 'texte de plus de 255 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SYS_PARAMS_DEFINITIONS" s WHERE length(s."Liste_Valeurs_Possibles") > 255) AS anomalies
UNION ALL
SELECT 'SYS_PARAMS_DEFINITIONS' AS table_hfsql, 'Parametre_Systeme' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SYS_PARAMS_DEFINITIONS" s WHERE NOT wdparse_import.vide(s."Parametre_Systeme") AND wdparse_import.booleen(s."Parametre_Systeme") IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_PARAMS_DEFINITIONS' AS table_hfsql, 'Parametre_Systeme' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."SYS_PARAMS_DEFINITIONS" s WHERE wdparse_import.vide(s."Parametre_Systeme") AND CASE WHEN wdparse_import.vide(s."Parametre_Systeme") THEN FALSE ELSE wdparse_import.booleen(s."Parametre_Systeme") END IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_PARAMS_DEFINITIONS' AS table_hfsql, 'PremierEnregistrementListe' AS colonne, 'texte de plus de 255 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SYS_PARAMS_DEFINITIONS" s WHERE length(s."PremierEnregistrementListe") > 255) AS anomalies
UNION ALL
SELECT 'SYS_PARAMS_DEFINITIONS' AS table_hfsql, 'NumOrdre' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SYS_PARAMS_DEFINITIONS" s WHERE NOT wdparse_import.vide(s."NumOrdre") AND wdparse_import.nombre(s."NumOrdre")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_PARAMS_DEFINITIONS' AS table_hfsql, 'NumOrdre' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."SYS_PARAMS_DEFINITIONS" s WHERE wdparse_import.vide(s."NumOrdre") AND CASE WHEN wdparse_import.vide(s."NumOrdre") THEN 0 ELSE wdparse_import.nombre(s."NumOrdre")::BIGINT END IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_PARAMS_DEFINITIONS' AS table_hfsql, 'FiltreSupplementaireSiMultiSociete' AS colonne, 'texte de plus de 255 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SYS_PARAMS_DEFINITIONS" s WHERE length(s."FiltreSupplementaireSiMultiSociete") > 255) AS anomalies
UNION ALL
SELECT 'SYS_PARAMS_DEFINITIONS' AS table_hfsql, 'IDSYS_PARAMS_DEFINITIONS' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDSYS_PARAMS_DEFINITIONS")::BIGINT AS k1 FROM wdparse_import."SYS_PARAMS_DEFINITIONS" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'SYS_PARAMS_DEFINITIONS' AS table_hfsql, 'Famille, Clef' AS colonne, 'doublon (index unique FamilleClef)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT coalesce(s."Famille", '') AS k1, coalesce(s."Clef", '') AS k2 FROM wdparse_import."SYS_PARAMS_DEFINITIONS" s) k WHERE k1 IS NOT NULL AND k2 IS NOT NULL GROUP BY k1, k2 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'SYS_CHAMPS_COMPLEMENTS_DEFINITION' AS table_hfsql, 'IDSYS_CHAMPS_COMPLEMENTS_DEFINITION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SYS_CHAMPS_COMPLEMENTS_DEFINITION" s WHERE NOT wdparse_import.vide(s."IDSYS_CHAMPS_COMPLEMENTS_DEFINITION") AND wdparse_import.nombre(s."IDSYS_CHAMPS_COMPLEMENTS_DEFINITION")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_CHAMPS_COMPLEMENTS_DEFINITION' AS table_hfsql, 'IDSYS_CHAMPS_COMPLEMENTS_DEFINITION' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."SYS_CHAMPS_COMPLEMENTS_DEFINITION" s WHERE wdparse_import.vide(s."IDSYS_CHAMPS_COMPLEMENTS_DEFINITION") AND wdparse_import.nombre(s."IDSYS_CHAMPS_COMPLEMENTS_DEFINITION")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_CHAMPS_COMPLEMENTS_DEFINITION' AS table_hfsql, 'Complement_Numero' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SYS_CHAMPS_COMPLEMENTS_DEFINITION" s WHERE NOT wdparse_import.vide(s."Complement_Numero") AND wdparse_import.nombre(s."Complement_Numero")::SMALLINT IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_CHAMPS_COMPLEMENTS_DEFINITION' AS table_hfsql, 'Complement_Numero' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."SYS_CHAMPS_COMPLEMENTS_DEFINITION" s WHERE wdparse_import.vide(s."Complement_Numero") AND CASE WHEN wdparse_import.vide(s."Complement_Numero") THEN 0 ELSE wdparse_import.nombre(s."Complement_Numero")::SMALLINT END IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_CHAMPS_COMPLEMENTS_DEFINITION' AS table_hfsql, 'Table_Lie' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SYS_CHAMPS_COMPLEMENTS_DEFINITION" s WHERE length(s."Table_Lie") > 50) AS anomalies
UNION ALL
SELECT 'SYS_CHAMPS_COMPLEMENTS_DEFINITION' AS table_hfsql, 'Nom_Champ' AS colonne, 'texte de plus de 255 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SYS_CHAMPS_COMPLEMENTS_DEFINITION" s WHERE length(s."Nom_Champ") > 255) AS anomalies
UNION ALL
SELECT 'SYS_CHAMPS_COMPLEMENTS_DEFINITION' AS table_hfsql, 'Type_Champ' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SYS_CHAMPS_COMPLEMENTS_DEFINITION" s WHERE NOT wdparse_import.vide(s."Type_Champ") AND wdparse_import.nombre(s."Type_Champ")::SMALLINT IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_CHAMPS_COMPLEMENTS_DEFINITION' AS table_hfsql, 'Type_Champ' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."SYS_CHAMPS_COMPLEMENTS_DEFINITION" s WHERE wdparse_import.vide(s."Type_Champ") AND CASE WHEN wdparse_import.vide(s."Type_Champ") THEN 0 ELSE wdparse_import.nombre(s."Type_Champ")::SMALLINT END IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_CHAMPS_COMPLEMENTS_DEFINITION' AS table_hfsql, 'Obligatoire' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SYS_CHAMPS_COMPLEMENTS_DEFINITION" s WHERE NOT wdparse_import.vide(s."Obligatoire") AND wdparse_import.booleen(s."Obligatoire") IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_CHAMPS_COMPLEMENTS_DEFINITION' AS table_hfsql, 'Obligatoire' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."SYS_CHAMPS_COMPLEMENTS_DEFINITION" s WHERE wdparse_import.vide(s."Obligatoire") AND CASE WHEN wdparse_import.vide(s."Obligatoire") THEN FALSE ELSE wdparse_import.booleen(s."Obligatoire") END IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_CHAMPS_COMPLEMENTS_DEFINITION' AS table_hfsql, 'Nombre_Caracteres' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SYS_CHAMPS_COMPLEMENTS_DEFINITION" s WHERE NOT wdparse_import.vide(s."Nombre_Caracteres") AND wdparse_import.nombre(s."Nombre_Caracteres")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_CHAMPS_COMPLEMENTS_DEFINITION' AS table_hfsql, 'Nombre_Caracteres' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."SYS_CHAMPS_COMPLEMENTS_DEFINITION" s WHERE wdparse_import.vide(s."Nombre_Caracteres") AND CASE WHEN wdparse_import.vide(s."Nombre_Caracteres") THEN 0 ELSE wdparse_import.nombre(s."Nombre_Caracteres")::INTEGER END IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_CHAMPS_COMPLEMENTS_DEFINITION' AS table_hfsql, 'Type_Majuscule' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SYS_CHAMPS_COMPLEMENTS_DEFINITION" s WHERE NOT wdparse_import.vide(s."Type_Majuscule") AND wdparse_import.nombre(s."Type_Majuscule")::SMALLINT IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_CHAMPS_COMPLEMENTS_DEFINITION' AS table_hfsql, 'Type_Majuscule' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."SYS_CHAMPS_COMPLEMENTS_DEFINITION" s WHERE wdparse_import.vide(s."Type_Majuscule") AND CASE WHEN wdparse_import.vide(s."Type_Majuscule") THEN 0 ELSE wdparse_import.nombre(s."Type_Majuscule")::SMALLINT END IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_CHAMPS_COMPLEMENTS_DEFINITION' AS table_hfsql, 'Borne_Min' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SYS_CHAMPS_COMPLEMENTS_DEFINITION" s WHERE length(s."Borne_Min") > 50) AS anomalies
UNION ALL
SELECT 'SYS_CHAMPS_COMPLEMENTS_DEFINITION' AS table_hfsql, 'Borne_Max' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SYS_CHAMPS_COMPLEMENTS_DEFINITION" s WHERE length(s."Borne_Max") > 50) AS anomalies
UNION ALL
SELECT 'SYS_CHAMPS_COMPLEMENTS_DEFINITION' AS table_hfsql, 'Nombre_Chiffre_Avant_Virgule' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SYS_CHAMPS_COMPLEMENTS_DEFINITION" s WHERE NOT wdparse_import.vide(s."Nombre_Chiffre_Avant_Virgule") AND wdparse_import.nombre(s."Nombre_Chiffre_Avant_Virgule")::SMALLINT IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_CHAMPS_COMPLEMENTS_DEFINITION' AS table_hfsql, 'Nombre_Chiffre_Avant_Virgule' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."SYS_CHAMPS_COMPLEMENTS_DEFINITION" s WHERE wdparse_import.vide(s."Nombre_Chiffre_Avant_Virgule") AND CASE WHEN wdparse_import.vide(s."Nombre_Chiffre_Avant_Virgule") THEN 0 ELSE wdparse_import.nombre(s."Nombre_Chiffre_Avant_Virgule")::SMALLINT END IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_CHAMPS_COMPLEMENTS_DEFINITION' AS table_hfsql, 'Nombre_Chiffre_Apres_Virgule' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SYS_CHAMPS_COMPLEMENTS_DEFINITION" s WHERE NOT wdparse_import.vide(s."Nombre_Chiffre_Apres_Virgule") AND wdparse_import.nombre(s."Nombre_Chiffre_Apres_Virgule")::SMALLINT IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_CHAMPS_COMPLEMENTS_DEFINITION' AS table_hfsql, 'Nombre_Chiffre_Apres_Virgule' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."SYS_CHAMPS_COMPLEMENTS_DEFINITION" s WHERE wdparse_import.vide(s."Nombre_Chiffre_Apres_Virgule") AND CASE WHEN wdparse_import.vide(s."Nombre_Chiffre_Apres_Virgule") THEN 0 ELSE wdparse_import.nombre(s."Nombre_Chiffre_Apres_Virgule")::SMALLINT END IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_CHAMPS_COMPLEMENTS_DEFINITION' AS table_hfsql, 'Separateur_Millier' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SYS_CHAMPS_COMPLEMENTS_DEFINITION" s WHERE NOT wdparse_import.vide(s."Separateur_Millier") AND wdparse_import.booleen(s."Separateur_Millier") IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_CHAMPS_COMPLEMENTS_DEFINITION' AS table_hfsql, 'Separateur_Millier' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."SYS_CHAMPS_COMPLEMENTS_DEFINITION" s WHERE wdparse_import.vide(s."Separateur_Millier") AND CASE WHEN wdparse_import.vide(s."Separateur_Millier") THEN FALSE ELSE wdparse_import.booleen(s."Separateur_Millier") END IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_CHAMPS_COMPLEMENTS_DEFINITION' AS table_hfsql, 'Choix' AS colonne, 'texte de plus de 500 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SYS_CHAMPS_COMPLEMENTS_DEFINITION" s WHERE length(s."Choix") > 500) AS anomalies
UNION ALL
SELECT 'SYS_CHAMPS_COMPLEMENTS_DEFINITION' AS table_hfsql, 'ReporterValeur' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SYS_CHAMPS_COMPLEMENTS_DEFINITION" s WHERE NOT wdparse_import.vide(s."ReporterValeur") AND wdparse_import.booleen(s."ReporterValeur") IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_CHAMPS_COMPLEMENTS_DEFINITION' AS table_hfsql, 'ReporterValeur' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."SYS_CHAMPS_COMPLEMENTS_DEFINITION" s WHERE wdparse_import.vide(s."ReporterValeur") AND CASE WHEN wdparse_import.vide(s."ReporterValeur") THEN FALSE ELSE wdparse_import.booleen(s."ReporterValeur") END IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_CHAMPS_COMPLEMENTS_DEFINITION' AS table_hfsql, 'ValeurMultiCampagne' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SYS_CHAMPS_COMPLEMENTS_DEFINITION" s WHERE NOT wdparse_import.vide(s."ValeurMultiCampagne") AND wdparse_import.booleen(s."ValeurMultiCampagne") IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_CHAMPS_COMPLEMENTS_DEFINITION' AS table_hfsql, 'ValeurMultiCampagne' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."SYS_CHAMPS_COMPLEMENTS_DEFINITION" s WHERE wdparse_import.vide(s."ValeurMultiCampagne") AND CASE WHEN wdparse_import.vide(s."ValeurMultiCampagne") THEN FALSE ELSE wdparse_import.booleen(s."ValeurMultiCampagne") END IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_CHAMPS_COMPLEMENTS_DEFINITION' AS table_hfsql, 'CodeCorrespondance' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SYS_CHAMPS_COMPLEMENTS_DEFINITION" s WHERE length(s."CodeCorrespondance") > 50) AS anomalies
UNION ALL
SELECT 'SYS_CHAMPS_COMPLEMENTS_DEFINITION' AS table_hfsql, 'IDSYS_CHAMPS_COMPLEMENTS_DEFINITION' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDSYS_CHAMPS_COMPLEMENTS_DEFINITION")::BIGINT AS k1 FROM wdparse_import."SYS_CHAMPS_COMPLEMENTS_DEFINITION" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'SYS_CHAMPS_COMPLEMENTS_DEFINITION' AS table_hfsql, 'Table_Lie, Complement_Numero' AS colonne, 'doublon (index unique Table_LieComplement_Numero)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT coalesce(s."Table_Lie", '') AS k1, CASE WHEN wdparse_import.vide(s."Complement_Numero") THEN 0 ELSE wdparse_import.nombre(s."Complement_Numero")::SMALLINT END AS k2 FROM wdparse_import."SYS_CHAMPS_COMPLEMENTS_DEFINITION" s) k WHERE k1 IS NOT NULL AND k2 IS NOT NULL GROUP BY k1, k2 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'SYS_CHAMPS_COMPLEMENTS_DEFINITION' AS table_hfsql, 'Table_Lie, Nom_Champ' AS colonne, 'doublon (index unique Table_LieNom_Champ)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT coalesce(s."Table_Lie", '') AS k1, coalesce(s."Nom_Champ", '') AS k2 FROM wdparse_import."SYS_CHAMPS_COMPLEMENTS_DEFINITION" s) k WHERE k1 IS NOT NULL AND k2 IS NOT NULL GROUP BY k1, k2 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'SYS_CHAMPS_COMPLEMENTS_VALEURS' AS table_hfsql, 'IDSYS_CHAMPS_COMPLEMENTS_VALEURS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SYS_CHAMPS_COMPLEMENTS_VALEURS" s WHERE NOT wdparse_import.vide(s."IDSYS_CHAMPS_COMPLEMENTS_VALEURS") AND wdparse_import.nombre(s."IDSYS_CHAMPS_COMPLEMENTS_VALEURS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_CHAMPS_COMPLEMENTS_VALEURS' AS table_hfsql, 'IDSYS_CHAMPS_COMPLEMENTS_VALEURS' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."SYS_CHAMPS_COMPLEMENTS_VALEURS" s WHERE wdparse_import.vide(s."IDSYS_CHAMPS_COMPLEMENTS_VALEURS") AND wdparse_import.nombre(s."IDSYS_CHAMPS_COMPLEMENTS_VALEURS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_CHAMPS_COMPLEMENTS_VALEURS' AS table_hfsql, 'IDSYS_CHAMPS_COMPLEMENTS_DEFINITION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SYS_CHAMPS_COMPLEMENTS_VALEURS" s WHERE NOT wdparse_import.vide(s."IDSYS_CHAMPS_COMPLEMENTS_DEFINITION") AND wdparse_import.nombre(s."IDSYS_CHAMPS_COMPLEMENTS_DEFINITION")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_CHAMPS_COMPLEMENTS_VALEURS' AS table_hfsql, 'Complement_Numero' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SYS_CHAMPS_COMPLEMENTS_VALEURS" s WHERE NOT wdparse_import.vide(s."Complement_Numero") AND wdparse_import.nombre(s."Complement_Numero")::SMALLINT IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_CHAMPS_COMPLEMENTS_VALEURS' AS table_hfsql, 'Complement_Numero' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."SYS_CHAMPS_COMPLEMENTS_VALEURS" s WHERE wdparse_import.vide(s."Complement_Numero") AND CASE WHEN wdparse_import.vide(s."Complement_Numero") THEN 0 ELSE wdparse_import.nombre(s."Complement_Numero")::SMALLINT END IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_CHAMPS_COMPLEMENTS_VALEURS' AS table_hfsql, 'Table_Lie' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SYS_CHAMPS_COMPLEMENTS_VALEURS" s WHERE length(s."Table_Lie") > 50) AS anomalies
UNION ALL
SELECT 'SYS_CHAMPS_COMPLEMENTS_VALEURS' AS table_hfsql, 'IdEnrLie' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SYS_CHAMPS_COMPLEMENTS_VALEURS" s WHERE NOT wdparse_import.vide(s."IdEnrLie") AND wdparse_import.nombre(s."IdEnrLie")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_CHAMPS_COMPLEMENTS_VALEURS' AS table_hfsql, 'IdEnrLie' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."SYS_CHAMPS_COMPLEMENTS_VALEURS" s WHERE wdparse_import.vide(s."IdEnrLie") AND CASE WHEN wdparse_import.vide(s."IdEnrLie") THEN 0 ELSE wdparse_import.nombre(s."IdEnrLie")::BIGINT END IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_CHAMPS_COMPLEMENTS_VALEURS' AS table_hfsql, 'Valeur' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SYS_CHAMPS_COMPLEMENTS_VALEURS" s WHERE length(s."Valeur") > 50) AS anomalies
UNION ALL
SELECT 'SYS_CHAMPS_COMPLEMENTS_VALEURS' AS table_hfsql, 'Campagne' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SYS_CHAMPS_COMPLEMENTS_VALEURS" s WHERE NOT wdparse_import.vide(s."Campagne") AND wdparse_import.nombre(s."Campagne")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_CHAMPS_COMPLEMENTS_VALEURS' AS table_hfsql, 'Campagne' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."SYS_CHAMPS_COMPLEMENTS_VALEURS" s WHERE wdparse_import.vide(s."Campagne") AND CASE WHEN wdparse_import.vide(s."Campagne") THEN 0 ELSE wdparse_import.nombre(s."Campagne")::INTEGER END IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_CHAMPS_COMPLEMENTS_VALEURS' AS table_hfsql, 'IDSYS_CHAMPS_COMPLEMENTS_VALEURS' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDSYS_CHAMPS_COMPLEMENTS_VALEURS")::BIGINT AS k1 FROM wdparse_import."SYS_CHAMPS_COMPLEMENTS_VALEURS" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'SYS_CHAMPS_COMPLEMENTS_VALEURS' AS table_hfsql, 'Table_Lie, Complement_Numero, IdEnrLie, Campagne' AS colonne, 'doublon (index unique Table_LieComplement_NumeroIdEnrLieCampagne)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT coalesce(s."Table_Lie", '') AS k1, CASE WHEN wdparse_import.vide(s."Complement_Numero") THEN 0 ELSE wdparse_import.nombre(s."Complement_Numero")::SMALLINT END AS k2, CASE WHEN wdparse_import.vide(s."IdEnrLie") THEN 0 ELSE wdparse_import.nombre(s."IdEnrLie")::BIGINT END AS k3, CASE WHEN wdparse_import.vide(s."Campagne") THEN 0 ELSE wdparse_import.nombre(s."Campagne")::INTEGER END AS k4 FROM wdparse_import."SYS_CHAMPS_COMPLEMENTS_VALEURS" s) k WHERE k1 IS NOT NULL AND k2 IS NOT NULL AND k3 IS NOT NULL AND k4 IS NOT NULL GROUP BY k1, k2, k3, k4 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'SYS_Parametres_Affichages' AS table_hfsql, 'IDParametres_Affichages' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SYS_Parametres_Affichages" s WHERE NOT wdparse_import.vide(s."IDParametres_Affichages") AND wdparse_import.nombre(s."IDParametres_Affichages")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_Parametres_Affichages' AS table_hfsql, 'IDParametres_Affichages' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."SYS_Parametres_Affichages" s WHERE wdparse_import.vide(s."IDParametres_Affichages") AND wdparse_import.nombre(s."IDParametres_Affichages")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_Parametres_Affichages' AS table_hfsql, 'Code_Parametres_Affichages' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SYS_Parametres_Affichages" s WHERE length(s."Code_Parametres_Affichages") > 50) AS anomalies
UNION ALL
SELECT 'SYS_Parametres_Affichages' AS table_hfsql, 'TableHF_Lie' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SYS_Parametres_Affichages" s WHERE length(s."TableHF_Lie") > 50) AS anomalies
UNION ALL
SELECT 'SYS_Parametres_Affichages' AS table_hfsql, 'Utilisateurs' AS colonne, 'texte de plus de 255 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SYS_Parametres_Affichages" s WHERE length(s."Utilisateurs") > 255) AS anomalies
UNION ALL
SELECT 'SYS_Parametres_Affichages' AS table_hfsql, 'Tris' AS colonne, 'texte de plus de 500 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SYS_Parametres_Affichages" s WHERE length(s."Tris") > 500) AS anomalies
UNION ALL
SELECT 'SYS_Parametres_Affichages' AS table_hfsql, 'Coeff_Hauteur_Ligne' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SYS_Parametres_Affichages" s WHERE NOT wdparse_import.vide(s."Coeff_Hauteur_Ligne") AND wdparse_import.nombre(s."Coeff_Hauteur_Ligne")::SMALLINT IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_Parametres_Affichages' AS table_hfsql, 'Coeff_Hauteur_Ligne' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."SYS_Parametres_Affichages" s WHERE wdparse_import.vide(s."Coeff_Hauteur_Ligne") AND CASE WHEN wdparse_import.vide(s."Coeff_Hauteur_Ligne") THEN 0 ELSE wdparse_import.nombre(s."Coeff_Hauteur_Ligne")::SMALLINT END IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_Parametres_Affichages' AS table_hfsql, 'IDParametres_Affichages' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDParametres_Affichages")::BIGINT AS k1 FROM wdparse_import."SYS_Parametres_Affichages" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'SYS_Parametres_Affichages' AS table_hfsql, 'TableHF_Lie, Code_Parametres_Affichages, Utilisateurs' AS colonne, 'doublon (index unique TableHF_LieCode_Parametres_AffichagesUtilisateurs)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT coalesce(s."TableHF_Lie", '') AS k1, coalesce(s."Code_Parametres_Affichages", '') AS k2, coalesce(s."Utilisateurs", '') AS k3 FROM wdparse_import."SYS_Parametres_Affichages" s) k WHERE k1 IS NOT NULL AND k2 IS NOT NULL AND k3 IS NOT NULL GROUP BY k1, k2, k3 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'SYS_PARAMETRES_AFFICHAGES_PRE_FILTRES' AS table_hfsql, 'IDSYS_PARAMETRES_AFFICHAGES_PRE_FILTRES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SYS_PARAMETRES_AFFICHAGES_PRE_FILTRES" s WHERE NOT wdparse_import.vide(s."IDSYS_PARAMETRES_AFFICHAGES_PRE_FILTRES") AND wdparse_import.nombre(s."IDSYS_PARAMETRES_AFFICHAGES_PRE_FILTRES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_PARAMETRES_AFFICHAGES_PRE_FILTRES' AS table_hfsql, 'IDSYS_PARAMETRES_AFFICHAGES_PRE_FILTRES' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."SYS_PARAMETRES_AFFICHAGES_PRE_FILTRES" s WHERE wdparse_import.vide(s."IDSYS_PARAMETRES_AFFICHAGES_PRE_FILTRES") AND wdparse_import.nombre(s."IDSYS_PARAMETRES_AFFICHAGES_PRE_FILTRES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_PARAMETRES_AFFICHAGES_PRE_FILTRES' AS table_hfsql, 'TableHF_Lie' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SYS_PARAMETRES_AFFICHAGES_PRE_FILTRES" s WHERE length(s."TableHF_Lie") > 50) AS anomalies
UNION ALL
SELECT 'SYS_PARAMETRES_AFFICHAGES_PRE_FILTRES' AS table_hfsql, 'IDSYS_PARAMETRES_AFFICHAGES_PRE_FILTRES' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDSYS_PARAMETRES_AFFICHAGES_PRE_FILTRES")::BIGINT AS k1 FROM wdparse_import."SYS_PARAMETRES_AFFICHAGES_PRE_FILTRES" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'SYS_PARAMETRES_AFFICHAGES_PRE_FILTRES' AS table_hfsql, 'TableHF_Lie' AS colonne, 'doublon (contrainte unique)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT coalesce(s."TableHF_Lie", '') AS k1 FROM wdparse_import."SYS_PARAMETRES_AFFICHAGES_PRE_FILTRES" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'SYS_Parametres_Affichages_Defaut' AS table_hfsql, 'IDParametres_Affichages_Defaut' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SYS_Parametres_Affichages_Defaut" s WHERE NOT wdparse_import.vide(s."IDParametres_Affichages_Defaut") AND wdparse_import.nombre(s."IDParametres_Affichages_Defaut")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_Parametres_Affichages_Defaut' AS table_hfsql, 'IDParametres_Affichages_Defaut' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."SYS_Parametres_Affichages_Defaut" s WHERE wdparse_import.vide(s."IDParametres_Affichages_Defaut") AND wdparse_import.nombre(s."IDParametres_Affichages_Defaut")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_Parametres_Affichages_Defaut' AS table_hfsql, 'IDParametres_Affichages' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SYS_Parametres_Affichages_Defaut" s WHERE NOT wdparse_import.vide(s."IDParametres_Affichages") AND wdparse_import.nombre(s."IDParametres_Affichages")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_Parametres_Affichages_Defaut' AS table_hfsql, 'Utilisateurs' AS colonne, 'texte de plus de 255 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SYS_Parametres_Affichages_Defaut" s WHERE length(s."Utilisateurs") > 255) AS anomalies
UNION ALL
SELECT 'SYS_Parametres_Affichages_Defaut' AS table_hfsql, 'IDParametres_Affichages_Defaut' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDParametres_Affichages_Defaut")::BIGINT AS k1 FROM wdparse_import."SYS_Parametres_Affichages_Defaut" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'SYS_Parametres_Affichages_Defaut' AS table_hfsql, 'IDParametres_Affichages, Utilisateurs' AS colonne, 'doublon (index unique IDParametres_AffichagesUtilisateurs)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT nullif(wdparse_import.nombre(s."IDParametres_Affichages"), 0)::INTEGER AS k1, coalesce(s."Utilisateurs", '') AS k2 FROM wdparse_import."SYS_Parametres_Affichages_Defaut" s) k WHERE k1 IS NOT NULL AND k2 IS NOT NULL GROUP BY k1, k2 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'Pieces_Jointes' AS table_hfsql, 'IDPieces_Jointes' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."Pieces_Jointes" s WHERE NOT wdparse_import.vide(s."IDPieces_Jointes") AND wdparse_import.nombre(s."IDPieces_Jointes")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'Pieces_Jointes' AS table_hfsql, 'IDPieces_Jointes' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."Pieces_Jointes" s WHERE wdparse_import.vide(s."IDPieces_Jointes") AND wdparse_import.nombre(s."IDPieces_Jointes")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'Pieces_Jointes' AS table_hfsql, 'Table_Liee' AS colonne, 'texte de plus de 255 caractères' AS controle, (SELECT count(*) FROM wdparse_import."Pieces_Jointes" s WHERE length(s."Table_Liee") > 255) AS anomalies
UNION ALL
SELECT 'Pieces_Jointes' AS table_hfsql, 'IDEnreg_Liee' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."Pieces_Jointes" s WHERE NOT wdparse_import.vide(s."IDEnreg_Liee") AND wdparse_import.nombre(s."IDEnreg_Liee")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'Pieces_Jointes' AS table_hfsql, 'IDEnreg_Liee' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."Pieces_Jointes" s WHERE wdparse_import.vide(s."IDEnreg_Liee") AND CASE WHEN wdparse_import.vide(s."IDEnreg_Liee") THEN 0 ELSE wdparse_import.nombre(s."IDEnreg_Liee")::INTEGER END IS NULL) AS anomalies
UNION ALL
SELECT 'Pieces_Jointes' AS table_hfsql, 'Chemin_Partiel' AS colonne, 'texte de plus de 255 caractères' AS controle, (SELECT count(*) FROM wdparse_import."Pieces_Jointes" s WHERE length(s."Chemin_Partiel") > 255) AS anomalies
UNION ALL
SELECT 'Pieces_Jointes' AS table_hfsql, 'Nom_Fichier' AS colonne, 'texte de plus de 255 caractères' AS controle, (SELECT count(*) FROM wdparse_import."Pieces_Jointes" s WHERE length(s."Nom_Fichier") > 255) AS anomalies
UNION ALL
SELECT 'Pieces_Jointes' AS table_hfsql, 'DateMaj' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."Pieces_Jointes" s WHERE NOT wdparse_import.date_vide(s."DateMaj") AND wdparse_import.horodatage(s."DateMaj") IS NULL) AS anomalies
UNION ALL
SELECT 'Pieces_Jointes' AS table_hfsql, 'Operateur' AS colonne, 'texte de plus de 16 caractères' AS controle, (SELECT count(*) FROM wdparse_import."Pieces_Jointes" s WHERE length(s."Operateur") > 16) AS anomalies
UNION ALL
SELECT 'Pieces_Jointes' AS table_hfsql, 'IDPieces_Jointes' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDPieces_Jointes")::BIGINT AS k1 FROM wdparse_import."Pieces_Jointes" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'SYS_Parametres_Version' AS table_hfsql, 'IDParametres_Version' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SYS_Parametres_Version" s WHERE NOT wdparse_import.vide(s."IDParametres_Version") AND wdparse_import.nombre(s."IDParametres_Version")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_Parametres_Version' AS table_hfsql, 'IDParametres_Version' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."SYS_Parametres_Version" s WHERE wdparse_import.vide(s."IDParametres_Version") AND wdparse_import.nombre(s."IDParametres_Version")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_Parametres_Version' AS table_hfsql, 'Numero_Version_Analyse' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SYS_Parametres_Version" s WHERE NOT wdparse_import.vide(s."Numero_Version_Analyse") AND wdparse_import.nombre(s."Numero_Version_Analyse")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_Parametres_Version' AS table_hfsql, 'Numero_Version_Analyse' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."SYS_Parametres_Version" s WHERE wdparse_import.vide(s."Numero_Version_Analyse") AND CASE WHEN wdparse_import.vide(s."Numero_Version_Analyse") THEN 0 ELSE wdparse_import.nombre(s."Numero_Version_Analyse")::BIGINT END IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_Parametres_Version' AS table_hfsql, 'Numero_Version_Logiciel' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SYS_Parametres_Version" s WHERE length(s."Numero_Version_Logiciel") > 50) AS anomalies
UNION ALL
SELECT 'SYS_Parametres_Version' AS table_hfsql, 'Date_Sauvegarde' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SYS_Parametres_Version" s WHERE NOT wdparse_import.date_vide(s."Date_Sauvegarde") AND wdparse_import.horodatage(s."Date_Sauvegarde") IS NULL) AS anomalies
UNION ALL
SELECT 'SYS_Parametres_Version' AS table_hfsql, 'IDParametres_Version' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDParametres_Version")::BIGINT AS k1 FROM wdparse_import."SYS_Parametres_Version" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'GESTION_GROUPES_UTILISATEURS' AS table_hfsql, 'IDGESTION_GROUPES_UTILISATEURS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."GESTION_GROUPES_UTILISATEURS" s WHERE NOT wdparse_import.vide(s."IDGESTION_GROUPES_UTILISATEURS") AND wdparse_import.nombre(s."IDGESTION_GROUPES_UTILISATEURS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'GESTION_GROUPES_UTILISATEURS' AS table_hfsql, 'IDGESTION_GROUPES_UTILISATEURS' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."GESTION_GROUPES_UTILISATEURS" s WHERE wdparse_import.vide(s."IDGESTION_GROUPES_UTILISATEURS") AND wdparse_import.nombre(s."IDGESTION_GROUPES_UTILISATEURS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'GESTION_GROUPES_UTILISATEURS' AS table_hfsql, 'CodeGroupe' AS colonne, 'texte de plus de 32 caractères' AS controle, (SELECT count(*) FROM wdparse_import."GESTION_GROUPES_UTILISATEURS" s WHERE length(s."CodeGroupe") > 32) AS anomalies
UNION ALL
SELECT 'GESTION_GROUPES_UTILISATEURS' AS table_hfsql, 'Module' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."GESTION_GROUPES_UTILISATEURS" s WHERE NOT wdparse_import.vide(s."Module") AND wdparse_import.nombre(s."Module")::SMALLINT IS NULL) AS anomalies
UNION ALL
SELECT 'GESTION_GROUPES_UTILISATEURS' AS table_hfsql, 'Valide' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."GESTION_GROUPES_UTILISATEURS" s WHERE NOT wdparse_import.vide(s."Valide") AND wdparse_import.booleen(s."Valide") IS NULL) AS anomalies
UNION ALL
SELECT 'GESTION_GROUPES_UTILISATEURS' AS table_hfsql, 'IDGESTION_GROUPES_UTILISATEURS' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDGESTION_GROUPES_UTILISATEURS")::BIGINT AS k1 FROM wdparse_import."GESTION_GROUPES_UTILISATEURS" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'GESTION_GROUPES_UTILISATEURS' AS table_hfsql, 'CodeGroupe, Module' AS colonne, 'doublon (index unique CodeGroupeModule)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT s."CodeGroupe" AS k1, wdparse_import.nombre(s."Module")::SMALLINT AS k2 FROM wdparse_import."GESTION_GROUPES_UTILISATEURS" s) k WHERE k1 IS NOT NULL AND k2 IS NOT NULL GROUP BY k1, k2 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'SOCIETE' AS table_hfsql, 'IdSocieteSoc' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SOCIETE" s WHERE NOT wdparse_import.vide(s."IdSocieteSoc") AND wdparse_import.nombre(s."IdSocieteSoc")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'SOCIETE' AS table_hfsql, 'IdSocieteSoc' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."SOCIETE" s WHERE wdparse_import.vide(s."IdSocieteSoc") AND wdparse_import.nombre(s."IdSocieteSoc")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'SOCIETE' AS table_hfsql, 'Nom' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SOCIETE" s WHERE length(s."Nom") > 50) AS anomalies
UNION ALL
SELECT 'SOCIETE' AS table_hfsql, 'Raison_sociale' AS colonne, 'texte de plus de 100 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SOCIETE" s WHERE length(s."Raison_sociale") > 100) AS anomalies
UNION ALL
SELECT 'SOCIETE' AS table_hfsql, 'Adresse1' AS colonne, 'texte de plus de 100 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SOCIETE" s WHERE length(s."Adresse1") > 100) AS anomalies
UNION ALL
SELECT 'SOCIETE' AS table_hfsql, 'Adresse2' AS colonne, 'texte de plus de 100 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SOCIETE" s WHERE length(s."Adresse2") > 100) AS anomalies
UNION ALL
SELECT 'SOCIETE' AS table_hfsql, 'CodePostal' AS colonne, 'texte de plus de 10 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SOCIETE" s WHERE length(s."CodePostal") > 10) AS anomalies
UNION ALL
SELECT 'SOCIETE' AS table_hfsql, 'Ville' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SOCIETE" s WHERE length(s."Ville") > 50) AS anomalies
UNION ALL
SELECT 'SOCIETE' AS table_hfsql, 'Telephone1' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SOCIETE" s WHERE length(s."Telephone1") > 20) AS anomalies
UNION ALL
SELECT 'SOCIETE' AS table_hfsql, 'Telephone2' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SOCIETE" s WHERE length(s."Telephone2") > 20) AS anomalies
UNION ALL
SELECT 'SOCIETE' AS table_hfsql, 'Telephone3' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SOCIETE" s WHERE length(s."Telephone3") > 20) AS anomalies
UNION ALL
SELECT 'SOCIETE' AS table_hfsql, 'Telecopie' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SOCIETE" s WHERE length(s."Telecopie") > 20) AS anomalies
UNION ALL
SELECT 'SOCIETE' AS table_hfsql, 'AdresseEMail' AS colonne, 'texte de plus de 80 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SOCIETE" s WHERE length(s."AdresseEMail") > 80) AS anomalies
UNION ALL
SELECT 'SOCIETE' AS table_hfsql, 'ADRESSESITE' AS colonne, 'texte de plus de 80 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SOCIETE" s WHERE length(s."ADRESSESITE") > 80) AS anomalies
UNION ALL
SELECT 'SOCIETE' AS table_hfsql, 'DateDerniereMAJ' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SOCIETE" s WHERE NOT wdparse_import.date_vide(s."DateDerniereMAJ") AND wdparse_import.horodatage(s."DateDerniereMAJ") IS NULL) AS anomalies
UNION ALL
SELECT 'SOCIETE' AS table_hfsql, 'RC_SIRET' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SOCIETE" s WHERE length(s."RC_SIRET") > 20) AS anomalies
UNION ALL
SELECT 'SOCIETE' AS table_hfsql, 'CodeAPE' AS colonne, 'texte de plus de 5 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SOCIETE" s WHERE length(s."CodeAPE") > 5) AS anomalies
UNION ALL
SELECT 'SOCIETE' AS table_hfsql, 'NoAgrement' AS colonne, 'texte de plus de 10 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SOCIETE" s WHERE length(s."NoAgrement") > 10) AS anomalies
UNION ALL
SELECT 'SOCIETE' AS table_hfsql, 'NoCVI_EVV' AS colonne, 'texte de plus de 10 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SOCIETE" s WHERE length(s."NoCVI_EVV") > 10) AS anomalies
UNION ALL
SELECT 'SOCIETE' AS table_hfsql, 'NoONIVINS' AS colonne, 'texte de plus de 10 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SOCIETE" s WHERE length(s."NoONIVINS") > 10) AS anomalies
UNION ALL
SELECT 'SOCIETE' AS table_hfsql, 'NoMSA' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SOCIETE" s WHERE length(s."NoMSA") > 20) AS anomalies
UNION ALL
SELECT 'SOCIETE' AS table_hfsql, 'NoCCPMA' AS colonne, 'texte de plus de 7 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SOCIETE" s WHERE length(s."NoCCPMA") > 7) AS anomalies
UNION ALL
SELECT 'SOCIETE' AS table_hfsql, 'President_Nom' AS colonne, 'texte de plus de 40 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SOCIETE" s WHERE length(s."President_Nom") > 40) AS anomalies
UNION ALL
SELECT 'SOCIETE' AS table_hfsql, 'NoSIREN' AS colonne, 'texte de plus de 15 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SOCIETE" s WHERE length(s."NoSIREN") > 15) AS anomalies
UNION ALL
SELECT 'SOCIETE' AS table_hfsql, 'NoEmbouteilleur' AS colonne, 'texte de plus de 6 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SOCIETE" s WHERE length(s."NoEmbouteilleur") > 6) AS anomalies
UNION ALL
SELECT 'SOCIETE' AS table_hfsql, 'CampagneEnCours' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SOCIETE" s WHERE NOT wdparse_import.vide(s."CampagneEnCours") AND wdparse_import.nombre(s."CampagneEnCours")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'SOCIETE' AS table_hfsql, 'NoTVAcommunautaire' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SOCIETE" s WHERE length(s."NoTVAcommunautaire") > 20) AS anomalies
UNION ALL
SELECT 'SOCIETE' AS table_hfsql, 'NoACCISE' AS colonne, 'texte de plus de 15 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SOCIETE" s WHERE length(s."NoACCISE") > 15) AS anomalies
UNION ALL
SELECT 'SOCIETE' AS table_hfsql, 'SocieteArchive' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SOCIETE" s WHERE NOT wdparse_import.vide(s."SocieteArchive") AND wdparse_import.booleen(s."SocieteArchive") IS NULL) AS anomalies
UNION ALL
SELECT 'SOCIETE' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SOCIETE" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'SOCIETE' AS table_hfsql, 'DACAUTRAISON' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SOCIETE" s WHERE length(s."DACAUTRAISON") > 50) AS anomalies
UNION ALL
SELECT 'SOCIETE' AS table_hfsql, 'DACAUTAD1' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SOCIETE" s WHERE length(s."DACAUTAD1") > 50) AS anomalies
UNION ALL
SELECT 'SOCIETE' AS table_hfsql, 'DACAUTAD2' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SOCIETE" s WHERE length(s."DACAUTAD2") > 50) AS anomalies
UNION ALL
SELECT 'SOCIETE' AS table_hfsql, 'DACAUTCP' AS colonne, 'texte de plus de 10 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SOCIETE" s WHERE length(s."DACAUTCP") > 10) AS anomalies
UNION ALL
SELECT 'SOCIETE' AS table_hfsql, 'DACAUTVILLE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SOCIETE" s WHERE length(s."DACAUTVILLE") > 50) AS anomalies
UNION ALL
SELECT 'SOCIETE' AS table_hfsql, 'DACORGANISATEURTRANSPORT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SOCIETE" s WHERE NOT wdparse_import.vide(s."DACORGANISATEURTRANSPORT") AND wdparse_import.nombre(s."DACORGANISATEURTRANSPORT")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'SOCIETE' AS table_hfsql, 'DACREFBURDEPART' AS colonne, 'texte de plus de 8 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SOCIETE" s WHERE length(s."DACREFBURDEPART") > 8) AS anomalies
UNION ALL
SELECT 'SOCIETE' AS table_hfsql, 'LIEU_SERVICE_IMPOTS' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SOCIETE" s WHERE length(s."LIEU_SERVICE_IMPOTS") > 50) AS anomalies
UNION ALL
SELECT 'SOCIETE' AS table_hfsql, 'IdSocieteSoc' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IdSocieteSoc")::BIGINT AS k1 FROM wdparse_import."SOCIETE" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'SOCIETE' AS table_hfsql, 'Nom' AS colonne, 'doublon (contrainte unique)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT s."Nom" AS k1 FROM wdparse_import."SOCIETE" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'ZCODESPOSTAUX' AS table_hfsql, 'IDZCODESPOSTAUX' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ZCODESPOSTAUX" s WHERE NOT wdparse_import.vide(s."IDZCODESPOSTAUX") AND wdparse_import.nombre(s."IDZCODESPOSTAUX")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'ZCODESPOSTAUX' AS table_hfsql, 'IDZCODESPOSTAUX' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."ZCODESPOSTAUX" s WHERE wdparse_import.vide(s."IDZCODESPOSTAUX") AND wdparse_import.nombre(s."IDZCODESPOSTAUX")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'ZCODESPOSTAUX' AS table_hfsql, 'CodePostal' AS colonne, 'texte de plus de 10 caractères' AS controle, (SELECT count(*) FROM wdparse_import."ZCODESPOSTAUX" s WHERE length(s."CodePostal") > 10) AS anomalies
UNION ALL
SELECT 'ZCODESPOSTAUX' AS table_hfsql, 'Ville' AS colonne, 'texte de plus de 32 caractères' AS controle, (SELECT count(*) FROM wdparse_import."ZCODESPOSTAUX" s WHERE length(s."Ville") > 32) AS anomalies
UNION ALL
SELECT 'ZCODESPOSTAUX' AS table_hfsql, 'Département' AS colonne, 'texte de plus de 2 caractères' AS controle, (SELECT count(*) FROM wdparse_import."ZCODESPOSTAUX" s WHERE length(s."Département") > 2) AS anomalies
UNION ALL
SELECT 'ZCODESPOSTAUX' AS table_hfsql, 'Region' AS colonne, 'texte de plus de 2 caractères' AS controle, (SELECT count(*) FROM wdparse_import."ZCODESPOSTAUX" s WHERE length(s."Region") > 2) AS anomalies
UNION ALL
SELECT 'ZCODESPOSTAUX' AS table_hfsql, 'Commune' AS colonne, 'texte de plus de 3 caractères' AS controle, (SELECT count(*) FROM wdparse_import."ZCODESPOSTAUX" s WHERE length(s."Commune") > 3) AS anomalies
UNION ALL
SELECT 'ZCODESPOSTAUX' AS table_hfsql, 'Arrondissement' AS colonne, 'texte de plus de 2 caractères' AS controle, (SELECT count(*) FROM wdparse_import."ZCODESPOSTAUX" s WHERE length(s."Arrondissement") > 2) AS anomalies
UNION ALL
SELECT 'ZCODESPOSTAUX' AS table_hfsql, 'Canton' AS colonne, 'texte de plus de 2 caractères' AS controle, (SELECT count(*) FROM wdparse_import."ZCODESPOSTAUX" s WHERE length(s."Canton") > 2) AS anomalies
UNION ALL
SELECT 'ZCODESPOSTAUX' AS table_hfsql, 'ChefLieu' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ZCODESPOSTAUX" s WHERE NOT wdparse_import.vide(s."ChefLieu") AND wdparse_import.nombre(s."ChefLieu")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'ZCODESPOSTAUX' AS table_hfsql, 'CDC' AS colonne, 'texte de plus de 2 caractères' AS controle, (SELECT count(*) FROM wdparse_import."ZCODESPOSTAUX" s WHERE length(s."CDC") > 2) AS anomalies
UNION ALL
SELECT 'ZCODESPOSTAUX' AS table_hfsql, 'FlagCommune' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ZCODESPOSTAUX" s WHERE NOT wdparse_import.vide(s."FlagCommune") AND wdparse_import.booleen(s."FlagCommune") IS NULL) AS anomalies
UNION ALL
SELECT 'ZCODESPOSTAUX' AS table_hfsql, 'IDZCODESPOSTAUX' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDZCODESPOSTAUX")::BIGINT AS k1 FROM wdparse_import."ZCODESPOSTAUX" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'ZCODESPOSTAUX' AS table_hfsql, 'CodePostal, Ville' AS colonne, 'doublon (index unique CodePostalVille)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT s."CodePostal" AS k1, s."Ville" AS k2 FROM wdparse_import."ZCODESPOSTAUX" s) k WHERE k1 IS NOT NULL AND k2 IS NOT NULL GROUP BY k1, k2 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'LIEN_INTERNET' AS table_hfsql, 'IDLIEN_INTERNET' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."LIEN_INTERNET" s WHERE NOT wdparse_import.vide(s."IDLIEN_INTERNET") AND wdparse_import.nombre(s."IDLIEN_INTERNET")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'LIEN_INTERNET' AS table_hfsql, 'IDLIEN_INTERNET' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."LIEN_INTERNET" s WHERE wdparse_import.vide(s."IDLIEN_INTERNET") AND wdparse_import.nombre(s."IDLIEN_INTERNET")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'LIEN_INTERNET' AS table_hfsql, 'IDTypeLien' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."LIEN_INTERNET" s WHERE NOT wdparse_import.vide(s."IDTypeLien") AND wdparse_import.nombre(s."IDTypeLien")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'LIEN_INTERNET' AS table_hfsql, 'Libelle_TypeLien' AS colonne, 'texte de plus de 10 caractères' AS controle, (SELECT count(*) FROM wdparse_import."LIEN_INTERNET" s WHERE length(s."Libelle_TypeLien") > 10) AS anomalies
UNION ALL
SELECT 'LIEN_INTERNET' AS table_hfsql, 'Famille' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."LIEN_INTERNET" s WHERE length(s."Famille") > 50) AS anomalies
UNION ALL
SELECT 'LIEN_INTERNET' AS table_hfsql, 'Designation' AS colonne, 'texte de plus de 40 caractères' AS controle, (SELECT count(*) FROM wdparse_import."LIEN_INTERNET" s WHERE length(s."Designation") > 40) AS anomalies
UNION ALL
SELECT 'LIEN_INTERNET' AS table_hfsql, 'Adresse' AS colonne, 'texte de plus de 100 caractères' AS controle, (SELECT count(*) FROM wdparse_import."LIEN_INTERNET" s WHERE length(s."Adresse") > 100) AS anomalies
UNION ALL
SELECT 'LIEN_INTERNET' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."LIEN_INTERNET" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'LIEN_INTERNET' AS table_hfsql, 'IDLIEN_INTERNET' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDLIEN_INTERNET")::BIGINT AS k1 FROM wdparse_import."LIEN_INTERNET" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'LIEN_INTERNET' AS table_hfsql, 'Designation' AS colonne, 'doublon (contrainte unique)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT s."Designation" AS k1 FROM wdparse_import."LIEN_INTERNET" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'LIEN_INTERNET' AS table_hfsql, 'Adresse' AS colonne, 'doublon (contrainte unique)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT s."Adresse" AS k1 FROM wdparse_import."LIEN_INTERNET" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'SITES_DISTILLERIES' AS table_hfsql, 'IDSITES_DISTILLERIES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SITES_DISTILLERIES" s WHERE NOT wdparse_import.vide(s."IDSITES_DISTILLERIES") AND wdparse_import.nombre(s."IDSITES_DISTILLERIES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'SITES_DISTILLERIES' AS table_hfsql, 'IDSITES_DISTILLERIES' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."SITES_DISTILLERIES" s WHERE wdparse_import.vide(s."IDSITES_DISTILLERIES") AND wdparse_import.nombre(s."IDSITES_DISTILLERIES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'SITES_DISTILLERIES' AS table_hfsql, 'CODE_SITE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SITES_DISTILLERIES" s WHERE length(s."CODE_SITE") > 20) AS anomalies
UNION ALL
SELECT 'SITES_DISTILLERIES' AS table_hfsql, 'LIBELLE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SITES_DISTILLERIES" s WHERE length(s."LIBELLE") > 50) AS anomalies
UNION ALL
SELECT 'SITES_DISTILLERIES' AS table_hfsql, 'CODE_APPORT' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SITES_DISTILLERIES" s WHERE length(s."CODE_APPORT") > 20) AS anomalies
UNION ALL
SELECT 'SITES_DISTILLERIES' AS table_hfsql, 'NOM_SITE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SITES_DISTILLERIES" s WHERE length(s."NOM_SITE") > 50) AS anomalies
UNION ALL
SELECT 'SITES_DISTILLERIES' AS table_hfsql, 'ADRESSE1' AS colonne, 'texte de plus de 100 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SITES_DISTILLERIES" s WHERE length(s."ADRESSE1") > 100) AS anomalies
UNION ALL
SELECT 'SITES_DISTILLERIES' AS table_hfsql, 'ADRESSE2' AS colonne, 'texte de plus de 100 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SITES_DISTILLERIES" s WHERE length(s."ADRESSE2") > 100) AS anomalies
UNION ALL
SELECT 'SITES_DISTILLERIES' AS table_hfsql, 'CODEPOSTAL' AS colonne, 'texte de plus de 10 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SITES_DISTILLERIES" s WHERE length(s."CODEPOSTAL") > 10) AS anomalies
UNION ALL
SELECT 'SITES_DISTILLERIES' AS table_hfsql, 'VILLE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SITES_DISTILLERIES" s WHERE length(s."VILLE") > 50) AS anomalies
UNION ALL
SELECT 'SITES_DISTILLERIES' AS table_hfsql, 'TELEPHONE1' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SITES_DISTILLERIES" s WHERE length(s."TELEPHONE1") > 20) AS anomalies
UNION ALL
SELECT 'SITES_DISTILLERIES' AS table_hfsql, 'TELEPHONE2' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SITES_DISTILLERIES" s WHERE length(s."TELEPHONE2") > 20) AS anomalies
UNION ALL
SELECT 'SITES_DISTILLERIES' AS table_hfsql, 'TELEPHONEPORTABLE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SITES_DISTILLERIES" s WHERE length(s."TELEPHONEPORTABLE") > 20) AS anomalies
UNION ALL
SELECT 'SITES_DISTILLERIES' AS table_hfsql, 'TELECOPIE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SITES_DISTILLERIES" s WHERE length(s."TELECOPIE") > 20) AS anomalies
UNION ALL
SELECT 'SITES_DISTILLERIES' AS table_hfsql, 'ADRESSEEMAIL' AS colonne, 'texte de plus de 80 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SITES_DISTILLERIES" s WHERE length(s."ADRESSEEMAIL") > 80) AS anomalies
UNION ALL
SELECT 'SITES_DISTILLERIES' AS table_hfsql, 'ADRESSESITE' AS colonne, 'texte de plus de 80 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SITES_DISTILLERIES" s WHERE length(s."ADRESSESITE") > 80) AS anomalies
UNION ALL
SELECT 'SITES_DISTILLERIES' AS table_hfsql, 'CodeFRAgrimer' AS colonne, 'texte de plus de 6 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SITES_DISTILLERIES" s WHERE length(s."CodeFRAgrimer") > 6) AS anomalies
UNION ALL
SELECT 'SITES_DISTILLERIES' AS table_hfsql, 'GRPFRAgrimer' AS colonne, 'texte de plus de 6 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SITES_DISTILLERIES" s WHERE length(s."GRPFRAgrimer") > 6) AS anomalies
UNION ALL
SELECT 'SITES_DISTILLERIES' AS table_hfsql, 'INSE' AS colonne, 'texte de plus de 14 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SITES_DISTILLERIES" s WHERE length(s."INSE") > 14) AS anomalies
UNION ALL
SELECT 'SITES_DISTILLERIES' AS table_hfsql, 'APE' AS colonne, 'texte de plus de 4 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SITES_DISTILLERIES" s WHERE length(s."APE") > 4) AS anomalies
UNION ALL
SELECT 'SITES_DISTILLERIES' AS table_hfsql, 'PPMCVI' AS colonne, 'texte de plus de 15 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SITES_DISTILLERIES" s WHERE length(s."PPMCVI") > 15) AS anomalies
UNION ALL
SELECT 'SITES_DISTILLERIES' AS table_hfsql, 'NUM_ACCISE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SITES_DISTILLERIES" s WHERE length(s."NUM_ACCISE") > 20) AS anomalies
UNION ALL
SELECT 'SITES_DISTILLERIES' AS table_hfsql, 'NUM_TVA' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SITES_DISTILLERIES" s WHERE length(s."NUM_TVA") > 20) AS anomalies
UNION ALL
SELECT 'SITES_DISTILLERIES' AS table_hfsql, 'NUM_SIRET' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SITES_DISTILLERIES" s WHERE length(s."NUM_SIRET") > 20) AS anomalies
UNION ALL
SELECT 'SITES_DISTILLERIES' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SITES_DISTILLERIES" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'SITES_DISTILLERIES' AS table_hfsql, 'IDDISTILLERIE_APPORTEUSE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SITES_DISTILLERIES" s WHERE NOT wdparse_import.vide(s."IDDISTILLERIE_APPORTEUSE") AND wdparse_import.nombre(s."IDDISTILLERIE_APPORTEUSE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'SITES_DISTILLERIES' AS table_hfsql, 'GENERATION_RELOGEMENT_ENTREE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SITES_DISTILLERIES" s WHERE NOT wdparse_import.vide(s."GENERATION_RELOGEMENT_ENTREE") AND wdparse_import.booleen(s."GENERATION_RELOGEMENT_ENTREE") IS NULL) AS anomalies
UNION ALL
SELECT 'SITES_DISTILLERIES' AS table_hfsql, 'IDVITI_RECETTES_DOUANES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SITES_DISTILLERIES" s WHERE NOT wdparse_import.vide(s."IDVITI_RECETTES_DOUANES") AND wdparse_import.nombre(s."IDVITI_RECETTES_DOUANES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'SITES_DISTILLERIES' AS table_hfsql, 'IDBANQUES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SITES_DISTILLERIES" s WHERE NOT wdparse_import.vide(s."IDBANQUES") AND wdparse_import.nombre(s."IDBANQUES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'SITES_DISTILLERIES' AS table_hfsql, 'IDSITES_DISTILLERIES' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDSITES_DISTILLERIES")::BIGINT AS k1 FROM wdparse_import."SITES_DISTILLERIES" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'SITES_DISTILLERIES' AS table_hfsql, 'CODE_SITE' AS colonne, 'doublon (contrainte unique)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT s."CODE_SITE" AS k1 FROM wdparse_import."SITES_DISTILLERIES" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'SOUS_ENTREPOSITAIRES' AS table_hfsql, 'IDSOUS_ENTREPOSITAIRES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SOUS_ENTREPOSITAIRES" s WHERE NOT wdparse_import.vide(s."IDSOUS_ENTREPOSITAIRES") AND wdparse_import.nombre(s."IDSOUS_ENTREPOSITAIRES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'SOUS_ENTREPOSITAIRES' AS table_hfsql, 'IDSOUS_ENTREPOSITAIRES' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."SOUS_ENTREPOSITAIRES" s WHERE wdparse_import.vide(s."IDSOUS_ENTREPOSITAIRES") AND wdparse_import.nombre(s."IDSOUS_ENTREPOSITAIRES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'SOUS_ENTREPOSITAIRES' AS table_hfsql, 'IDSITES_DISTILLERIES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SOUS_ENTREPOSITAIRES" s WHERE NOT wdparse_import.vide(s."IDSITES_DISTILLERIES") AND wdparse_import.nombre(s."IDSITES_DISTILLERIES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'SOUS_ENTREPOSITAIRES' AS table_hfsql, 'CODE_SOUS_ENTREPOSITAIRE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SOUS_ENTREPOSITAIRES" s WHERE length(s."CODE_SOUS_ENTREPOSITAIRE") > 20) AS anomalies
UNION ALL
SELECT 'SOUS_ENTREPOSITAIRES' AS table_hfsql, 'LIBELLE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SOUS_ENTREPOSITAIRES" s WHERE length(s."LIBELLE") > 50) AS anomalies
UNION ALL
SELECT 'SOUS_ENTREPOSITAIRES' AS table_hfsql, 'NUM_ACCISE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SOUS_ENTREPOSITAIRES" s WHERE length(s."NUM_ACCISE") > 20) AS anomalies
UNION ALL
SELECT 'SOUS_ENTREPOSITAIRES' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SOUS_ENTREPOSITAIRES" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'SOUS_ENTREPOSITAIRES' AS table_hfsql, 'CodeFRAgrimer' AS colonne, 'texte de plus de 6 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SOUS_ENTREPOSITAIRES" s WHERE length(s."CodeFRAgrimer") > 6) AS anomalies
UNION ALL
SELECT 'SOUS_ENTREPOSITAIRES' AS table_hfsql, 'IDSOUS_ENTREPOSITAIRES' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDSOUS_ENTREPOSITAIRES")::BIGINT AS k1 FROM wdparse_import."SOUS_ENTREPOSITAIRES" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'SOUS_ENTREPOSITAIRES' AS table_hfsql, 'IDSITES_DISTILLERIES, CODE_SOUS_ENTREPOSITAIRE' AS colonne, 'doublon (index unique IDSITES_DISTILLERIESCODE_SOUS_ENTREPOSITAIRE)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT nullif(wdparse_import.nombre(s."IDSITES_DISTILLERIES"), 0)::BIGINT AS k1, s."CODE_SOUS_ENTREPOSITAIRE" AS k2 FROM wdparse_import."SOUS_ENTREPOSITAIRES" s) k WHERE k1 IS NOT NULL AND k2 IS NOT NULL GROUP BY k1, k2 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'TYPES_DROITS' AS table_hfsql, 'IDTYPES_DROITS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."TYPES_DROITS" s WHERE NOT wdparse_import.vide(s."IDTYPES_DROITS") AND wdparse_import.nombre(s."IDTYPES_DROITS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'TYPES_DROITS' AS table_hfsql, 'IDTYPES_DROITS' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."TYPES_DROITS" s WHERE wdparse_import.vide(s."IDTYPES_DROITS") AND wdparse_import.nombre(s."IDTYPES_DROITS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'TYPES_DROITS' AS table_hfsql, 'CODE_TYPE_DROIT' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."TYPES_DROITS" s WHERE length(s."CODE_TYPE_DROIT") > 20) AS anomalies
UNION ALL
SELECT 'TYPES_DROITS' AS table_hfsql, 'LIBELLE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."TYPES_DROITS" s WHERE length(s."LIBELLE") > 50) AS anomalies
UNION ALL
SELECT 'TYPES_DROITS' AS table_hfsql, 'DROIT_CIRCULATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."TYPES_DROITS" s WHERE NOT wdparse_import.vide(s."DROIT_CIRCULATION") AND wdparse_import.nombre(s."DROIT_CIRCULATION")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'TYPES_DROITS' AS table_hfsql, 'DROIT_SECU' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."TYPES_DROITS" s WHERE NOT wdparse_import.vide(s."DROIT_SECU") AND wdparse_import.nombre(s."DROIT_SECU")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'TYPES_DROITS' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."TYPES_DROITS" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'TYPES_DROITS' AS table_hfsql, 'IDTYPES_DROITS' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDTYPES_DROITS")::BIGINT AS k1 FROM wdparse_import."TYPES_DROITS" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'TYPES_DROITS' AS table_hfsql, 'CODE_TYPE_DROIT' AS colonne, 'doublon (contrainte unique)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT s."CODE_TYPE_DROIT" AS k1 FROM wdparse_import."TYPES_DROITS" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'PRODUITS_DOUANES' AS table_hfsql, 'IDPRODUITS_DOUANES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS_DOUANES" s WHERE NOT wdparse_import.vide(s."IDPRODUITS_DOUANES") AND wdparse_import.nombre(s."IDPRODUITS_DOUANES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'PRODUITS_DOUANES' AS table_hfsql, 'IDPRODUITS_DOUANES' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS_DOUANES" s WHERE wdparse_import.vide(s."IDPRODUITS_DOUANES") AND wdparse_import.nombre(s."IDPRODUITS_DOUANES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'PRODUITS_DOUANES' AS table_hfsql, 'CODE_PRODUIT_DOUANE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS_DOUANES" s WHERE length(s."CODE_PRODUIT_DOUANE") > 20) AS anomalies
UNION ALL
SELECT 'PRODUITS_DOUANES' AS table_hfsql, 'LIBELLE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS_DOUANES" s WHERE length(s."LIBELLE") > 50) AS anomalies
UNION ALL
SELECT 'PRODUITS_DOUANES' AS table_hfsql, 'ID_CATEGORIE_PRODUIT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS_DOUANES" s WHERE NOT wdparse_import.vide(s."ID_CATEGORIE_PRODUIT") AND wdparse_import.nombre(s."ID_CATEGORIE_PRODUIT")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'PRODUITS_DOUANES' AS table_hfsql, 'CODE_PRODOUANE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS_DOUANES" s WHERE length(s."CODE_PRODOUANE") > 20) AS anomalies
UNION ALL
SELECT 'PRODUITS_DOUANES' AS table_hfsql, 'IDTYPES_DROITS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS_DOUANES" s WHERE NOT wdparse_import.vide(s."IDTYPES_DROITS") AND wdparse_import.nombre(s."IDTYPES_DROITS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'PRODUITS_DOUANES' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS_DOUANES" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'PRODUITS_DOUANES' AS table_hfsql, 'IDFAMILLES_PRODUITS_DOUANES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS_DOUANES" s WHERE NOT wdparse_import.vide(s."IDFAMILLES_PRODUITS_DOUANES") AND wdparse_import.nombre(s."IDFAMILLES_PRODUITS_DOUANES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'PRODUITS_DOUANES' AS table_hfsql, 'DEGRE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS_DOUANES" s WHERE NOT wdparse_import.vide(s."DEGRE") AND wdparse_import.nombre(s."DEGRE")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'PRODUITS_DOUANES' AS table_hfsql, 'IDPRODUITS_DOUANES' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDPRODUITS_DOUANES")::BIGINT AS k1 FROM wdparse_import."PRODUITS_DOUANES" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'PRODUITS_DOUANES' AS table_hfsql, 'CODE_PRODUIT_DOUANE' AS colonne, 'doublon (contrainte unique)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT s."CODE_PRODUIT_DOUANE" AS k1 FROM wdparse_import."PRODUITS_DOUANES" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'FAMILLES_PRODUITS' AS table_hfsql, 'IDFAMILLES_PRODUITS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."FAMILLES_PRODUITS" s WHERE NOT wdparse_import.vide(s."IDFAMILLES_PRODUITS") AND wdparse_import.nombre(s."IDFAMILLES_PRODUITS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'FAMILLES_PRODUITS' AS table_hfsql, 'IDFAMILLES_PRODUITS' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."FAMILLES_PRODUITS" s WHERE wdparse_import.vide(s."IDFAMILLES_PRODUITS") AND wdparse_import.nombre(s."IDFAMILLES_PRODUITS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'FAMILLES_PRODUITS' AS table_hfsql, 'CODE_FAMILLE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."FAMILLES_PRODUITS" s WHERE length(s."CODE_FAMILLE") > 20) AS anomalies
UNION ALL
SELECT 'FAMILLES_PRODUITS' AS table_hfsql, 'LIBELLE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."FAMILLES_PRODUITS" s WHERE length(s."LIBELLE") > 50) AS anomalies
UNION ALL
SELECT 'FAMILLES_PRODUITS' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."FAMILLES_PRODUITS" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'FAMILLES_PRODUITS' AS table_hfsql, 'IDFAMILLES_PRODUITS' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDFAMILLES_PRODUITS")::BIGINT AS k1 FROM wdparse_import."FAMILLES_PRODUITS" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'FAMILLES_PRODUITS' AS table_hfsql, 'CODE_FAMILLE' AS colonne, 'doublon (contrainte unique)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT s."CODE_FAMILLE" AS k1 FROM wdparse_import."FAMILLES_PRODUITS" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'UNITES_STOCKAGES' AS table_hfsql, 'IDUNITES_STOCKAGES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."UNITES_STOCKAGES" s WHERE NOT wdparse_import.vide(s."IDUNITES_STOCKAGES") AND wdparse_import.nombre(s."IDUNITES_STOCKAGES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'UNITES_STOCKAGES' AS table_hfsql, 'IDUNITES_STOCKAGES' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."UNITES_STOCKAGES" s WHERE wdparse_import.vide(s."IDUNITES_STOCKAGES") AND wdparse_import.nombre(s."IDUNITES_STOCKAGES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'UNITES_STOCKAGES' AS table_hfsql, 'CODE_UNITE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."UNITES_STOCKAGES" s WHERE length(s."CODE_UNITE") > 20) AS anomalies
UNION ALL
SELECT 'UNITES_STOCKAGES' AS table_hfsql, 'LIBELLE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."UNITES_STOCKAGES" s WHERE length(s."LIBELLE") > 50) AS anomalies
UNION ALL
SELECT 'UNITES_STOCKAGES' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."UNITES_STOCKAGES" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'UNITES_STOCKAGES' AS table_hfsql, 'IDUNITES_STOCKAGES' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDUNITES_STOCKAGES")::BIGINT AS k1 FROM wdparse_import."UNITES_STOCKAGES" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'UNITES_STOCKAGES' AS table_hfsql, 'CODE_UNITE' AS colonne, 'doublon (contrainte unique)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT s."CODE_UNITE" AS k1 FROM wdparse_import."UNITES_STOCKAGES" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'PRODUITS' AS table_hfsql, 'IDPRODUITS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS" s WHERE NOT wdparse_import.vide(s."IDPRODUITS") AND wdparse_import.nombre(s."IDPRODUITS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'PRODUITS' AS table_hfsql, 'IDPRODUITS' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS" s WHERE wdparse_import.vide(s."IDPRODUITS") AND wdparse_import.nombre(s."IDPRODUITS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'PRODUITS' AS table_hfsql, 'CODE_PRODUIT' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS" s WHERE length(s."CODE_PRODUIT") > 20) AS anomalies
UNION ALL
SELECT 'PRODUITS' AS table_hfsql, 'LIBELLE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS" s WHERE length(s."LIBELLE") > 50) AS anomalies
UNION ALL
SELECT 'PRODUITS' AS table_hfsql, 'IDPRODUITS_DOUANES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS" s WHERE NOT wdparse_import.vide(s."IDPRODUITS_DOUANES") AND wdparse_import.nombre(s."IDPRODUITS_DOUANES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'PRODUITS' AS table_hfsql, 'IDUNITES_STOCKAGES_1' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS" s WHERE NOT wdparse_import.vide(s."IDUNITES_STOCKAGES_1") AND wdparse_import.nombre(s."IDUNITES_STOCKAGES_1")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'PRODUITS' AS table_hfsql, 'IDUNITES_STOCKAGES_2' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS" s WHERE NOT wdparse_import.vide(s."IDUNITES_STOCKAGES_2") AND wdparse_import.nombre(s."IDUNITES_STOCKAGES_2")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'PRODUITS' AS table_hfsql, 'IDFAMILLES_PRODUITS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS" s WHERE NOT wdparse_import.vide(s."IDFAMILLES_PRODUITS") AND wdparse_import.nombre(s."IDFAMILLES_PRODUITS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'PRODUITS' AS table_hfsql, 'CODE_APPORT' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS" s WHERE length(s."CODE_APPORT") > 20) AS anomalies
UNION ALL
SELECT 'PRODUITS' AS table_hfsql, 'CAPACITE_BOUTEILLE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS" s WHERE NOT wdparse_import.vide(s."CAPACITE_BOUTEILLE") AND wdparse_import.nombre(s."CAPACITE_BOUTEILLE")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'PRODUITS' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'PRODUITS' AS table_hfsql, 'DEGRE_MIN' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS" s WHERE NOT wdparse_import.vide(s."DEGRE_MIN") AND wdparse_import.nombre(s."DEGRE_MIN")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'PRODUITS' AS table_hfsql, 'DEGRE_MAX' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS" s WHERE NOT wdparse_import.vide(s."DEGRE_MAX") AND wdparse_import.nombre(s."DEGRE_MAX")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'PRODUITS' AS table_hfsql, 'DEGRE_BOUTEILLE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS" s WHERE NOT wdparse_import.vide(s."DEGRE_BOUTEILLE") AND wdparse_import.nombre(s."DEGRE_BOUTEILLE")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'PRODUITS' AS table_hfsql, 'TypeMLV' AS colonne, 'texte de plus de 1 caractères' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS" s WHERE length(s."TypeMLV") > 1) AS anomalies
UNION ALL
SELECT 'PRODUITS' AS table_hfsql, 'IDPRODUITS_PAIEMENT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS" s WHERE NOT wdparse_import.vide(s."IDPRODUITS_PAIEMENT") AND wdparse_import.nombre(s."IDPRODUITS_PAIEMENT")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'PRODUITS' AS table_hfsql, 'CONDITIONNEMENT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS" s WHERE NOT wdparse_import.vide(s."CONDITIONNEMENT") AND wdparse_import.nombre(s."CONDITIONNEMENT")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'PRODUITS' AS table_hfsql, 'FISCALISE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS" s WHERE NOT wdparse_import.vide(s."FISCALISE") AND wdparse_import.booleen(s."FISCALISE") IS NULL) AS anomalies
UNION ALL
SELECT 'PRODUITS' AS table_hfsql, 'POIDSBRUT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS" s WHERE NOT wdparse_import.vide(s."POIDSBRUT") AND wdparse_import.nombre(s."POIDSBRUT")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'PRODUITS' AS table_hfsql, 'POIDSNET' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS" s WHERE NOT wdparse_import.vide(s."POIDSNET") AND wdparse_import.nombre(s."POIDSNET")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'PRODUITS' AS table_hfsql, 'IDTYPEPRODUITPRODOUANE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS" s WHERE NOT wdparse_import.vide(s."IDTYPEPRODUITPRODOUANE") AND wdparse_import.nombre(s."IDTYPEPRODUITPRODOUANE")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'PRODUITS' AS table_hfsql, 'IDCATEGORIEPRODUITPRODOUANE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS" s WHERE NOT wdparse_import.vide(s."IDCATEGORIEPRODUITPRODOUANE") AND wdparse_import.nombre(s."IDCATEGORIEPRODUITPRODOUANE")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'PRODUITS' AS table_hfsql, 'IDNOMENCLATURE_CEE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS" s WHERE NOT wdparse_import.vide(s."IDNOMENCLATURE_CEE") AND wdparse_import.nombre(s."IDNOMENCLATURE_CEE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'PRODUITS' AS table_hfsql, 'IDZONE_VITICOLE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS" s WHERE NOT wdparse_import.vide(s."IDZONE_VITICOLE") AND wdparse_import.nombre(s."IDZONE_VITICOLE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'PRODUITS' AS table_hfsql, 'DESCRIPTION_COMMERCIALE' AS colonne, 'texte de plus de 200 caractères' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS" s WHERE length(s."DESCRIPTION_COMMERCIALE") > 200) AS anomalies
UNION ALL
SELECT 'PRODUITS' AS table_hfsql, 'MARQUE_COMMERCIALE' AS colonne, 'texte de plus de 200 caractères' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS" s WHERE length(s."MARQUE_COMMERCIALE") > 200) AS anomalies
UNION ALL
SELECT 'PRODUITS' AS table_hfsql, 'IDPRODUITS_STOCK' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS" s WHERE NOT wdparse_import.vide(s."IDPRODUITS_STOCK") AND wdparse_import.nombre(s."IDPRODUITS_STOCK")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'PRODUITS' AS table_hfsql, 'EXPORT_SORTIE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS" s WHERE NOT wdparse_import.vide(s."EXPORT_SORTIE") AND wdparse_import.booleen(s."EXPORT_SORTIE") IS NULL) AS anomalies
UNION ALL
SELECT 'PRODUITS' AS table_hfsql, 'EXPORT_LIBELLE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS" s WHERE length(s."EXPORT_LIBELLE") > 50) AS anomalies
UNION ALL
SELECT 'PRODUITS' AS table_hfsql, 'ESTINACTIF' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS" s WHERE NOT wdparse_import.vide(s."ESTINACTIF") AND wdparse_import.booleen(s."ESTINACTIF") IS NULL) AS anomalies
UNION ALL
SELECT 'PRODUITS' AS table_hfsql, 'IDPRODUITS' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDPRODUITS")::BIGINT AS k1 FROM wdparse_import."PRODUITS" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'PRODUITS' AS table_hfsql, 'CODE_PRODUIT' AS colonne, 'doublon (contrainte unique)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT s."CODE_PRODUIT" AS k1 FROM wdparse_import."PRODUITS" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'COMPTEURS_ALCOOL' AS table_hfsql, 'IDCOMPTEURS_ALCOOL' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."COMPTEURS_ALCOOL" s WHERE NOT wdparse_import.vide(s."IDCOMPTEURS_ALCOOL") AND wdparse_import.nombre(s."IDCOMPTEURS_ALCOOL")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'COMPTEURS_ALCOOL' AS table_hfsql, 'IDCOMPTEURS_ALCOOL' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."COMPTEURS_ALCOOL" s WHERE wdparse_import.vide(s."IDCOMPTEURS_ALCOOL") AND wdparse_import.nombre(s."IDCOMPTEURS_ALCOOL")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'COMPTEURS_ALCOOL' AS table_hfsql, 'IDSITES_DISTILLERIES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."COMPTEURS_ALCOOL" s WHERE NOT wdparse_import.vide(s."IDSITES_DISTILLERIES") AND wdparse_import.nombre(s."IDSITES_DISTILLERIES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'COMPTEURS_ALCOOL' AS table_hfsql, 'NUM_COMPTEUR' AS colonne, 'texte de plus de 10 caractères' AS controle, (SELECT count(*) FROM wdparse_import."COMPTEURS_ALCOOL" s WHERE length(s."NUM_COMPTEUR") > 10) AS anomalies
UNION ALL
SELECT 'COMPTEURS_ALCOOL' AS table_hfsql, 'INDEX_VOLUME' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."COMPTEURS_ALCOOL" s WHERE NOT wdparse_import.vide(s."INDEX_VOLUME") AND wdparse_import.nombre(s."INDEX_VOLUME")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'COMPTEURS_ALCOOL' AS table_hfsql, 'INDEX_ALCOOL' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."COMPTEURS_ALCOOL" s WHERE NOT wdparse_import.vide(s."INDEX_ALCOOL") AND wdparse_import.nombre(s."INDEX_ALCOOL")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'COMPTEURS_ALCOOL' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."COMPTEURS_ALCOOL" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'COMPTEURS_ALCOOL' AS table_hfsql, 'PRCT_FREINTE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."COMPTEURS_ALCOOL" s WHERE NOT wdparse_import.vide(s."PRCT_FREINTE") AND wdparse_import.nombre(s."PRCT_FREINTE")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'COMPTEURS_ALCOOL' AS table_hfsql, 'IDCOMPTEURS_ALCOOL' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDCOMPTEURS_ALCOOL")::BIGINT AS k1 FROM wdparse_import."COMPTEURS_ALCOOL" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'COMPTEURS_ALCOOL' AS table_hfsql, 'IDSITES_DISTILLERIES, NUM_COMPTEUR' AS colonne, 'doublon (index unique IDSITES_DISTILLERIESNUM_COMPTEUR)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT nullif(wdparse_import.nombre(s."IDSITES_DISTILLERIES"), 0)::BIGINT AS k1, s."NUM_COMPTEUR" AS k2 FROM wdparse_import."COMPTEURS_ALCOOL" s) k WHERE k1 IS NOT NULL AND k2 IS NOT NULL GROUP BY k1, k2 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'IDOPERATIONS_ENTETES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE NOT wdparse_import.vide(s."IDOPERATIONS_ENTETES") AND wdparse_import.nombre(s."IDOPERATIONS_ENTETES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'IDOPERATIONS_ENTETES' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE wdparse_import.vide(s."IDOPERATIONS_ENTETES") AND wdparse_import.nombre(s."IDOPERATIONS_ENTETES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'NUM_OPERATION' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE length(s."NUM_OPERATION") > 20) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'AAAAMM' AS colonne, 'texte de plus de 6 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE length(s."AAAAMM") > 6) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'CAMPAGNE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE NOT wdparse_import.vide(s."CAMPAGNE") AND wdparse_import.nombre(s."CAMPAGNE")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'DATE_MVT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE NOT wdparse_import.date_vide(s."DATE_MVT") AND wdparse_import.horodatage(s."DATE_MVT") IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'LIBELLE_OPERATION' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE length(s."LIBELLE_OPERATION") > 50) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'IDTYPE_OPERATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE NOT wdparse_import.vide(s."IDTYPE_OPERATION") AND wdparse_import.nombre(s."IDTYPE_OPERATION")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'CODE_TYPE_MOUVEMENT' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE length(s."CODE_TYPE_MOUVEMENT") > 20) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'IDSITES_DISTILLERIES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE NOT wdparse_import.vide(s."IDSITES_DISTILLERIES") AND wdparse_import.nombre(s."IDSITES_DISTILLERIES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'LIBELLE_SITE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE length(s."LIBELLE_SITE") > 20) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'NUM_ACCISE_ENTREPOT' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE length(s."NUM_ACCISE_ENTREPOT") > 50) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'IDSOUS_ENTREPOSITAIRES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE NOT wdparse_import.vide(s."IDSOUS_ENTREPOSITAIRES") AND wdparse_import.nombre(s."IDSOUS_ENTREPOSITAIRES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'LIBELLE_SOUS_ENTREPOSITAIRE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE length(s."LIBELLE_SOUS_ENTREPOSITAIRE") > 50) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'NUM_ACCISE_SOUS_ENTREPOSITAIRE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE length(s."NUM_ACCISE_SOUS_ENTREPOSITAIRE") > 20) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'IDCOMPTEURS_ALCOOL' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE NOT wdparse_import.vide(s."IDCOMPTEURS_ALCOOL") AND wdparse_import.nombre(s."IDCOMPTEURS_ALCOOL")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'NUM_COMPTEUR' AS colonne, 'texte de plus de 10 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE length(s."NUM_COMPTEUR") > 10) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'INDEX_VOLUME_AVANT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE NOT wdparse_import.vide(s."INDEX_VOLUME_AVANT") AND wdparse_import.nombre(s."INDEX_VOLUME_AVANT")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'INDEX_VOLUME_APRES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE NOT wdparse_import.vide(s."INDEX_VOLUME_APRES") AND wdparse_import.nombre(s."INDEX_VOLUME_APRES")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'INDEX_ALCOOL_AVANT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE NOT wdparse_import.vide(s."INDEX_ALCOOL_AVANT") AND wdparse_import.nombre(s."INDEX_ALCOOL_AVANT")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'INDEX_ALCOOL_APRES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE NOT wdparse_import.vide(s."INDEX_ALCOOL_APRES") AND wdparse_import.nombre(s."INDEX_ALCOOL_APRES")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'NUM_TIMBRE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE length(s."NUM_TIMBRE") > 20) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'NUM_DOC_ACCOMPAGNEMENT' AS colonne, 'texte de plus de 21 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE length(s."NUM_DOC_ACCOMPAGNEMENT") > 21) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'NUM_LAISSEZ_PASSER' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE length(s."NUM_LAISSEZ_PASSER") > 20) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'IDFOURNISSEURS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE NOT wdparse_import.vide(s."IDFOURNISSEURS") AND wdparse_import.nombre(s."IDFOURNISSEURS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'RAISON_SOCIALE_FOURNISSEUR' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE length(s."RAISON_SOCIALE_FOURNISSEUR") > 50) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'IDSITES_DISTILLERIES_EXTERNE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE NOT wdparse_import.vide(s."IDSITES_DISTILLERIES_EXTERNE") AND wdparse_import.nombre(s."IDSITES_DISTILLERIES_EXTERNE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'LIBELLE_SITE_EXTERNE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE length(s."LIBELLE_SITE_EXTERNE") > 50) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'NUM_ACCISE_SITE_EXTERNE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE length(s."NUM_ACCISE_SITE_EXTERNE") > 20) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'IDSOUS_ENTREPOSITAIRES_EXTERNE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE NOT wdparse_import.vide(s."IDSOUS_ENTREPOSITAIRES_EXTERNE") AND wdparse_import.nombre(s."IDSOUS_ENTREPOSITAIRES_EXTERNE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'LIBELLE_SOUS_ENTREPOSITAIRE_EXTERNE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE length(s."LIBELLE_SOUS_ENTREPOSITAIRE_EXTERNE") > 50) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'NUM_ACCISE_SOUS_ENTREPOSITAIRE_EXTERNE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE length(s."NUM_ACCISE_SOUS_ENTREPOSITAIRE_EXTERNE") > 50) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'IDTYPE_SORTIE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE NOT wdparse_import.vide(s."IDTYPE_SORTIE") AND wdparse_import.nombre(s."IDTYPE_SORTIE")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'CODE_TYPE_SORTIE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE length(s."CODE_TYPE_SORTIE") > 20) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'IDTYPE_REGIE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE NOT wdparse_import.vide(s."IDTYPE_REGIE") AND wdparse_import.nombre(s."IDTYPE_REGIE")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'CODE_TYPE_REGIE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE length(s."CODE_TYPE_REGIE") > 20) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'IDCLIENTS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE NOT wdparse_import.vide(s."IDCLIENTS") AND wdparse_import.nombre(s."IDCLIENTS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'RAISON_SOCIALE_CLIENT' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE length(s."RAISON_SOCIALE_CLIENT") > 50) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'IDTRANSPORTEURS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE NOT wdparse_import.vide(s."IDTRANSPORTEURS") AND wdparse_import.nombre(s."IDTRANSPORTEURS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'RAISON_SOCIALE_TRANSPORTEUR' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE length(s."RAISON_SOCIALE_TRANSPORTEUR") > 50) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'IMMATRICULATION' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE length(s."IMMATRICULATION") > 20) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'PARCOURS' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE length(s."PARCOURS") > 20) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'NUM_PLOMB' AS colonne, 'texte de plus de 200 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE length(s."NUM_PLOMB") > 200) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'DELAI_HEURES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE NOT wdparse_import.vide(s."DELAI_HEURES") AND wdparse_import.nombre(s."DELAI_HEURES")::SMALLINT IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'DELAI_JOURS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE NOT wdparse_import.vide(s."DELAI_JOURS") AND wdparse_import.nombre(s."DELAI_JOURS")::SMALLINT IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'HEURE_DEPART' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE NOT wdparse_import.vide(s."HEURE_DEPART") AND wdparse_import.heure(s."HEURE_DEPART") IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'POINT_SORTIE_CEE' AS colonne, 'texte de plus de 40 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE length(s."POINT_SORTIE_CEE") > 40) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'TRANSPORT_COMMENTAIRE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE length(s."TRANSPORT_COMMENTAIRE") > 50) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'NUM_FACTURE' AS colonne, 'texte de plus de 9 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE length(s."NUM_FACTURE") > 9) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'DCANOOR' AS colonne, 'texte de plus de 10 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE length(s."DCANOOR") > 10) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'DCADATE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE NOT wdparse_import.date_vide(s."DCADATE") AND wdparse_import.date(s."DCADATE") IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'DATE_DEBUT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE NOT wdparse_import.date_vide(s."DATE_DEBUT") AND wdparse_import.horodatage(s."DATE_DEBUT") IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'IDDESTINATAIRE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE NOT wdparse_import.vide(s."IDDESTINATAIRE") AND wdparse_import.nombre(s."IDDESTINATAIRE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'RAISON_SOCIALE_DESTINATAIRE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE length(s."RAISON_SOCIALE_DESTINATAIRE") > 50) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'IDOPERATIONS_ENTETES' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDOPERATIONS_ENTETES")::BIGINT AS k1 FROM wdparse_import."OPERATIONS_ENTETES" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'IDAPPORTEURS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE NOT wdparse_import.vide(s."IDAPPORTEURS") AND wdparse_import.nombre(s."IDAPPORTEURS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'IDAPPORTEURS' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE wdparse_import.vide(s."IDAPPORTEURS") AND wdparse_import.nombre(s."IDAPPORTEURS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'CODE_APPORTEUR' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE length(s."CODE_APPORTEUR") > 20) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'EST_INACTIF' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE NOT wdparse_import.vide(s."EST_INACTIF") AND wdparse_import.booleen(s."EST_INACTIF") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'RAISON_SOCIALE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE length(s."RAISON_SOCIALE") > 50) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'IDSITES_DISTILLERIES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE NOT wdparse_import.vide(s."IDSITES_DISTILLERIES") AND wdparse_import.nombre(s."IDSITES_DISTILLERIES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'IDDISTILLERIE_APPORTEUSE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE NOT wdparse_import.vide(s."IDDISTILLERIE_APPORTEUSE") AND wdparse_import.nombre(s."IDDISTILLERIE_APPORTEUSE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'IDAPPORTEURS_GROUPEMENT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE NOT wdparse_import.vide(s."IDAPPORTEURS_GROUPEMENT") AND wdparse_import.nombre(s."IDAPPORTEURS_GROUPEMENT")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'IDTYPE_APPORTEUR' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE NOT wdparse_import.vide(s."IDTYPE_APPORTEUR") AND wdparse_import.nombre(s."IDTYPE_APPORTEUR")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'ADHERENT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE NOT wdparse_import.vide(s."ADHERENT") AND wdparse_import.booleen(s."ADHERENT") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'NOCVI_EVV' AS colonne, 'texte de plus de 10 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE length(s."NOCVI_EVV") > 10) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'IDVITI_COMMUNES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE NOT wdparse_import.vide(s."IDVITI_COMMUNES") AND wdparse_import.nombre(s."IDVITI_COMMUNES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'ASSUJETTITVA' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE NOT wdparse_import.vide(s."ASSUJETTITVA") AND wdparse_import.booleen(s."ASSUJETTITVA") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'NUM_TVA' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE length(s."NUM_TVA") > 20) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'NUM_ACCISE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE length(s."NUM_ACCISE") > 20) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'NUM_BOUILLEUR' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE length(s."NUM_BOUILLEUR") > 20) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'NUM_SIRET' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE length(s."NUM_SIRET") > 20) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'RENTE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE NOT wdparse_import.vide(s."RENTE") AND wdparse_import.booleen(s."RENTE") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'DEMITARIF' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE NOT wdparse_import.vide(s."DEMITARIF") AND wdparse_import.booleen(s."DEMITARIF") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'NOM' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE length(s."NOM") > 50) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'PRENOM' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE length(s."PRENOM") > 50) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'ADRESSE1' AS colonne, 'texte de plus de 100 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE length(s."ADRESSE1") > 100) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'ADRESSE2' AS colonne, 'texte de plus de 100 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE length(s."ADRESSE2") > 100) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'CODEPOSTAL' AS colonne, 'texte de plus de 10 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE length(s."CODEPOSTAL") > 10) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'VILLE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE length(s."VILLE") > 50) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'TELEPHONE1' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE length(s."TELEPHONE1") > 20) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'TELEPHONE2' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE length(s."TELEPHONE2") > 20) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'TELEPHONEPORTABLE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE length(s."TELEPHONEPORTABLE") > 20) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'TELECOPIE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE length(s."TELECOPIE") > 20) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'ADRESSEEMAIL' AS colonne, 'texte de plus de 80 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE length(s."ADRESSEEMAIL") > 80) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'ENVOI_EMAILING' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE NOT wdparse_import.vide(s."ENVOI_EMAILING") AND wdparse_import.booleen(s."ENVOI_EMAILING") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'ADRESSESITE' AS colonne, 'texte de plus de 80 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE length(s."ADRESSESITE") > 80) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'DATENAISSANCE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE NOT wdparse_import.date_vide(s."DATENAISSANCE") AND wdparse_import.date(s."DATENAISSANCE") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'IDSECTEUR' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE NOT wdparse_import.vide(s."IDSECTEUR") AND wdparse_import.nombre(s."IDSECTEUR")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'IDRACINE_COMPTABLE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE NOT wdparse_import.vide(s."IDRACINE_COMPTABLE") AND wdparse_import.nombre(s."IDRACINE_COMPTABLE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'NUM_CPT' AS colonne, 'texte de plus de 12 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE length(s."NUM_CPT") > 12) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'APPORTEUR_MARC' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE NOT wdparse_import.vide(s."APPORTEUR_MARC") AND wdparse_import.booleen(s."APPORTEUR_MARC") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'IDTRANSPORTEURS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE NOT wdparse_import.vide(s."IDTRANSPORTEURS") AND wdparse_import.nombre(s."IDTRANSPORTEURS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'TRANSPORT_ADHERENT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE NOT wdparse_import.vide(s."TRANSPORT_ADHERENT") AND wdparse_import.booleen(s."TRANSPORT_ADHERENT") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'IDMODE_REGLEMENT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE NOT wdparse_import.vide(s."IDMODE_REGLEMENT") AND wdparse_import.nombre(s."IDMODE_REGLEMENT")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'ENRICHISSEMENT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE NOT wdparse_import.vide(s."ENRICHISSEMENT") AND wdparse_import.booleen(s."ENRICHISSEMENT") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'DATE_ADHESION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE NOT wdparse_import.date_vide(s."DATE_ADHESION") AND wdparse_import.date(s."DATE_ADHESION") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'DATE_FIN_ENGAGEMENT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE NOT wdparse_import.date_vide(s."DATE_FIN_ENGAGEMENT") AND wdparse_import.date(s."DATE_FIN_ENGAGEMENT") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'MANDAT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE NOT wdparse_import.vide(s."MANDAT") AND wdparse_import.booleen(s."MANDAT") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'DATE_MANDAT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE NOT wdparse_import.date_vide(s."DATE_MANDAT") AND wdparse_import.date(s."DATE_MANDAT") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'NUM_MANDAT' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE length(s."NUM_MANDAT") > 20) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'NOME' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE length(s."NOME") > 50) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'ADRESSE1E' AS colonne, 'texte de plus de 100 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE length(s."ADRESSE1E") > 100) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'ADRESSE2E' AS colonne, 'texte de plus de 100 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE length(s."ADRESSE2E") > 100) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'CODEPOSTALE' AS colonne, 'texte de plus de 5 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE length(s."CODEPOSTALE") > 5) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'VILLEE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE length(s."VILLEE") > 50) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'TELEPHONE1E' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE length(s."TELEPHONE1E") > 20) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'TELEPHONE2E' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE length(s."TELEPHONE2E") > 20) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'TELEPHONEPORTABLEE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE length(s."TELEPHONEPORTABLEE") > 20) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'TELECOPIEE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE length(s."TELECOPIEE") > 20) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'ADRESSEEMAILE' AS colonne, 'texte de plus de 80 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE length(s."ADRESSEEMAILE") > 80) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'ENVOI_EMAILINGE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE NOT wdparse_import.vide(s."ENVOI_EMAILINGE") AND wdparse_import.booleen(s."ENVOI_EMAILINGE") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'ADRESSESITEE' AS colonne, 'texte de plus de 80 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE length(s."ADRESSESITEE") > 80) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'DATE_CREATION' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE length(s."DATE_CREATION") > 50) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'IDZONE_VITICOLE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE NOT wdparse_import.vide(s."IDZONE_VITICOLE") AND wdparse_import.nombre(s."IDZONE_VITICOLE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'IDDEPOTS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE NOT wdparse_import.vide(s."IDDEPOTS") AND wdparse_import.nombre(s."IDDEPOTS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'IDCOURTIERS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE NOT wdparse_import.vide(s."IDCOURTIERS") AND wdparse_import.nombre(s."IDCOURTIERS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'REGISTRE_COMMERCE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE length(s."REGISTRE_COMMERCE") > 50) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'APPORTEUR_PARTIEL' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE NOT wdparse_import.vide(s."APPORTEUR_PARTIEL") AND wdparse_import.booleen(s."APPORTEUR_PARTIEL") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'APPORTEUR_LIES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE NOT wdparse_import.vide(s."APPORTEUR_LIES") AND wdparse_import.booleen(s."APPORTEUR_LIES") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'APPORTEUR_HORSGROUPEMENT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE NOT wdparse_import.vide(s."APPORTEUR_HORSGROUPEMENT") AND wdparse_import.booleen(s."APPORTEUR_HORSGROUPEMENT") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'ADRESSE_COMMUNICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE NOT wdparse_import.vide(s."ADRESSE_COMMUNICATION") AND wdparse_import.nombre(s."ADRESSE_COMMUNICATION")::SMALLINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'LIEU_SERVICE_IMPOTS' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE length(s."LIEU_SERVICE_IMPOTS") > 50) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'IDPAYS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE NOT wdparse_import.vide(s."IDPAYS") AND wdparse_import.nombre(s."IDPAYS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'AdresseElectronique' AS colonne, 'texte de plus de 200 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE length(s."AdresseElectronique") > 200) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'IDAPPORTEURS' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDAPPORTEURS")::BIGINT AS k1 FROM wdparse_import."APPORTEURS" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'CODE_APPORTEUR' AS colonne, 'doublon (contrainte unique)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT s."CODE_APPORTEUR" AS k1 FROM wdparse_import."APPORTEURS" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'FOURNISSEURS' AS table_hfsql, 'IDFOURNISSEURS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."FOURNISSEURS" s WHERE NOT wdparse_import.vide(s."IDFOURNISSEURS") AND wdparse_import.nombre(s."IDFOURNISSEURS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'FOURNISSEURS' AS table_hfsql, 'IDFOURNISSEURS' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."FOURNISSEURS" s WHERE wdparse_import.vide(s."IDFOURNISSEURS") AND wdparse_import.nombre(s."IDFOURNISSEURS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'FOURNISSEURS' AS table_hfsql, 'CODE_FOURNISSEUR' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."FOURNISSEURS" s WHERE length(s."CODE_FOURNISSEUR") > 20) AS anomalies
UNION ALL
SELECT 'FOURNISSEURS' AS table_hfsql, 'RAISON_SOCIALE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."FOURNISSEURS" s WHERE length(s."RAISON_SOCIALE") > 50) AS anomalies
UNION ALL
SELECT 'FOURNISSEURS' AS table_hfsql, 'NOM' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."FOURNISSEURS" s WHERE length(s."NOM") > 50) AS anomalies
UNION ALL
SELECT 'FOURNISSEURS' AS table_hfsql, 'PRENOM' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."FOURNISSEURS" s WHERE length(s."PRENOM") > 50) AS anomalies
UNION ALL
SELECT 'FOURNISSEURS' AS table_hfsql, 'ADRESSE1' AS colonne, 'texte de plus de 100 caractères' AS controle, (SELECT count(*) FROM wdparse_import."FOURNISSEURS" s WHERE length(s."ADRESSE1") > 100) AS anomalies
UNION ALL
SELECT 'FOURNISSEURS' AS table_hfsql, 'ADRESSE2' AS colonne, 'texte de plus de 100 caractères' AS controle, (SELECT count(*) FROM wdparse_import."FOURNISSEURS" s WHERE length(s."ADRESSE2") > 100) AS anomalies
UNION ALL
SELECT 'FOURNISSEURS' AS table_hfsql, 'CODEPOSTAL' AS colonne, 'texte de plus de 10 caractères' AS controle, (SELECT count(*) FROM wdparse_import."FOURNISSEURS" s WHERE length(s."CODEPOSTAL") > 10) AS anomalies
UNION ALL
SELECT 'FOURNISSEURS' AS table_hfsql, 'VILLE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."FOURNISSEURS" s WHERE length(s."VILLE") > 50) AS anomalies
UNION ALL
SELECT 'FOURNISSEURS' AS table_hfsql, 'TELEPHONE1' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."FOURNISSEURS" s WHERE length(s."TELEPHONE1") > 20) AS anomalies
UNION ALL
SELECT 'FOURNISSEURS' AS table_hfsql, 'TELEPHONE2' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."FOURNISSEURS" s WHERE length(s."TELEPHONE2") > 20) AS anomalies
UNION ALL
SELECT 'FOURNISSEURS' AS table_hfsql, 'TELEPHONEPORTABLEE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."FOURNISSEURS" s WHERE length(s."TELEPHONEPORTABLEE") > 20) AS anomalies
UNION ALL
SELECT 'FOURNISSEURS' AS table_hfsql, 'TELECOPIEE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."FOURNISSEURS" s WHERE length(s."TELECOPIEE") > 20) AS anomalies
UNION ALL
SELECT 'FOURNISSEURS' AS table_hfsql, 'ADRESSEEMAIL' AS colonne, 'texte de plus de 80 caractères' AS controle, (SELECT count(*) FROM wdparse_import."FOURNISSEURS" s WHERE length(s."ADRESSEEMAIL") > 80) AS anomalies
UNION ALL
SELECT 'FOURNISSEURS' AS table_hfsql, 'ADRESSESITE' AS colonne, 'texte de plus de 80 caractères' AS controle, (SELECT count(*) FROM wdparse_import."FOURNISSEURS" s WHERE length(s."ADRESSESITE") > 80) AS anomalies
UNION ALL
SELECT 'FOURNISSEURS' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."FOURNISSEURS" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'FOURNISSEURS' AS table_hfsql, 'IDFOURNISSEURS' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDFOURNISSEURS")::BIGINT AS k1 FROM wdparse_import."FOURNISSEURS" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'FOURNISSEURS' AS table_hfsql, 'CODE_FOURNISSEUR' AS colonne, 'doublon (contrainte unique)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT s."CODE_FOURNISSEUR" AS k1 FROM wdparse_import."FOURNISSEURS" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'STOCKS_PRODUITS' AS table_hfsql, 'IDSTOCKS_PRODUITS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."STOCKS_PRODUITS" s WHERE NOT wdparse_import.vide(s."IDSTOCKS_PRODUITS") AND wdparse_import.nombre(s."IDSTOCKS_PRODUITS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'STOCKS_PRODUITS' AS table_hfsql, 'IDSTOCKS_PRODUITS' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."STOCKS_PRODUITS" s WHERE wdparse_import.vide(s."IDSTOCKS_PRODUITS") AND wdparse_import.nombre(s."IDSTOCKS_PRODUITS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'STOCKS_PRODUITS' AS table_hfsql, 'IDPRODUITS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."STOCKS_PRODUITS" s WHERE NOT wdparse_import.vide(s."IDPRODUITS") AND wdparse_import.nombre(s."IDPRODUITS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'STOCKS_PRODUITS' AS table_hfsql, 'IDSITES_DISTILLERIES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."STOCKS_PRODUITS" s WHERE NOT wdparse_import.vide(s."IDSITES_DISTILLERIES") AND wdparse_import.nombre(s."IDSITES_DISTILLERIES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'STOCKS_PRODUITS' AS table_hfsql, 'IDSOUS_ENTREPOSITAIRES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."STOCKS_PRODUITS" s WHERE NOT wdparse_import.vide(s."IDSOUS_ENTREPOSITAIRES") AND wdparse_import.nombre(s."IDSOUS_ENTREPOSITAIRES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'STOCKS_PRODUITS' AS table_hfsql, 'QTE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."STOCKS_PRODUITS" s WHERE NOT wdparse_import.vide(s."QTE") AND wdparse_import.nombre(s."QTE")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'STOCKS_PRODUITS' AS table_hfsql, 'QTE_PIQUETTE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."STOCKS_PRODUITS" s WHERE NOT wdparse_import.vide(s."QTE_PIQUETTE") AND wdparse_import.nombre(s."QTE_PIQUETTE")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'STOCKS_PRODUITS' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."STOCKS_PRODUITS" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'STOCKS_PRODUITS' AS table_hfsql, 'QTE_ALCOOL' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."STOCKS_PRODUITS" s WHERE NOT wdparse_import.vide(s."QTE_ALCOOL") AND wdparse_import.nombre(s."QTE_ALCOOL")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'STOCKS_PRODUITS' AS table_hfsql, 'IDSTOCKS_PRODUITS' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDSTOCKS_PRODUITS")::BIGINT AS k1 FROM wdparse_import."STOCKS_PRODUITS" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'STOCKS_PRODUITS' AS table_hfsql, 'IDPRODUITS, IDSITES_DISTILLERIES, IDSOUS_ENTREPOSITAIRES' AS colonne, 'doublon (index unique IDPRODUITSIDSITES_DISTILLERIESIDSOUS_ENTREPOSITAIRES)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT nullif(wdparse_import.nombre(s."IDPRODUITS"), 0)::BIGINT AS k1, nullif(wdparse_import.nombre(s."IDSITES_DISTILLERIES"), 0)::BIGINT AS k2, nullif(wdparse_import.nombre(s."IDSOUS_ENTREPOSITAIRES"), 0)::BIGINT AS k3 FROM wdparse_import."STOCKS_PRODUITS" s) k WHERE k1 IS NOT NULL AND k2 IS NOT NULL AND k3 IS NOT NULL GROUP BY k1, k2, k3 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'IDAPPORTS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.vide(s."IDAPPORTS") AND wdparse_import.nombre(s."IDAPPORTS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'IDAPPORTS' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE wdparse_import.vide(s."IDAPPORTS") AND wdparse_import.nombre(s."IDAPPORTS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'CAMPAGNE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.vide(s."CAMPAGNE") AND wdparse_import.nombre(s."CAMPAGNE")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'NUM_APPORT' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE length(s."NUM_APPORT") > 20) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'FLAG_FICTIF' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.vide(s."FLAG_FICTIF") AND wdparse_import.booleen(s."FLAG_FICTIF") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'IDAPPORT_TYPE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.vide(s."IDAPPORT_TYPE") AND wdparse_import.nombre(s."IDAPPORT_TYPE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'IDAPPORTEURS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.vide(s."IDAPPORTEURS") AND wdparse_import.nombre(s."IDAPPORTEURS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'IDCONTRAT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.vide(s."IDCONTRAT") AND wdparse_import.nombre(s."IDCONTRAT")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'IDPRODUITS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.vide(s."IDPRODUITS") AND wdparse_import.nombre(s."IDPRODUITS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'IDSITES_DISTILLERIES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.vide(s."IDSITES_DISTILLERIES") AND wdparse_import.nombre(s."IDSITES_DISTILLERIES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'IDSOUS_ENTREPOSITAIRES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.vide(s."IDSOUS_ENTREPOSITAIRES") AND wdparse_import.nombre(s."IDSOUS_ENTREPOSITAIRES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'IDOPERATIONS_LIGNES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.vide(s."IDOPERATIONS_LIGNES") AND wdparse_import.nombre(s."IDOPERATIONS_LIGNES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'DATE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.date_vide(s."DATE") AND wdparse_import.date(s."DATE") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'POIDSBRUT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.vide(s."POIDSBRUT") AND wdparse_import.nombre(s."POIDSBRUT")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'TARE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.vide(s."TARE") AND wdparse_import.nombre(s."TARE")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'POIDSNET' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.vide(s."POIDSNET") AND wdparse_import.nombre(s."POIDSNET")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'VOLUME' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.vide(s."VOLUME") AND wdparse_import.nombre(s."VOLUME")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'DEGRE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.vide(s."DEGRE") AND wdparse_import.nombre(s."DEGRE")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'DEGREB' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.vide(s."DEGREB") AND wdparse_import.nombre(s."DEGREB")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'DEGREA' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.vide(s."DEGREA") AND wdparse_import.nombre(s."DEGREA")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'ALCP' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.vide(s."ALCP") AND wdparse_import.nombre(s."ALCP")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'ALCPB' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.vide(s."ALCPB") AND wdparse_import.nombre(s."ALCPB")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'IDTRANSPORTEURS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.vide(s."IDTRANSPORTEURS") AND wdparse_import.nombre(s."IDTRANSPORTEURS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'TRANSPORT_ADHERENT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.vide(s."TRANSPORT_ADHERENT") AND wdparse_import.booleen(s."TRANSPORT_ADHERENT") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'NUM_DOC_ACCOMPAGNEMENT' AS colonne, 'texte de plus de 21 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE length(s."NUM_DOC_ACCOMPAGNEMENT") > 21) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'NUEMPD' AS colonne, 'texte de plus de 21 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE length(s."NUEMPD") > 21) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'NUEMPA' AS colonne, 'texte de plus de 21 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE length(s."NUEMPA") > 21) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'NETRAF' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.vide(s."NETRAF") AND wdparse_import.nombre(s."NETRAF")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'ALCRAF' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.vide(s."ALCRAF") AND wdparse_import.nombre(s."ALCRAF")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'NETLAF' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.vide(s."NETLAF") AND wdparse_import.nombre(s."NETLAF")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'ALCLAF' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.vide(s."ALCLAF") AND wdparse_import.nombre(s."ALCLAF")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'FLFACTURE' AS colonne, 'texte de plus de 8 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE length(s."FLFACTURE") > 8) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'FLAGANALYSE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.vide(s."FLAGANALYSE") AND wdparse_import.booleen(s."FLAGANALYSE") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'FLAGAPPORTANNULE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.vide(s."FLAGAPPORTANNULE") AND wdparse_import.booleen(s."FLAGAPPORTANNULE") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'NUM_APPORTANNULE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE length(s."NUM_APPORTANNULE") > 20) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'DATEANNULATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.date_vide(s."DATEANNULATION") AND wdparse_import.date(s."DATEANNULATION") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'TypeMLV' AS colonne, 'texte de plus de 1 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE length(s."TypeMLV") > 1) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'POIDSNETM' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.vide(s."POIDSNETM") AND wdparse_import.nombre(s."POIDSNETM")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'POIDSNETS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.vide(s."POIDSNETS") AND wdparse_import.nombre(s."POIDSNETS")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'VOLUMEL' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.vide(s."VOLUMEL") AND wdparse_import.nombre(s."VOLUMEL")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'VOLUMEV' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.vide(s."VOLUMEV") AND wdparse_import.nombre(s."VOLUMEV")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'VOLUMEF' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.vide(s."VOLUMEF") AND wdparse_import.nombre(s."VOLUMEF")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'ALCPM' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.vide(s."ALCPM") AND wdparse_import.nombre(s."ALCPM")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'ALCPL' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.vide(s."ALCPL") AND wdparse_import.nombre(s."ALCPL")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'ALCPV' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.vide(s."ALCPV") AND wdparse_import.nombre(s."ALCPV")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'ALCPF' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.vide(s."ALCPF") AND wdparse_import.nombre(s."ALCPF")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'ALCPS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.vide(s."ALCPS") AND wdparse_import.nombre(s."ALCPS")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'IDZONE_VITICOLE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.vide(s."IDZONE_VITICOLE") AND wdparse_import.nombre(s."IDZONE_VITICOLE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'IDTYPEVIN' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.vide(s."IDTYPEVIN") AND wdparse_import.nombre(s."IDTYPEVIN")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'NUM_ApportNumerique' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.vide(s."NUM_ApportNumerique") AND wdparse_import.nombre(s."NUM_ApportNumerique")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'ID_REPARTION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.vide(s."ID_REPARTION") AND wdparse_import.nombre(s."ID_REPARTION")::NUMERIC(20) IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'IDPRODUITS_PAIEMENT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.vide(s."IDPRODUITS_PAIEMENT") AND wdparse_import.nombre(s."IDPRODUITS_PAIEMENT")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'IDPREFACTURES_ENTETES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.vide(s."IDPREFACTURES_ENTETES") AND wdparse_import.nombre(s."IDPREFACTURES_ENTETES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'ALCOOLOBTENU' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.vide(s."ALCOOLOBTENU") AND wdparse_import.nombre(s."ALCOOLOBTENU")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'ALCOOLOBTENUHorsTransport' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.vide(s."ALCOOLOBTENUHorsTransport") AND wdparse_import.nombre(s."ALCOOLOBTENUHorsTransport")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'BureauAccompagnement' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE length(s."BureauAccompagnement") > 50) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'FLAGFACTURETRANSPORTEUR' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.vide(s."FLAGFACTURETRANSPORTEUR") AND wdparse_import.booleen(s."FLAGFACTURETRANSPORTEUR") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'NUMFACTURETRANSPORTEUR' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE length(s."NUMFACTURETRANSPORTEUR") > 50) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'DATEFACTURETRANSPORTEUR' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.date_vide(s."DATEFACTURETRANSPORTEUR") AND wdparse_import.date(s."DATEFACTURETRANSPORTEUR") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'IDPREFACTURES_ENTETES_GROUPEMENT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.vide(s."IDPREFACTURES_ENTETES_GROUPEMENT") AND wdparse_import.nombre(s."IDPREFACTURES_ENTETES_GROUPEMENT")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'DEGREALCOOL_OBTENU' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.vide(s."DEGREALCOOL_OBTENU") AND wdparse_import.nombre(s."DEGREALCOOL_OBTENU")::DOUBLE PRECISION IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'FLAGCONTRATTERMINE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE NOT wdparse_import.vide(s."FLAGCONTRATTERMINE") AND wdparse_import.booleen(s."FLAGCONTRATTERMINE") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'IDAPPORTS' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDAPPORTS")::BIGINT AS k1 FROM wdparse_import."APPORTS" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'PARTS_TYPES' AS table_hfsql, 'IDPARTS_TYPE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PARTS_TYPES" s WHERE NOT wdparse_import.vide(s."IDPARTS_TYPE") AND wdparse_import.nombre(s."IDPARTS_TYPE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'PARTS_TYPES' AS table_hfsql, 'IDPARTS_TYPE' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."PARTS_TYPES" s WHERE wdparse_import.vide(s."IDPARTS_TYPE") AND wdparse_import.nombre(s."IDPARTS_TYPE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'PARTS_TYPES' AS table_hfsql, 'CODE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."PARTS_TYPES" s WHERE length(s."CODE") > 20) AS anomalies
UNION ALL
SELECT 'PARTS_TYPES' AS table_hfsql, 'LIBELLE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."PARTS_TYPES" s WHERE length(s."LIBELLE") > 50) AS anomalies
UNION ALL
SELECT 'PARTS_TYPES' AS table_hfsql, 'PU' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PARTS_TYPES" s WHERE NOT wdparse_import.vide(s."PU") AND wdparse_import.nombre(s."PU")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'PARTS_TYPES' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PARTS_TYPES" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'PARTS_TYPES' AS table_hfsql, 'IDPARTS_TYPE' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDPARTS_TYPE")::BIGINT AS k1 FROM wdparse_import."PARTS_TYPES" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'PARTS_TYPES' AS table_hfsql, 'CODE' AS colonne, 'doublon (contrainte unique)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT s."CODE" AS k1 FROM wdparse_import."PARTS_TYPES" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'PARTS_CODEMVT' AS table_hfsql, 'IDPARTS_CODEMVT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PARTS_CODEMVT" s WHERE NOT wdparse_import.vide(s."IDPARTS_CODEMVT") AND wdparse_import.nombre(s."IDPARTS_CODEMVT")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'PARTS_CODEMVT' AS table_hfsql, 'IDPARTS_CODEMVT' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."PARTS_CODEMVT" s WHERE wdparse_import.vide(s."IDPARTS_CODEMVT") AND wdparse_import.nombre(s."IDPARTS_CODEMVT")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'PARTS_CODEMVT' AS table_hfsql, 'CODE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."PARTS_CODEMVT" s WHERE length(s."CODE") > 20) AS anomalies
UNION ALL
SELECT 'PARTS_CODEMVT' AS table_hfsql, 'LIBELLE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."PARTS_CODEMVT" s WHERE length(s."LIBELLE") > 50) AS anomalies
UNION ALL
SELECT 'PARTS_CODEMVT' AS table_hfsql, 'SENS' AS colonne, 'texte de plus de 1 caractères' AS controle, (SELECT count(*) FROM wdparse_import."PARTS_CODEMVT" s WHERE length(s."SENS") > 1) AS anomalies
UNION ALL
SELECT 'PARTS_CODEMVT' AS table_hfsql, 'CONTREPARTIE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PARTS_CODEMVT" s WHERE NOT wdparse_import.vide(s."CONTREPARTIE") AND wdparse_import.booleen(s."CONTREPARTIE") IS NULL) AS anomalies
UNION ALL
SELECT 'PARTS_CODEMVT' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PARTS_CODEMVT" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'PARTS_CODEMVT' AS table_hfsql, 'IDPARTS_CODEMVT' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDPARTS_CODEMVT")::BIGINT AS k1 FROM wdparse_import."PARTS_CODEMVT" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'PARTS_CODEMVT' AS table_hfsql, 'CODE' AS colonne, 'doublon (contrainte unique)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT s."CODE" AS k1 FROM wdparse_import."PARTS_CODEMVT" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'PARTS_HISTORIQUE_MVT' AS table_hfsql, 'IDPARTS_HISTORIQUE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PARTS_HISTORIQUE_MVT" s WHERE NOT wdparse_import.vide(s."IDPARTS_HISTORIQUE") AND wdparse_import.nombre(s."IDPARTS_HISTORIQUE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'PARTS_HISTORIQUE_MVT' AS table_hfsql, 'IDPARTS_HISTORIQUE' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."PARTS_HISTORIQUE_MVT" s WHERE wdparse_import.vide(s."IDPARTS_HISTORIQUE") AND wdparse_import.nombre(s."IDPARTS_HISTORIQUE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'PARTS_HISTORIQUE_MVT' AS table_hfsql, 'CAMPAGNE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PARTS_HISTORIQUE_MVT" s WHERE NOT wdparse_import.vide(s."CAMPAGNE") AND wdparse_import.nombre(s."CAMPAGNE")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'PARTS_HISTORIQUE_MVT' AS table_hfsql, 'NUM_ORDRE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."PARTS_HISTORIQUE_MVT" s WHERE length(s."NUM_ORDRE") > 50) AS anomalies
UNION ALL
SELECT 'PARTS_HISTORIQUE_MVT' AS table_hfsql, 'NUM_FOLIO' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."PARTS_HISTORIQUE_MVT" s WHERE length(s."NUM_FOLIO") > 20) AS anomalies
UNION ALL
SELECT 'PARTS_HISTORIQUE_MVT' AS table_hfsql, 'DATE_MVT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PARTS_HISTORIQUE_MVT" s WHERE NOT wdparse_import.date_vide(s."DATE_MVT") AND wdparse_import.date(s."DATE_MVT") IS NULL) AS anomalies
UNION ALL
SELECT 'PARTS_HISTORIQUE_MVT' AS table_hfsql, 'IDPARTS_CODEMVT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PARTS_HISTORIQUE_MVT" s WHERE NOT wdparse_import.vide(s."IDPARTS_CODEMVT") AND wdparse_import.nombre(s."IDPARTS_CODEMVT")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'PARTS_HISTORIQUE_MVT' AS table_hfsql, 'IDPARTS_TYPE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PARTS_HISTORIQUE_MVT" s WHERE NOT wdparse_import.vide(s."IDPARTS_TYPE") AND wdparse_import.nombre(s."IDPARTS_TYPE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'PARTS_HISTORIQUE_MVT' AS table_hfsql, 'IDAPPORTEURS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PARTS_HISTORIQUE_MVT" s WHERE NOT wdparse_import.vide(s."IDAPPORTEURS") AND wdparse_import.nombre(s."IDAPPORTEURS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'PARTS_HISTORIQUE_MVT' AS table_hfsql, 'DEBIT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PARTS_HISTORIQUE_MVT" s WHERE NOT wdparse_import.vide(s."DEBIT") AND wdparse_import.nombre(s."DEBIT")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'PARTS_HISTORIQUE_MVT' AS table_hfsql, 'CREDIT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PARTS_HISTORIQUE_MVT" s WHERE NOT wdparse_import.vide(s."CREDIT") AND wdparse_import.nombre(s."CREDIT")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'PARTS_HISTORIQUE_MVT' AS table_hfsql, 'LIBELLE' AS colonne, 'texte de plus de 150 caractères' AS controle, (SELECT count(*) FROM wdparse_import."PARTS_HISTORIQUE_MVT" s WHERE length(s."LIBELLE") > 150) AS anomalies
UNION ALL
SELECT 'PARTS_HISTORIQUE_MVT' AS table_hfsql, 'OBSERVATION' AS colonne, 'texte de plus de 150 caractères' AS controle, (SELECT count(*) FROM wdparse_import."PARTS_HISTORIQUE_MVT" s WHERE length(s."OBSERVATION") > 150) AS anomalies
UNION ALL
SELECT 'PARTS_HISTORIQUE_MVT' AS table_hfsql, 'IDAPPORTEURS_CONTREPARTIE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PARTS_HISTORIQUE_MVT" s WHERE NOT wdparse_import.vide(s."IDAPPORTEURS_CONTREPARTIE") AND wdparse_import.nombre(s."IDAPPORTEURS_CONTREPARTIE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'PARTS_HISTORIQUE_MVT' AS table_hfsql, 'MOUVEMENT_VALIDE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PARTS_HISTORIQUE_MVT" s WHERE NOT wdparse_import.vide(s."MOUVEMENT_VALIDE") AND wdparse_import.booleen(s."MOUVEMENT_VALIDE") IS NULL) AS anomalies
UNION ALL
SELECT 'PARTS_HISTORIQUE_MVT' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PARTS_HISTORIQUE_MVT" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'PARTS_HISTORIQUE_MVT' AS table_hfsql, 'IDPARTS_HISTORIQUE' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDPARTS_HISTORIQUE")::BIGINT AS k1 FROM wdparse_import."PARTS_HISTORIQUE_MVT" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'PARTS_HISTORIQUE_MVT' AS table_hfsql, 'IDPARTS_TYPE, NUM_ORDRE' AS colonne, 'doublon (index unique IDPARTS_TYPENUM_ORDRE)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT nullif(wdparse_import.nombre(s."IDPARTS_TYPE"), 0)::BIGINT AS k1, s."NUM_ORDRE" AS k2 FROM wdparse_import."PARTS_HISTORIQUE_MVT" s) k WHERE k1 IS NOT NULL AND k2 IS NOT NULL GROUP BY k1, k2 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'PARTS_LIBELLE_MVT' AS table_hfsql, 'IDPARTS_LIBELLE_MVT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PARTS_LIBELLE_MVT" s WHERE NOT wdparse_import.vide(s."IDPARTS_LIBELLE_MVT") AND wdparse_import.nombre(s."IDPARTS_LIBELLE_MVT")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'PARTS_LIBELLE_MVT' AS table_hfsql, 'IDPARTS_LIBELLE_MVT' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."PARTS_LIBELLE_MVT" s WHERE wdparse_import.vide(s."IDPARTS_LIBELLE_MVT") AND wdparse_import.nombre(s."IDPARTS_LIBELLE_MVT")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'PARTS_LIBELLE_MVT' AS table_hfsql, 'CODE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."PARTS_LIBELLE_MVT" s WHERE length(s."CODE") > 20) AS anomalies
UNION ALL
SELECT 'PARTS_LIBELLE_MVT' AS table_hfsql, 'LIBELLE' AS colonne, 'texte de plus de 150 caractères' AS controle, (SELECT count(*) FROM wdparse_import."PARTS_LIBELLE_MVT" s WHERE length(s."LIBELLE") > 150) AS anomalies
UNION ALL
SELECT 'PARTS_LIBELLE_MVT' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PARTS_LIBELLE_MVT" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'PARTS_LIBELLE_MVT' AS table_hfsql, 'IDPARTS_LIBELLE_MVT' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDPARTS_LIBELLE_MVT")::BIGINT AS k1 FROM wdparse_import."PARTS_LIBELLE_MVT" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'PARTS_LIBELLE_MVT' AS table_hfsql, 'CODE' AS colonne, 'doublon (contrainte unique)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT s."CODE" AS k1 FROM wdparse_import."PARTS_LIBELLE_MVT" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'VITI_COMMUNES' AS table_hfsql, 'IDVITI_COMMUNES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."VITI_COMMUNES" s WHERE NOT wdparse_import.vide(s."IDVITI_COMMUNES") AND wdparse_import.nombre(s."IDVITI_COMMUNES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'VITI_COMMUNES' AS table_hfsql, 'IDVITI_COMMUNES' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."VITI_COMMUNES" s WHERE wdparse_import.vide(s."IDVITI_COMMUNES") AND wdparse_import.nombre(s."IDVITI_COMMUNES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'VITI_COMMUNES' AS table_hfsql, 'CODE' AS colonne, 'texte de plus de 5 caractères' AS controle, (SELECT count(*) FROM wdparse_import."VITI_COMMUNES" s WHERE length(s."CODE") > 5) AS anomalies
UNION ALL
SELECT 'VITI_COMMUNES' AS table_hfsql, 'NOM' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."VITI_COMMUNES" s WHERE length(s."NOM") > 50) AS anomalies
UNION ALL
SELECT 'VITI_COMMUNES' AS table_hfsql, 'ZONE' AS colonne, 'texte de plus de 6 caractères' AS controle, (SELECT count(*) FROM wdparse_import."VITI_COMMUNES" s WHERE length(s."ZONE") > 6) AS anomalies
UNION ALL
SELECT 'VITI_COMMUNES' AS table_hfsql, 'VITICULTURE' AS colonne, 'texte de plus de 30 caractères' AS controle, (SELECT count(*) FROM wdparse_import."VITI_COMMUNES" s WHERE length(s."VITICULTURE") > 30) AS anomalies
UNION ALL
SELECT 'VITI_COMMUNES' AS table_hfsql, 'SACI' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."VITI_COMMUNES" s WHERE length(s."SACI") > 50) AS anomalies
UNION ALL
SELECT 'VITI_COMMUNES' AS table_hfsql, 'OBSERVATION' AS colonne, 'texte de plus de 150 caractères' AS controle, (SELECT count(*) FROM wdparse_import."VITI_COMMUNES" s WHERE length(s."OBSERVATION") > 150) AS anomalies
UNION ALL
SELECT 'VITI_COMMUNES' AS table_hfsql, 'IDVITI_RECETTES_DOUANES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."VITI_COMMUNES" s WHERE NOT wdparse_import.vide(s."IDVITI_RECETTES_DOUANES") AND wdparse_import.nombre(s."IDVITI_RECETTES_DOUANES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'VITI_COMMUNES' AS table_hfsql, 'IDVITI_SERVICES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."VITI_COMMUNES" s WHERE NOT wdparse_import.vide(s."IDVITI_SERVICES") AND wdparse_import.nombre(s."IDVITI_SERVICES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'VITI_COMMUNES' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."VITI_COMMUNES" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'VITI_COMMUNES' AS table_hfsql, 'IDVITI_COMMUNES' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDVITI_COMMUNES")::BIGINT AS k1 FROM wdparse_import."VITI_COMMUNES" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'VITI_COMMUNES' AS table_hfsql, 'CODE' AS colonne, 'doublon (contrainte unique)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT s."CODE" AS k1 FROM wdparse_import."VITI_COMMUNES" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'VITI_SERVICES' AS table_hfsql, 'IDVITI_SERVICES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."VITI_SERVICES" s WHERE NOT wdparse_import.vide(s."IDVITI_SERVICES") AND wdparse_import.nombre(s."IDVITI_SERVICES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'VITI_SERVICES' AS table_hfsql, 'IDVITI_SERVICES' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."VITI_SERVICES" s WHERE wdparse_import.vide(s."IDVITI_SERVICES") AND wdparse_import.nombre(s."IDVITI_SERVICES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'VITI_SERVICES' AS table_hfsql, 'CODE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."VITI_SERVICES" s WHERE length(s."CODE") > 20) AS anomalies
UNION ALL
SELECT 'VITI_SERVICES' AS table_hfsql, 'LIBELLE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."VITI_SERVICES" s WHERE length(s."LIBELLE") > 50) AS anomalies
UNION ALL
SELECT 'VITI_SERVICES' AS table_hfsql, 'ADRESSE1' AS colonne, 'texte de plus de 100 caractères' AS controle, (SELECT count(*) FROM wdparse_import."VITI_SERVICES" s WHERE length(s."ADRESSE1") > 100) AS anomalies
UNION ALL
SELECT 'VITI_SERVICES' AS table_hfsql, 'ADRESSE2' AS colonne, 'texte de plus de 100 caractères' AS controle, (SELECT count(*) FROM wdparse_import."VITI_SERVICES" s WHERE length(s."ADRESSE2") > 100) AS anomalies
UNION ALL
SELECT 'VITI_SERVICES' AS table_hfsql, 'CODEPOSTAL' AS colonne, 'texte de plus de 10 caractères' AS controle, (SELECT count(*) FROM wdparse_import."VITI_SERVICES" s WHERE length(s."CODEPOSTAL") > 10) AS anomalies
UNION ALL
SELECT 'VITI_SERVICES' AS table_hfsql, 'VILLE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."VITI_SERVICES" s WHERE length(s."VILLE") > 50) AS anomalies
UNION ALL
SELECT 'VITI_SERVICES' AS table_hfsql, 'TELEPHONE1' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."VITI_SERVICES" s WHERE length(s."TELEPHONE1") > 20) AS anomalies
UNION ALL
SELECT 'VITI_SERVICES' AS table_hfsql, 'TELEPHONE2' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."VITI_SERVICES" s WHERE length(s."TELEPHONE2") > 20) AS anomalies
UNION ALL
SELECT 'VITI_SERVICES' AS table_hfsql, 'TELEPHONEPORTABLE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."VITI_SERVICES" s WHERE length(s."TELEPHONEPORTABLE") > 20) AS anomalies
UNION ALL
SELECT 'VITI_SERVICES' AS table_hfsql, 'TELECOPIE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."VITI_SERVICES" s WHERE length(s."TELECOPIE") > 20) AS anomalies
UNION ALL
SELECT 'VITI_SERVICES' AS table_hfsql, 'ADRESSEEMAIL' AS colonne, 'texte de plus de 80 caractères' AS controle, (SELECT count(*) FROM wdparse_import."VITI_SERVICES" s WHERE length(s."ADRESSEEMAIL") > 80) AS anomalies
UNION ALL
SELECT 'VITI_SERVICES' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."VITI_SERVICES" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'VITI_SERVICES' AS table_hfsql, 'IDVITI_SERVICES' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDVITI_SERVICES")::BIGINT AS k1 FROM wdparse_import."VITI_SERVICES" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'VITI_SERVICES' AS table_hfsql, 'CODE' AS colonne, 'doublon (contrainte unique)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT s."CODE" AS k1 FROM wdparse_import."VITI_SERVICES" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'VITI_RECETTES_DOUANES' AS table_hfsql, 'IDVITI_RECETTES_DOUANES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."VITI_RECETTES_DOUANES" s WHERE NOT wdparse_import.vide(s."IDVITI_RECETTES_DOUANES") AND wdparse_import.nombre(s."IDVITI_RECETTES_DOUANES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'VITI_RECETTES_DOUANES' AS table_hfsql, 'IDVITI_RECETTES_DOUANES' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."VITI_RECETTES_DOUANES" s WHERE wdparse_import.vide(s."IDVITI_RECETTES_DOUANES") AND wdparse_import.nombre(s."IDVITI_RECETTES_DOUANES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'VITI_RECETTES_DOUANES' AS table_hfsql, 'CODE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."VITI_RECETTES_DOUANES" s WHERE length(s."CODE") > 20) AS anomalies
UNION ALL
SELECT 'VITI_RECETTES_DOUANES' AS table_hfsql, 'LIBELLE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."VITI_RECETTES_DOUANES" s WHERE length(s."LIBELLE") > 50) AS anomalies
UNION ALL
SELECT 'VITI_RECETTES_DOUANES' AS table_hfsql, 'ADRESSE1' AS colonne, 'texte de plus de 100 caractères' AS controle, (SELECT count(*) FROM wdparse_import."VITI_RECETTES_DOUANES" s WHERE length(s."ADRESSE1") > 100) AS anomalies
UNION ALL
SELECT 'VITI_RECETTES_DOUANES' AS table_hfsql, 'ADRESSE2' AS colonne, 'texte de plus de 100 caractères' AS controle, (SELECT count(*) FROM wdparse_import."VITI_RECETTES_DOUANES" s WHERE length(s."ADRESSE2") > 100) AS anomalies
UNION ALL
SELECT 'VITI_RECETTES_DOUANES' AS table_hfsql, 'CODEPOSTAL' AS colonne, 'texte de plus de 10 caractères' AS controle, (SELECT count(*) FROM wdparse_import."VITI_RECETTES_DOUANES" s WHERE length(s."CODEPOSTAL") > 10) AS anomalies
UNION ALL
SELECT 'VITI_RECETTES_DOUANES' AS table_hfsql, 'VILLE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."VITI_RECETTES_DOUANES" s WHERE length(s."VILLE") > 50) AS anomalies
UNION ALL
SELECT 'VITI_RECETTES_DOUANES' AS table_hfsql, 'TELEPHONE1' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."VITI_RECETTES_DOUANES" s WHERE length(s."TELEPHONE1") > 20) AS anomalies
UNION ALL
SELECT 'VITI_RECETTES_DOUANES' AS table_hfsql, 'TELEPHONE2' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."VITI_RECETTES_DOUANES" s WHERE length(s."TELEPHONE2") > 20) AS anomalies
UNION ALL
SELECT 'VITI_RECETTES_DOUANES' AS table_hfsql, 'TELEPHONEPORTABLE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."VITI_RECETTES_DOUANES" s WHERE length(s."TELEPHONEPORTABLE") > 20) AS anomalies
UNION ALL
SELECT 'VITI_RECETTES_DOUANES' AS table_hfsql, 'TELECOPIE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."VITI_RECETTES_DOUANES" s WHERE length(s."TELECOPIE") > 20) AS anomalies
UNION ALL
SELECT 'VITI_RECETTES_DOUANES' AS table_hfsql, 'ADRESSEEMAIL' AS colonne, 'texte de plus de 80 caractères' AS controle, (SELECT count(*) FROM wdparse_import."VITI_RECETTES_DOUANES" s WHERE length(s."ADRESSEEMAIL") > 80) AS anomalies
UNION ALL
SELECT 'VITI_RECETTES_DOUANES' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."VITI_RECETTES_DOUANES" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'VITI_RECETTES_DOUANES' AS table_hfsql, 'IDVITI_RECETTES_DOUANES' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDVITI_RECETTES_DOUANES")::BIGINT AS k1 FROM wdparse_import."VITI_RECETTES_DOUANES" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'VITI_RECETTES_DOUANES' AS table_hfsql, 'CODE' AS colonne, 'doublon (contrainte unique)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT s."CODE" AS k1 FROM wdparse_import."VITI_RECETTES_DOUANES" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'TRANSPORTEURS' AS table_hfsql, 'IDTRANSPORTEURS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."TRANSPORTEURS" s WHERE NOT wdparse_import.vide(s."IDTRANSPORTEURS") AND wdparse_import.nombre(s."IDTRANSPORTEURS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'TRANSPORTEURS' AS table_hfsql, 'IDTRANSPORTEURS' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."TRANSPORTEURS" s WHERE wdparse_import.vide(s."IDTRANSPORTEURS") AND wdparse_import.nombre(s."IDTRANSPORTEURS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'TRANSPORTEURS' AS table_hfsql, 'CODE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."TRANSPORTEURS" s WHERE length(s."CODE") > 20) AS anomalies
UNION ALL
SELECT 'TRANSPORTEURS' AS table_hfsql, 'RAISON_SOCIALE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."TRANSPORTEURS" s WHERE length(s."RAISON_SOCIALE") > 50) AS anomalies
UNION ALL
SELECT 'TRANSPORTEURS' AS table_hfsql, 'NOM' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."TRANSPORTEURS" s WHERE length(s."NOM") > 50) AS anomalies
UNION ALL
SELECT 'TRANSPORTEURS' AS table_hfsql, 'PRENOM' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."TRANSPORTEURS" s WHERE length(s."PRENOM") > 50) AS anomalies
UNION ALL
SELECT 'TRANSPORTEURS' AS table_hfsql, 'ADRESSE1' AS colonne, 'texte de plus de 100 caractères' AS controle, (SELECT count(*) FROM wdparse_import."TRANSPORTEURS" s WHERE length(s."ADRESSE1") > 100) AS anomalies
UNION ALL
SELECT 'TRANSPORTEURS' AS table_hfsql, 'ADRESSE2' AS colonne, 'texte de plus de 100 caractères' AS controle, (SELECT count(*) FROM wdparse_import."TRANSPORTEURS" s WHERE length(s."ADRESSE2") > 100) AS anomalies
UNION ALL
SELECT 'TRANSPORTEURS' AS table_hfsql, 'CODEPOSTAL' AS colonne, 'texte de plus de 10 caractères' AS controle, (SELECT count(*) FROM wdparse_import."TRANSPORTEURS" s WHERE length(s."CODEPOSTAL") > 10) AS anomalies
UNION ALL
SELECT 'TRANSPORTEURS' AS table_hfsql, 'VILLE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."TRANSPORTEURS" s WHERE length(s."VILLE") > 50) AS anomalies
UNION ALL
SELECT 'TRANSPORTEURS' AS table_hfsql, 'TELEPHONE1' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."TRANSPORTEURS" s WHERE length(s."TELEPHONE1") > 20) AS anomalies
UNION ALL
SELECT 'TRANSPORTEURS' AS table_hfsql, 'TELEPHONE2' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."TRANSPORTEURS" s WHERE length(s."TELEPHONE2") > 20) AS anomalies
UNION ALL
SELECT 'TRANSPORTEURS' AS table_hfsql, 'TELEPHONEPORTABLE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."TRANSPORTEURS" s WHERE length(s."TELEPHONEPORTABLE") > 20) AS anomalies
UNION ALL
SELECT 'TRANSPORTEURS' AS table_hfsql, 'TELECOPIE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."TRANSPORTEURS" s WHERE length(s."TELECOPIE") > 20) AS anomalies
UNION ALL
SELECT 'TRANSPORTEURS' AS table_hfsql, 'ADRESSEEMAIL' AS colonne, 'texte de plus de 80 caractères' AS controle, (SELECT count(*) FROM wdparse_import."TRANSPORTEURS" s WHERE length(s."ADRESSEEMAIL") > 80) AS anomalies
UNION ALL
SELECT 'TRANSPORTEURS' AS table_hfsql, 'ADRESSESITE' AS colonne, 'texte de plus de 80 caractères' AS controle, (SELECT count(*) FROM wdparse_import."TRANSPORTEURS" s WHERE length(s."ADRESSESITE") > 80) AS anomalies
UNION ALL
SELECT 'TRANSPORTEURS' AS table_hfsql, 'FACTRS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."TRANSPORTEURS" s WHERE NOT wdparse_import.vide(s."FACTRS") AND wdparse_import.booleen(s."FACTRS") IS NULL) AS anomalies
UNION ALL
SELECT 'TRANSPORTEURS' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."TRANSPORTEURS" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'TRANSPORTEURS' AS table_hfsql, 'PAYS' AS colonne, 'texte de plus de 3 caractères' AS controle, (SELECT count(*) FROM wdparse_import."TRANSPORTEURS" s WHERE length(s."PAYS") > 3) AS anomalies
UNION ALL
SELECT 'TRANSPORTEURS' AS table_hfsql, 'NUM_TVA' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."TRANSPORTEURS" s WHERE length(s."NUM_TVA") > 20) AS anomalies
UNION ALL
SELECT 'TRANSPORTEURS' AS table_hfsql, 'IDTRANSPORTEURS' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDTRANSPORTEURS")::BIGINT AS k1 FROM wdparse_import."TRANSPORTEURS" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'TRANSPORTEURS' AS table_hfsql, 'CODE' AS colonne, 'doublon (contrainte unique)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT s."CODE" AS k1 FROM wdparse_import."TRANSPORTEURS" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'MODE_REGLEMENT' AS table_hfsql, 'IDMODE_REGLEMENT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."MODE_REGLEMENT" s WHERE NOT wdparse_import.vide(s."IDMODE_REGLEMENT") AND wdparse_import.nombre(s."IDMODE_REGLEMENT")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'MODE_REGLEMENT' AS table_hfsql, 'IDMODE_REGLEMENT' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."MODE_REGLEMENT" s WHERE wdparse_import.vide(s."IDMODE_REGLEMENT") AND wdparse_import.nombre(s."IDMODE_REGLEMENT")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'MODE_REGLEMENT' AS table_hfsql, 'CODE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."MODE_REGLEMENT" s WHERE length(s."CODE") > 20) AS anomalies
UNION ALL
SELECT 'MODE_REGLEMENT' AS table_hfsql, 'LIBELLE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."MODE_REGLEMENT" s WHERE length(s."LIBELLE") > 50) AS anomalies
UNION ALL
SELECT 'MODE_REGLEMENT' AS table_hfsql, 'CODE_GC' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."MODE_REGLEMENT" s WHERE length(s."CODE_GC") > 20) AS anomalies
UNION ALL
SELECT 'MODE_REGLEMENT' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."MODE_REGLEMENT" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'MODE_REGLEMENT' AS table_hfsql, 'IDMODE_REGLEMENT' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDMODE_REGLEMENT")::BIGINT AS k1 FROM wdparse_import."MODE_REGLEMENT" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'MODE_REGLEMENT' AS table_hfsql, 'CODE' AS colonne, 'doublon (contrainte unique)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT s."CODE" AS k1 FROM wdparse_import."MODE_REGLEMENT" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'SECTEUR' AS table_hfsql, 'IDSECTEUR' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SECTEUR" s WHERE NOT wdparse_import.vide(s."IDSECTEUR") AND wdparse_import.nombre(s."IDSECTEUR")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'SECTEUR' AS table_hfsql, 'IDSECTEUR' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."SECTEUR" s WHERE wdparse_import.vide(s."IDSECTEUR") AND wdparse_import.nombre(s."IDSECTEUR")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'SECTEUR' AS table_hfsql, 'CODE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SECTEUR" s WHERE length(s."CODE") > 20) AS anomalies
UNION ALL
SELECT 'SECTEUR' AS table_hfsql, 'LIBELLE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SECTEUR" s WHERE length(s."LIBELLE") > 50) AS anomalies
UNION ALL
SELECT 'SECTEUR' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SECTEUR" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'SECTEUR' AS table_hfsql, 'IDSECTEUR' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDSECTEUR")::BIGINT AS k1 FROM wdparse_import."SECTEUR" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'SECTEUR' AS table_hfsql, 'CODE' AS colonne, 'doublon (contrainte unique)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT s."CODE" AS k1 FROM wdparse_import."SECTEUR" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'CONTACTS' AS table_hfsql, 'IDCONTACTS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."CONTACTS" s WHERE NOT wdparse_import.vide(s."IDCONTACTS") AND wdparse_import.nombre(s."IDCONTACTS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'CONTACTS' AS table_hfsql, 'IDCONTACTS' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."CONTACTS" s WHERE wdparse_import.vide(s."IDCONTACTS") AND wdparse_import.nombre(s."IDCONTACTS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'CONTACTS' AS table_hfsql, 'NOM' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CONTACTS" s WHERE length(s."NOM") > 50) AS anomalies
UNION ALL
SELECT 'CONTACTS' AS table_hfsql, 'PRENOM' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CONTACTS" s WHERE length(s."PRENOM") > 50) AS anomalies
UNION ALL
SELECT 'CONTACTS' AS table_hfsql, 'TELEPHONE1' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CONTACTS" s WHERE length(s."TELEPHONE1") > 20) AS anomalies
UNION ALL
SELECT 'CONTACTS' AS table_hfsql, 'TELEPHONE2' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CONTACTS" s WHERE length(s."TELEPHONE2") > 20) AS anomalies
UNION ALL
SELECT 'CONTACTS' AS table_hfsql, 'TELEPHONEPORTABLE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CONTACTS" s WHERE length(s."TELEPHONEPORTABLE") > 20) AS anomalies
UNION ALL
SELECT 'CONTACTS' AS table_hfsql, 'ADRESSEEMAIL' AS colonne, 'texte de plus de 80 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CONTACTS" s WHERE length(s."ADRESSEEMAIL") > 80) AS anomalies
UNION ALL
SELECT 'CONTACTS' AS table_hfsql, 'ENVOI_EMAILING' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."CONTACTS" s WHERE NOT wdparse_import.vide(s."ENVOI_EMAILING") AND wdparse_import.booleen(s."ENVOI_EMAILING") IS NULL) AS anomalies
UNION ALL
SELECT 'CONTACTS' AS table_hfsql, 'IDCONTACT_FONCTION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."CONTACTS" s WHERE NOT wdparse_import.vide(s."IDCONTACT_FONCTION") AND wdparse_import.nombre(s."IDCONTACT_FONCTION")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'CONTACTS' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."CONTACTS" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'CONTACTS' AS table_hfsql, 'ADRESSE1' AS colonne, 'texte de plus de 100 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CONTACTS" s WHERE length(s."ADRESSE1") > 100) AS anomalies
UNION ALL
SELECT 'CONTACTS' AS table_hfsql, 'ADRESSE2' AS colonne, 'texte de plus de 100 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CONTACTS" s WHERE length(s."ADRESSE2") > 100) AS anomalies
UNION ALL
SELECT 'CONTACTS' AS table_hfsql, 'CODEPOSTAL' AS colonne, 'texte de plus de 10 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CONTACTS" s WHERE length(s."CODEPOSTAL") > 10) AS anomalies
UNION ALL
SELECT 'CONTACTS' AS table_hfsql, 'VILLE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CONTACTS" s WHERE length(s."VILLE") > 50) AS anomalies
UNION ALL
SELECT 'CONTACTS' AS table_hfsql, 'PAYS' AS colonne, 'texte de plus de 3 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CONTACTS" s WHERE length(s."PAYS") > 3) AS anomalies
UNION ALL
SELECT 'CONTACTS' AS table_hfsql, 'NUM_MANDAT' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CONTACTS" s WHERE length(s."NUM_MANDAT") > 20) AS anomalies
UNION ALL
SELECT 'CONTACTS' AS table_hfsql, 'INVITATIONAG' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."CONTACTS" s WHERE NOT wdparse_import.vide(s."INVITATIONAG") AND wdparse_import.booleen(s."INVITATIONAG") IS NULL) AS anomalies
UNION ALL
SELECT 'CONTACTS' AS table_hfsql, 'IDCONTACTS' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDCONTACTS")::BIGINT AS k1 FROM wdparse_import."CONTACTS" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'CONTACT_FONCTION' AS table_hfsql, 'IDCONTACT_FONCTION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."CONTACT_FONCTION" s WHERE NOT wdparse_import.vide(s."IDCONTACT_FONCTION") AND wdparse_import.nombre(s."IDCONTACT_FONCTION")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'CONTACT_FONCTION' AS table_hfsql, 'IDCONTACT_FONCTION' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."CONTACT_FONCTION" s WHERE wdparse_import.vide(s."IDCONTACT_FONCTION") AND wdparse_import.nombre(s."IDCONTACT_FONCTION")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'CONTACT_FONCTION' AS table_hfsql, 'CODE' AS colonne, 'texte de plus de 5 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CONTACT_FONCTION" s WHERE length(s."CODE") > 5) AS anomalies
UNION ALL
SELECT 'CONTACT_FONCTION' AS table_hfsql, 'LIBELLE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CONTACT_FONCTION" s WHERE length(s."LIBELLE") > 50) AS anomalies
UNION ALL
SELECT 'CONTACT_FONCTION' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."CONTACT_FONCTION" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'CONTACT_FONCTION' AS table_hfsql, 'IDCONTACT_FONCTION' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDCONTACT_FONCTION")::BIGINT AS k1 FROM wdparse_import."CONTACT_FONCTION" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'CONTACT_FONCTION' AS table_hfsql, 'CODE' AS colonne, 'doublon (contrainte unique)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT s."CODE" AS k1 FROM wdparse_import."CONTACT_FONCTION" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'DECLARATION_RECOLTE' AS table_hfsql, 'IDDECLARATION_RECOLTE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."DECLARATION_RECOLTE" s WHERE NOT wdparse_import.vide(s."IDDECLARATION_RECOLTE") AND wdparse_import.nombre(s."IDDECLARATION_RECOLTE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'DECLARATION_RECOLTE' AS table_hfsql, 'IDDECLARATION_RECOLTE' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."DECLARATION_RECOLTE" s WHERE wdparse_import.vide(s."IDDECLARATION_RECOLTE") AND wdparse_import.nombre(s."IDDECLARATION_RECOLTE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'DECLARATION_RECOLTE' AS table_hfsql, 'CAMPAGNE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."DECLARATION_RECOLTE" s WHERE NOT wdparse_import.vide(s."CAMPAGNE") AND wdparse_import.nombre(s."CAMPAGNE")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'DECLARATION_RECOLTE' AS table_hfsql, 'IDAPPORTEURS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."DECLARATION_RECOLTE" s WHERE NOT wdparse_import.vide(s."IDAPPORTEURS") AND wdparse_import.nombre(s."IDAPPORTEURS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'DECLARATION_RECOLTE' AS table_hfsql, 'VOLUME' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."DECLARATION_RECOLTE" s WHERE NOT wdparse_import.vide(s."VOLUME") AND wdparse_import.nombre(s."VOLUME")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'DECLARATION_RECOLTE' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."DECLARATION_RECOLTE" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'DECLARATION_RECOLTE' AS table_hfsql, 'SURFACE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."DECLARATION_RECOLTE" s WHERE NOT wdparse_import.vide(s."SURFACE") AND wdparse_import.nombre(s."SURFACE")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'DECLARATION_RECOLTE' AS table_hfsql, 'ALCOOL_EN_FRANCHISE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."DECLARATION_RECOLTE" s WHERE NOT wdparse_import.vide(s."ALCOOL_EN_FRANCHISE") AND wdparse_import.nombre(s."ALCOOL_EN_FRANCHISE")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'DECLARATION_RECOLTE' AS table_hfsql, 'RENDEMENT_KG_HL' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."DECLARATION_RECOLTE" s WHERE NOT wdparse_import.vide(s."RENDEMENT_KG_HL") AND wdparse_import.nombre(s."RENDEMENT_KG_HL")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'DECLARATION_RECOLTE' AS table_hfsql, 'VOLUME_LIES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."DECLARATION_RECOLTE" s WHERE NOT wdparse_import.vide(s."VOLUME_LIES") AND wdparse_import.nombre(s."VOLUME_LIES")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'DECLARATION_RECOLTE' AS table_hfsql, 'ALCOOL_APPORTE_AILLEURS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."DECLARATION_RECOLTE" s WHERE NOT wdparse_import.vide(s."ALCOOL_APPORTE_AILLEURS") AND wdparse_import.nombre(s."ALCOOL_APPORTE_AILLEURS")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'DECLARATION_RECOLTE' AS table_hfsql, 'DEGRE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."DECLARATION_RECOLTE" s WHERE NOT wdparse_import.vide(s."DEGRE") AND wdparse_import.nombre(s."DEGRE")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'DECLARATION_RECOLTE' AS table_hfsql, 'IDDECLARATION_RECOLTE' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDDECLARATION_RECOLTE")::BIGINT AS k1 FROM wdparse_import."DECLARATION_RECOLTE" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'DECLARATION_RECOLTE' AS table_hfsql, 'CAMPAGNE, IDAPPORTEURS' AS colonne, 'doublon (index unique CAMPAGNEIDAPPORTEURS)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."CAMPAGNE")::INTEGER AS k1, nullif(wdparse_import.nombre(s."IDAPPORTEURS"), 0)::BIGINT AS k2 FROM wdparse_import."DECLARATION_RECOLTE" s) k WHERE k1 IS NOT NULL AND k2 IS NOT NULL GROUP BY k1, k2 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'BASE_PAIEMENT_COLLECTE' AS table_hfsql, 'IDBASE_PAIEMENT_COLLECTE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."BASE_PAIEMENT_COLLECTE" s WHERE NOT wdparse_import.vide(s."IDBASE_PAIEMENT_COLLECTE") AND wdparse_import.nombre(s."IDBASE_PAIEMENT_COLLECTE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'BASE_PAIEMENT_COLLECTE' AS table_hfsql, 'IDBASE_PAIEMENT_COLLECTE' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."BASE_PAIEMENT_COLLECTE" s WHERE wdparse_import.vide(s."IDBASE_PAIEMENT_COLLECTE") AND wdparse_import.nombre(s."IDBASE_PAIEMENT_COLLECTE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'BASE_PAIEMENT_COLLECTE' AS table_hfsql, 'IDAPPORTEURS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."BASE_PAIEMENT_COLLECTE" s WHERE NOT wdparse_import.vide(s."IDAPPORTEURS") AND wdparse_import.nombre(s."IDAPPORTEURS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'BASE_PAIEMENT_COLLECTE' AS table_hfsql, 'CAMPAGNE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."BASE_PAIEMENT_COLLECTE" s WHERE NOT wdparse_import.vide(s."CAMPAGNE") AND wdparse_import.nombre(s."CAMPAGNE")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'BASE_PAIEMENT_COLLECTE' AS table_hfsql, 'ALCOOL' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."BASE_PAIEMENT_COLLECTE" s WHERE NOT wdparse_import.vide(s."ALCOOL") AND wdparse_import.nombre(s."ALCOOL")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'BASE_PAIEMENT_COLLECTE' AS table_hfsql, 'TARIF' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."BASE_PAIEMENT_COLLECTE" s WHERE NOT wdparse_import.vide(s."TARIF") AND wdparse_import.nombre(s."TARIF")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'BASE_PAIEMENT_COLLECTE' AS table_hfsql, 'MONTANT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."BASE_PAIEMENT_COLLECTE" s WHERE NOT wdparse_import.vide(s."MONTANT") AND wdparse_import.nombre(s."MONTANT")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'BASE_PAIEMENT_COLLECTE' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."BASE_PAIEMENT_COLLECTE" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'BASE_PAIEMENT_COLLECTE' AS table_hfsql, 'IDPREFACTURES_ENTETES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."BASE_PAIEMENT_COLLECTE" s WHERE NOT wdparse_import.vide(s."IDPREFACTURES_ENTETES") AND wdparse_import.nombre(s."IDPREFACTURES_ENTETES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'BASE_PAIEMENT_COLLECTE' AS table_hfsql, 'IDBASE_PAIEMENT_COLLECTE' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDBASE_PAIEMENT_COLLECTE")::BIGINT AS k1 FROM wdparse_import."BASE_PAIEMENT_COLLECTE" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'BASE_PAIEMENT_COLLECTE' AS table_hfsql, 'CAMPAGNE, IDAPPORTEURS' AS colonne, 'doublon (index unique CAMPAGNEIDAPPORTEURS)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."CAMPAGNE")::INTEGER AS k1, nullif(wdparse_import.nombre(s."IDAPPORTEURS"), 0)::BIGINT AS k2 FROM wdparse_import."BASE_PAIEMENT_COLLECTE" s) k WHERE k1 IS NOT NULL AND k2 IS NOT NULL GROUP BY k1, k2 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'APPORTEURS_CONTACTS' AS table_hfsql, 'IDAPPORTEURS_CONTACTS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS_CONTACTS" s WHERE NOT wdparse_import.vide(s."IDAPPORTEURS_CONTACTS") AND wdparse_import.nombre(s."IDAPPORTEURS_CONTACTS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTEURS_CONTACTS' AS table_hfsql, 'IDAPPORTEURS_CONTACTS' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS_CONTACTS" s WHERE wdparse_import.vide(s."IDAPPORTEURS_CONTACTS") AND wdparse_import.nombre(s."IDAPPORTEURS_CONTACTS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTEURS_CONTACTS' AS table_hfsql, 'IDCONTACTS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS_CONTACTS" s WHERE NOT wdparse_import.vide(s."IDCONTACTS") AND wdparse_import.nombre(s."IDCONTACTS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTEURS_CONTACTS' AS table_hfsql, 'IDAPPORTEURS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS_CONTACTS" s WHERE NOT wdparse_import.vide(s."IDAPPORTEURS") AND wdparse_import.nombre(s."IDAPPORTEURS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTEURS_CONTACTS' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS_CONTACTS" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTEURS_CONTACTS' AS table_hfsql, 'IDAPPORTEURS_CONTACTS' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDAPPORTEURS_CONTACTS")::BIGINT AS k1 FROM wdparse_import."APPORTEURS_CONTACTS" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'APPORTEURS_CONTACTS' AS table_hfsql, 'IDAPPORTEURS, IDCONTACTS' AS colonne, 'doublon (index unique IDAPPORTEURS_IDCONTACTS)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT nullif(wdparse_import.nombre(s."IDAPPORTEURS"), 0)::BIGINT AS k1, nullif(wdparse_import.nombre(s."IDCONTACTS"), 0)::BIGINT AS k2 FROM wdparse_import."APPORTEURS_CONTACTS" s) k WHERE k1 IS NOT NULL AND k2 IS NOT NULL GROUP BY k1, k2 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'CCCAVET4' AS table_hfsql, 'IDCCCAVET4' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."CCCAVET4" s WHERE NOT wdparse_import.vide(s."IDCCCAVET4") AND wdparse_import.nombre(s."IDCCCAVET4")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'CCCAVET4' AS table_hfsql, 'IDCCCAVET4' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."CCCAVET4" s WHERE wdparse_import.vide(s."IDCCCAVET4") AND wdparse_import.nombre(s."IDCCCAVET4")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'CCCAVET4' AS table_hfsql, 'T4RIBBANQ' AS colonne, 'texte de plus de 5 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CCCAVET4" s WHERE length(s."T4RIBBANQ") > 5) AS anomalies
UNION ALL
SELECT 'CCCAVET4' AS table_hfsql, 'T4RIBGUI' AS colonne, 'texte de plus de 5 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CCCAVET4" s WHERE length(s."T4RIBGUI") > 5) AS anomalies
UNION ALL
SELECT 'CCCAVET4' AS table_hfsql, 'T4RIBCPTE' AS colonne, 'texte de plus de 11 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CCCAVET4" s WHERE length(s."T4RIBCPTE") > 11) AS anomalies
UNION ALL
SELECT 'CCCAVET4' AS table_hfsql, 'T4RIBCLE' AS colonne, 'texte de plus de 2 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CCCAVET4" s WHERE length(s."T4RIBCLE") > 2) AS anomalies
UNION ALL
SELECT 'CCCAVET4' AS table_hfsql, 'T4RIBTITU' AS colonne, 'texte de plus de 30 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CCCAVET4" s WHERE length(s."T4RIBTITU") > 30) AS anomalies
UNION ALL
SELECT 'CCCAVET4' AS table_hfsql, 'T4RIBNOMBANQ' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CCCAVET4" s WHERE length(s."T4RIBNOMBANQ") > 20) AS anomalies
UNION ALL
SELECT 'CCCAVET4' AS table_hfsql, 'T4RIBADRBANQ' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CCCAVET4" s WHERE length(s."T4RIBADRBANQ") > 20) AS anomalies
UNION ALL
SELECT 'CCCAVET4' AS table_hfsql, 'T4RIBNO' AS colonne, 'texte de plus de 3 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CCCAVET4" s WHERE length(s."T4RIBNO") > 3) AS anomalies
UNION ALL
SELECT 'CCCAVET4' AS table_hfsql, 'T4BICCodeBANQ' AS colonne, 'texte de plus de 4 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CCCAVET4" s WHERE length(s."T4BICCodeBANQ") > 4) AS anomalies
UNION ALL
SELECT 'CCCAVET4' AS table_hfsql, 'T4BICCodeIsoPays' AS colonne, 'texte de plus de 2 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CCCAVET4" s WHERE length(s."T4BICCodeIsoPays") > 2) AS anomalies
UNION ALL
SELECT 'CCCAVET4' AS table_hfsql, 'T4BICLocalisation' AS colonne, 'texte de plus de 2 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CCCAVET4" s WHERE length(s."T4BICLocalisation") > 2) AS anomalies
UNION ALL
SELECT 'CCCAVET4' AS table_hfsql, 'T4BICBranchCode' AS colonne, 'texte de plus de 3 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CCCAVET4" s WHERE length(s."T4BICBranchCode") > 3) AS anomalies
UNION ALL
SELECT 'CCCAVET4' AS table_hfsql, 'T4IBANCodePays' AS colonne, 'texte de plus de 2 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CCCAVET4" s WHERE length(s."T4IBANCodePays") > 2) AS anomalies
UNION ALL
SELECT 'CCCAVET4' AS table_hfsql, 'T4IBANCle' AS colonne, 'texte de plus de 2 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CCCAVET4" s WHERE length(s."T4IBANCle") > 2) AS anomalies
UNION ALL
SELECT 'CCCAVET4' AS table_hfsql, 'T4IBANBBAN' AS colonne, 'texte de plus de 30 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CCCAVET4" s WHERE length(s."T4IBANBBAN") > 30) AS anomalies
UNION ALL
SELECT 'CCCAVET4' AS table_hfsql, 'T4RUM' AS colonne, 'texte de plus de 35 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CCCAVET4" s WHERE length(s."T4RUM") > 35) AS anomalies
UNION ALL
SELECT 'CCCAVET4' AS table_hfsql, 'T4RUMDATE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."CCCAVET4" s WHERE NOT wdparse_import.date_vide(s."T4RUMDATE") AND wdparse_import.date(s."T4RUMDATE") IS NULL) AS anomalies
UNION ALL
SELECT 'CCCAVET4' AS table_hfsql, 'T4RUMDATE' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."CCCAVET4" s WHERE wdparse_import.date_vide(s."T4RUMDATE") AND CASE WHEN wdparse_import.date_vide(s."T4RUMDATE") THEN DATE '1980-01-01' ELSE wdparse_import.date(s."T4RUMDATE") END IS NULL) AS anomalies
UNION ALL
SELECT 'CCCAVET4' AS table_hfsql, 'T4FRST' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."CCCAVET4" s WHERE NOT wdparse_import.vide(s."T4FRST") AND wdparse_import.booleen(s."T4FRST") IS NULL) AS anomalies
UNION ALL
SELECT 'CCCAVET4' AS table_hfsql, 'T4FRST' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."CCCAVET4" s WHERE wdparse_import.vide(s."T4FRST") AND CASE WHEN wdparse_import.vide(s."T4FRST") THEN FALSE ELSE wdparse_import.booleen(s."T4FRST") END IS NULL) AS anomalies
UNION ALL
SELECT 'CCCAVET4' AS table_hfsql, 'IDAPPORTEURS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."CCCAVET4" s WHERE NOT wdparse_import.vide(s."IDAPPORTEURS") AND wdparse_import.nombre(s."IDAPPORTEURS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'CCCAVET4' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."CCCAVET4" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'CCCAVET4' AS table_hfsql, 'CodePostal' AS colonne, 'texte de plus de 5 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CCCAVET4" s WHERE length(s."CodePostal") > 5) AS anomalies
UNION ALL
SELECT 'CCCAVET4' AS table_hfsql, 'Ville' AS colonne, 'texte de plus de 32 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CCCAVET4" s WHERE length(s."Ville") > 32) AS anomalies
UNION ALL
SELECT 'CCCAVET4' AS table_hfsql, 'IDPAYS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."CCCAVET4" s WHERE NOT wdparse_import.vide(s."IDPAYS") AND wdparse_import.nombre(s."IDPAYS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'CCCAVET4' AS table_hfsql, 'AdresseSpecifique' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."CCCAVET4" s WHERE NOT wdparse_import.vide(s."AdresseSpecifique") AND wdparse_import.booleen(s."AdresseSpecifique") IS NULL) AS anomalies
UNION ALL
SELECT 'CCCAVET4' AS table_hfsql, 'AdresseSpecifique' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."CCCAVET4" s WHERE wdparse_import.vide(s."AdresseSpecifique") AND CASE WHEN wdparse_import.vide(s."AdresseSpecifique") THEN FALSE ELSE wdparse_import.booleen(s."AdresseSpecifique") END IS NULL) AS anomalies
UNION ALL
SELECT 'CCCAVET4' AS table_hfsql, 'IDCCCAVET4' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDCCCAVET4")::BIGINT AS k1 FROM wdparse_import."CCCAVET4" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'CCCAVET4' AS table_hfsql, 'IDAPPORTEURS, T4RIBCLE, T4RIBNO' AS colonne, 'doublon (index unique T4CLE)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT nullif(wdparse_import.nombre(s."IDAPPORTEURS"), 0)::BIGINT AS k1, coalesce(s."T4RIBCLE", '') AS k2, coalesce(s."T4RIBNO", '') AS k3 FROM wdparse_import."CCCAVET4" s) k WHERE k1 IS NOT NULL AND k2 IS NOT NULL AND k3 IS NOT NULL GROUP BY k1, k2, k3 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'EMAILING_DETAIL' AS table_hfsql, 'IDEMAILING_DETAIL' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."EMAILING_DETAIL" s WHERE NOT wdparse_import.vide(s."IDEMAILING_DETAIL") AND wdparse_import.nombre(s."IDEMAILING_DETAIL")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'EMAILING_DETAIL' AS table_hfsql, 'IDEMAILING_DETAIL' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."EMAILING_DETAIL" s WHERE wdparse_import.vide(s."IDEMAILING_DETAIL") AND wdparse_import.nombre(s."IDEMAILING_DETAIL")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'EMAILING_DETAIL' AS table_hfsql, 'IDEMAILING_ENTETE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."EMAILING_DETAIL" s WHERE NOT wdparse_import.vide(s."IDEMAILING_ENTETE") AND wdparse_import.nombre(s."IDEMAILING_ENTETE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'EMAILING_DETAIL' AS table_hfsql, 'IDAPPORTEURS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."EMAILING_DETAIL" s WHERE NOT wdparse_import.vide(s."IDAPPORTEURS") AND wdparse_import.nombre(s."IDAPPORTEURS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'EMAILING_DETAIL' AS table_hfsql, 'ADRESSEEMAIL' AS colonne, 'texte de plus de 80 caractères' AS controle, (SELECT count(*) FROM wdparse_import."EMAILING_DETAIL" s WHERE length(s."ADRESSEEMAIL") > 80) AS anomalies
UNION ALL
SELECT 'EMAILING_DETAIL' AS table_hfsql, 'ENVOIPARCOURRIER' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."EMAILING_DETAIL" s WHERE NOT wdparse_import.vide(s."ENVOIPARCOURRIER") AND wdparse_import.booleen(s."ENVOIPARCOURRIER") IS NULL) AS anomalies
UNION ALL
SELECT 'EMAILING_DETAIL' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."EMAILING_DETAIL" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'EMAILING_DETAIL' AS table_hfsql, 'ADRESSEEMAIL2' AS colonne, 'texte de plus de 80 caractères' AS controle, (SELECT count(*) FROM wdparse_import."EMAILING_DETAIL" s WHERE length(s."ADRESSEEMAIL2") > 80) AS anomalies
UNION ALL
SELECT 'EMAILING_DETAIL' AS table_hfsql, 'ADRESSEEMAIL3' AS colonne, 'texte de plus de 80 caractères' AS controle, (SELECT count(*) FROM wdparse_import."EMAILING_DETAIL" s WHERE length(s."ADRESSEEMAIL3") > 80) AS anomalies
UNION ALL
SELECT 'EMAILING_DETAIL' AS table_hfsql, 'IDEMAILING_DETAIL' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDEMAILING_DETAIL")::BIGINT AS k1 FROM wdparse_import."EMAILING_DETAIL" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'EMAILING_ENTETE' AS table_hfsql, 'IDEMAILING_ENTETE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."EMAILING_ENTETE" s WHERE NOT wdparse_import.vide(s."IDEMAILING_ENTETE") AND wdparse_import.nombre(s."IDEMAILING_ENTETE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'EMAILING_ENTETE' AS table_hfsql, 'IDEMAILING_ENTETE' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."EMAILING_ENTETE" s WHERE wdparse_import.vide(s."IDEMAILING_ENTETE") AND wdparse_import.nombre(s."IDEMAILING_ENTETE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'EMAILING_ENTETE' AS table_hfsql, 'DATE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."EMAILING_ENTETE" s WHERE NOT wdparse_import.date_vide(s."DATE") AND wdparse_import.date(s."DATE") IS NULL) AS anomalies
UNION ALL
SELECT 'EMAILING_ENTETE' AS table_hfsql, 'HEURE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."EMAILING_ENTETE" s WHERE NOT wdparse_import.vide(s."HEURE") AND wdparse_import.heure(s."HEURE") IS NULL) AS anomalies
UNION ALL
SELECT 'EMAILING_ENTETE' AS table_hfsql, 'LIBELLE' AS colonne, 'texte de plus de 100 caractères' AS controle, (SELECT count(*) FROM wdparse_import."EMAILING_ENTETE" s WHERE length(s."LIBELLE") > 100) AS anomalies
UNION ALL
SELECT 'EMAILING_ENTETE' AS table_hfsql, 'OBJETDUMAIL' AS colonne, 'texte de plus de 100 caractères' AS controle, (SELECT count(*) FROM wdparse_import."EMAILING_ENTETE" s WHERE length(s."OBJETDUMAIL") > 100) AS anomalies
UNION ALL
SELECT 'EMAILING_ENTETE' AS table_hfsql, 'DEMANDEACCUSEDELECTURE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."EMAILING_ENTETE" s WHERE NOT wdparse_import.vide(s."DEMANDEACCUSEDELECTURE") AND wdparse_import.booleen(s."DEMANDEACCUSEDELECTURE") IS NULL) AS anomalies
UNION ALL
SELECT 'EMAILING_ENTETE' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."EMAILING_ENTETE" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'EMAILING_ENTETE' AS table_hfsql, 'PIECEJOINTE_COMPLEMENTAIRE_NOM' AS colonne, 'texte de plus de 255 caractères' AS controle, (SELECT count(*) FROM wdparse_import."EMAILING_ENTETE" s WHERE length(s."PIECEJOINTE_COMPLEMENTAIRE_NOM") > 255) AS anomalies
UNION ALL
SELECT 'EMAILING_ENTETE' AS table_hfsql, 'IDEMAILING_ENTETE' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDEMAILING_ENTETE")::BIGINT AS k1 FROM wdparse_import."EMAILING_ENTETE" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'EMAILING_DETAIL_CONTACTS' AS table_hfsql, 'IDEMAILING_DETAIL_CONTACTS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."EMAILING_DETAIL_CONTACTS" s WHERE NOT wdparse_import.vide(s."IDEMAILING_DETAIL_CONTACTS") AND wdparse_import.nombre(s."IDEMAILING_DETAIL_CONTACTS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'EMAILING_DETAIL_CONTACTS' AS table_hfsql, 'IDEMAILING_DETAIL_CONTACTS' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."EMAILING_DETAIL_CONTACTS" s WHERE wdparse_import.vide(s."IDEMAILING_DETAIL_CONTACTS") AND wdparse_import.nombre(s."IDEMAILING_DETAIL_CONTACTS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'EMAILING_DETAIL_CONTACTS' AS table_hfsql, 'IDCONTACTS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."EMAILING_DETAIL_CONTACTS" s WHERE NOT wdparse_import.vide(s."IDCONTACTS") AND wdparse_import.nombre(s."IDCONTACTS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'EMAILING_DETAIL_CONTACTS' AS table_hfsql, 'IDEMAILING_DETAIL' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."EMAILING_DETAIL_CONTACTS" s WHERE NOT wdparse_import.vide(s."IDEMAILING_DETAIL") AND wdparse_import.nombre(s."IDEMAILING_DETAIL")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'EMAILING_DETAIL_CONTACTS' AS table_hfsql, 'ADRESSEEMAIL' AS colonne, 'texte de plus de 80 caractères' AS controle, (SELECT count(*) FROM wdparse_import."EMAILING_DETAIL_CONTACTS" s WHERE length(s."ADRESSEEMAIL") > 80) AS anomalies
UNION ALL
SELECT 'EMAILING_DETAIL_CONTACTS' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."EMAILING_DETAIL_CONTACTS" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'EMAILING_DETAIL_CONTACTS' AS table_hfsql, 'IDEMAILING_DETAIL_CONTACTS' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDEMAILING_DETAIL_CONTACTS")::BIGINT AS k1 FROM wdparse_import."EMAILING_DETAIL_CONTACTS" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'EMAILING_DETAIL_CONTACTS' AS table_hfsql, 'IDEMAILING_DETAIL, IDCONTACTS' AS colonne, 'doublon (index unique IDEMAILING_DETAIL_IDCONTACTS)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT nullif(wdparse_import.nombre(s."IDEMAILING_DETAIL"), 0)::BIGINT AS k1, nullif(wdparse_import.nombre(s."IDCONTACTS"), 0)::BIGINT AS k2 FROM wdparse_import."EMAILING_DETAIL_CONTACTS" s) k WHERE k1 IS NOT NULL AND k2 IS NOT NULL GROUP BY k1, k2 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'TYPE_APPORTEUR' AS table_hfsql, 'IDTYPE_APPORTEUR' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."TYPE_APPORTEUR" s WHERE NOT wdparse_import.vide(s."IDTYPE_APPORTEUR") AND wdparse_import.nombre(s."IDTYPE_APPORTEUR")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'TYPE_APPORTEUR' AS table_hfsql, 'IDTYPE_APPORTEUR' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."TYPE_APPORTEUR" s WHERE wdparse_import.vide(s."IDTYPE_APPORTEUR") AND wdparse_import.nombre(s."IDTYPE_APPORTEUR")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'TYPE_APPORTEUR' AS table_hfsql, 'CODE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."TYPE_APPORTEUR" s WHERE length(s."CODE") > 20) AS anomalies
UNION ALL
SELECT 'TYPE_APPORTEUR' AS table_hfsql, 'LIBELLE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."TYPE_APPORTEUR" s WHERE length(s."LIBELLE") > 50) AS anomalies
UNION ALL
SELECT 'TYPE_APPORTEUR' AS table_hfsql, 'TYPE_TRAITEMENT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."TYPE_APPORTEUR" s WHERE NOT wdparse_import.vide(s."TYPE_TRAITEMENT") AND wdparse_import.nombre(s."TYPE_TRAITEMENT")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'TYPE_APPORTEUR' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."TYPE_APPORTEUR" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'TYPE_APPORTEUR' AS table_hfsql, 'IDTYPE_APPORTEUR' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDTYPE_APPORTEUR")::BIGINT AS k1 FROM wdparse_import."TYPE_APPORTEUR" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'TYPE_APPORTEUR' AS table_hfsql, 'CODE' AS colonne, 'doublon (contrainte unique)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT s."CODE" AS k1 FROM wdparse_import."TYPE_APPORTEUR" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'RACINE_COMPTABLE' AS table_hfsql, 'IDRACINE_COMPTABLE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."RACINE_COMPTABLE" s WHERE NOT wdparse_import.vide(s."IDRACINE_COMPTABLE") AND wdparse_import.nombre(s."IDRACINE_COMPTABLE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'RACINE_COMPTABLE' AS table_hfsql, 'IDRACINE_COMPTABLE' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."RACINE_COMPTABLE" s WHERE wdparse_import.vide(s."IDRACINE_COMPTABLE") AND wdparse_import.nombre(s."IDRACINE_COMPTABLE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'RACINE_COMPTABLE' AS table_hfsql, 'CODE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."RACINE_COMPTABLE" s WHERE length(s."CODE") > 20) AS anomalies
UNION ALL
SELECT 'RACINE_COMPTABLE' AS table_hfsql, 'LIBELLE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."RACINE_COMPTABLE" s WHERE length(s."LIBELLE") > 50) AS anomalies
UNION ALL
SELECT 'RACINE_COMPTABLE' AS table_hfsql, 'RACINE_COMPTABLE' AS colonne, 'texte de plus de 8 caractères' AS controle, (SELECT count(*) FROM wdparse_import."RACINE_COMPTABLE" s WHERE length(s."RACINE_COMPTABLE") > 8) AS anomalies
UNION ALL
SELECT 'RACINE_COMPTABLE' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."RACINE_COMPTABLE" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'RACINE_COMPTABLE' AS table_hfsql, 'IDRACINE_COMPTABLE' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDRACINE_COMPTABLE")::BIGINT AS k1 FROM wdparse_import."RACINE_COMPTABLE" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'RACINE_COMPTABLE' AS table_hfsql, 'CODE' AS colonne, 'doublon (contrainte unique)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT s."CODE" AS k1 FROM wdparse_import."RACINE_COMPTABLE" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'DISTILLERIE_APPORTEUSE' AS table_hfsql, 'IDDISTILLERIE_APPORTEUSE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."DISTILLERIE_APPORTEUSE" s WHERE NOT wdparse_import.vide(s."IDDISTILLERIE_APPORTEUSE") AND wdparse_import.nombre(s."IDDISTILLERIE_APPORTEUSE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'DISTILLERIE_APPORTEUSE' AS table_hfsql, 'IDDISTILLERIE_APPORTEUSE' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."DISTILLERIE_APPORTEUSE" s WHERE wdparse_import.vide(s."IDDISTILLERIE_APPORTEUSE") AND wdparse_import.nombre(s."IDDISTILLERIE_APPORTEUSE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'DISTILLERIE_APPORTEUSE' AS table_hfsql, 'CODE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."DISTILLERIE_APPORTEUSE" s WHERE length(s."CODE") > 20) AS anomalies
UNION ALL
SELECT 'DISTILLERIE_APPORTEUSE' AS table_hfsql, 'LIBELLE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."DISTILLERIE_APPORTEUSE" s WHERE length(s."LIBELLE") > 50) AS anomalies
UNION ALL
SELECT 'DISTILLERIE_APPORTEUSE' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."DISTILLERIE_APPORTEUSE" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'DISTILLERIE_APPORTEUSE' AS table_hfsql, 'IDDISTILLERIE_APPORTEUSE' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDDISTILLERIE_APPORTEUSE")::BIGINT AS k1 FROM wdparse_import."DISTILLERIE_APPORTEUSE" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'DISTILLERIE_APPORTEUSE' AS table_hfsql, 'CODE' AS colonne, 'doublon (contrainte unique)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT s."CODE" AS k1 FROM wdparse_import."DISTILLERIE_APPORTEUSE" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES' AS table_hfsql, 'IDOPERATIONS_LIGNES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES" s WHERE NOT wdparse_import.vide(s."IDOPERATIONS_LIGNES") AND wdparse_import.nombre(s."IDOPERATIONS_LIGNES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES' AS table_hfsql, 'IDOPERATIONS_LIGNES' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES" s WHERE wdparse_import.vide(s."IDOPERATIONS_LIGNES") AND wdparse_import.nombre(s."IDOPERATIONS_LIGNES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES' AS table_hfsql, 'IDOPERATIONS_ENTETES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES" s WHERE NOT wdparse_import.vide(s."IDOPERATIONS_ENTETES") AND wdparse_import.nombre(s."IDOPERATIONS_ENTETES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES' AS table_hfsql, 'IDPRODUITS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES" s WHERE NOT wdparse_import.vide(s."IDPRODUITS") AND wdparse_import.nombre(s."IDPRODUITS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES' AS table_hfsql, 'LIBELLE_PRODUIT' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES" s WHERE length(s."LIBELLE_PRODUIT") > 50) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES' AS table_hfsql, 'IDPRODUITS_DOUANES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES" s WHERE NOT wdparse_import.vide(s."IDPRODUITS_DOUANES") AND wdparse_import.nombre(s."IDPRODUITS_DOUANES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES' AS table_hfsql, 'LIBELLE_PRODUIT_DOUANE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES" s WHERE length(s."LIBELLE_PRODUIT_DOUANE") > 50) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES' AS table_hfsql, 'ID_CATEGORIE_PRODUIT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES" s WHERE NOT wdparse_import.vide(s."ID_CATEGORIE_PRODUIT") AND wdparse_import.nombre(s."ID_CATEGORIE_PRODUIT")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES' AS table_hfsql, 'CODE_CATEGORIE_PRODUIT' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES" s WHERE length(s."CODE_CATEGORIE_PRODUIT") > 20) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES' AS table_hfsql, 'IDTYPES_DROITS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES" s WHERE NOT wdparse_import.vide(s."IDTYPES_DROITS") AND wdparse_import.nombre(s."IDTYPES_DROITS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES' AS table_hfsql, 'LIBELLE_TYPE_DROIT' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES" s WHERE length(s."LIBELLE_TYPE_DROIT") > 50) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES' AS table_hfsql, 'DROIT_CIRCULATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES" s WHERE NOT wdparse_import.vide(s."DROIT_CIRCULATION") AND wdparse_import.nombre(s."DROIT_CIRCULATION")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES' AS table_hfsql, 'DROIT_SECU' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES" s WHERE NOT wdparse_import.vide(s."DROIT_SECU") AND wdparse_import.nombre(s."DROIT_SECU")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES' AS table_hfsql, 'IDFAMILLES_PRODUITS_DOUANES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES" s WHERE NOT wdparse_import.vide(s."IDFAMILLES_PRODUITS_DOUANES") AND wdparse_import.nombre(s."IDFAMILLES_PRODUITS_DOUANES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES' AS table_hfsql, 'LIBELLE_FAMILLE_PRODUIT_DOUANE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES" s WHERE length(s."LIBELLE_FAMILLE_PRODUIT_DOUANE") > 50) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES' AS table_hfsql, 'IDUNITES_STOCKAGES_1' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES" s WHERE NOT wdparse_import.vide(s."IDUNITES_STOCKAGES_1") AND wdparse_import.nombre(s."IDUNITES_STOCKAGES_1")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES' AS table_hfsql, 'LIBELLE_UNITE_1' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES" s WHERE length(s."LIBELLE_UNITE_1") > 50) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES' AS table_hfsql, 'IDUNITES_STOCKAGES_2' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES" s WHERE NOT wdparse_import.vide(s."IDUNITES_STOCKAGES_2") AND wdparse_import.nombre(s."IDUNITES_STOCKAGES_2")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES' AS table_hfsql, 'LIBELLE_UNITE_2' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES" s WHERE length(s."LIBELLE_UNITE_2") > 50) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES' AS table_hfsql, 'IDFAMILLES_PRODUITS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES" s WHERE NOT wdparse_import.vide(s."IDFAMILLES_PRODUITS") AND wdparse_import.nombre(s."IDFAMILLES_PRODUITS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES' AS table_hfsql, 'LIBELLE_FAMILLE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES" s WHERE length(s."LIBELLE_FAMILLE") > 50) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES' AS table_hfsql, 'DEGRE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES" s WHERE NOT wdparse_import.vide(s."DEGRE") AND wdparse_import.nombre(s."DEGRE")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES' AS table_hfsql, 'CAPACITE_BOUTEILLE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES" s WHERE NOT wdparse_import.vide(s."CAPACITE_BOUTEILLE") AND wdparse_import.nombre(s."CAPACITE_BOUTEILLE")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES' AS table_hfsql, 'PRODUIT_ENTREE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES" s WHERE NOT wdparse_import.vide(s."PRODUIT_ENTREE") AND wdparse_import.booleen(s."PRODUIT_ENTREE") IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES' AS table_hfsql, 'QTE_ENTREE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES" s WHERE NOT wdparse_import.vide(s."QTE_ENTREE") AND wdparse_import.nombre(s."QTE_ENTREE")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES' AS table_hfsql, 'QTE_PIQUETTE_ENTREE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES" s WHERE NOT wdparse_import.vide(s."QTE_PIQUETTE_ENTREE") AND wdparse_import.nombre(s."QTE_PIQUETTE_ENTREE")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES' AS table_hfsql, 'QTE_SORTIE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES" s WHERE NOT wdparse_import.vide(s."QTE_SORTIE") AND wdparse_import.nombre(s."QTE_SORTIE")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES' AS table_hfsql, 'QTE_PIQUETTE_SORTIE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES" s WHERE NOT wdparse_import.vide(s."QTE_PIQUETTE_SORTIE") AND wdparse_import.nombre(s."QTE_PIQUETTE_SORTIE")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES' AS table_hfsql, 'QTE_CONSTATEE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES" s WHERE NOT wdparse_import.vide(s."QTE_CONSTATEE") AND wdparse_import.nombre(s."QTE_CONSTATEE")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES' AS table_hfsql, 'QTE_PIQUETTE_CONSTATEE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES" s WHERE NOT wdparse_import.vide(s."QTE_PIQUETTE_CONSTATEE") AND wdparse_import.nombre(s."QTE_PIQUETTE_CONSTATEE")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES' AS table_hfsql, 'IDCUVES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES" s WHERE NOT wdparse_import.vide(s."IDCUVES") AND wdparse_import.nombre(s."IDCUVES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES' AS table_hfsql, 'LIBELLE_CUVE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES" s WHERE length(s."LIBELLE_CUVE") > 50) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES' AS table_hfsql, 'QTE_ALCOOL_ENTREE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES" s WHERE NOT wdparse_import.vide(s."QTE_ALCOOL_ENTREE") AND wdparse_import.nombre(s."QTE_ALCOOL_ENTREE")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES' AS table_hfsql, 'QTE_ALCOOL_SORTIE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES" s WHERE NOT wdparse_import.vide(s."QTE_ALCOOL_SORTIE") AND wdparse_import.nombre(s."QTE_ALCOOL_SORTIE")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES' AS table_hfsql, 'QTE_ALCOOL_CONSTATEE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES" s WHERE NOT wdparse_import.vide(s."QTE_ALCOOL_CONSTATEE") AND wdparse_import.nombre(s."QTE_ALCOOL_CONSTATEE")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES' AS table_hfsql, 'VOLUME_ALCOOL' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES" s WHERE NOT wdparse_import.vide(s."VOLUME_ALCOOL") AND wdparse_import.nombre(s."VOLUME_ALCOOL")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES' AS table_hfsql, 'VOLUME' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES" s WHERE NOT wdparse_import.vide(s."VOLUME") AND wdparse_import.nombre(s."VOLUME")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES' AS table_hfsql, 'IDOPERATIONS_LIGNES' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDOPERATIONS_LIGNES")::BIGINT AS k1 FROM wdparse_import."OPERATIONS_LIGNES" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'CAMPAGNES' AS table_hfsql, 'IDCAMPAGNES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."CAMPAGNES" s WHERE NOT wdparse_import.vide(s."IDCAMPAGNES") AND wdparse_import.nombre(s."IDCAMPAGNES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'CAMPAGNES' AS table_hfsql, 'IDCAMPAGNES' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."CAMPAGNES" s WHERE wdparse_import.vide(s."IDCAMPAGNES") AND wdparse_import.nombre(s."IDCAMPAGNES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'CAMPAGNES' AS table_hfsql, 'CAMPAGNE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."CAMPAGNES" s WHERE NOT wdparse_import.vide(s."CAMPAGNE") AND wdparse_import.nombre(s."CAMPAGNE")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'CAMPAGNES' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."CAMPAGNES" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'CAMPAGNES' AS table_hfsql, 'IDCAMPAGNES' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDCAMPAGNES")::BIGINT AS k1 FROM wdparse_import."CAMPAGNES" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'CAMPAGNES' AS table_hfsql, 'CAMPAGNE' AS colonne, 'doublon (contrainte unique)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."CAMPAGNE")::INTEGER AS k1 FROM wdparse_import."CAMPAGNES" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'COMPTEURS' AS table_hfsql, 'IDCOMPTEURS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."COMPTEURS" s WHERE NOT wdparse_import.vide(s."IDCOMPTEURS") AND wdparse_import.nombre(s."IDCOMPTEURS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'COMPTEURS' AS table_hfsql, 'IDCOMPTEURS' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."COMPTEURS" s WHERE wdparse_import.vide(s."IDCOMPTEURS") AND wdparse_import.nombre(s."IDCOMPTEURS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'COMPTEURS' AS table_hfsql, 'COMPTEUR_OPERATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."COMPTEURS" s WHERE NOT wdparse_import.vide(s."COMPTEUR_OPERATION") AND wdparse_import.nombre(s."COMPTEUR_OPERATION")::NUMERIC(20) IS NULL) AS anomalies
UNION ALL
SELECT 'COMPTEURS' AS table_hfsql, 'COMPTEUR_PARTS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."COMPTEURS" s WHERE NOT wdparse_import.vide(s."COMPTEUR_PARTS") AND wdparse_import.nombre(s."COMPTEUR_PARTS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'COMPTEURS' AS table_hfsql, 'COMPTEUR_REPARTITIONS_APPORTS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."COMPTEURS" s WHERE NOT wdparse_import.vide(s."COMPTEUR_REPARTITIONS_APPORTS") AND wdparse_import.nombre(s."COMPTEUR_REPARTITIONS_APPORTS")::NUMERIC(20) IS NULL) AS anomalies
UNION ALL
SELECT 'COMPTEURS' AS table_hfsql, 'COMPTEUR_PREFACTURES_COLLECTES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."COMPTEURS" s WHERE NOT wdparse_import.vide(s."COMPTEUR_PREFACTURES_COLLECTES") AND wdparse_import.nombre(s."COMPTEUR_PREFACTURES_COLLECTES")::NUMERIC(20) IS NULL) AS anomalies
UNION ALL
SELECT 'COMPTEURS' AS table_hfsql, 'COMPTEUR_PREFACTURES_APPORTS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."COMPTEURS" s WHERE NOT wdparse_import.vide(s."COMPTEUR_PREFACTURES_APPORTS") AND wdparse_import.nombre(s."COMPTEUR_PREFACTURES_APPORTS")::NUMERIC(20) IS NULL) AS anomalies
UNION ALL
SELECT 'COMPTEURS' AS table_hfsql, 'COMPTEUR_PREFACTURES_MANUELS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."COMPTEURS" s WHERE NOT wdparse_import.vide(s."COMPTEUR_PREFACTURES_MANUELS") AND wdparse_import.nombre(s."COMPTEUR_PREFACTURES_MANUELS")::NUMERIC(20) IS NULL) AS anomalies
UNION ALL
SELECT 'COMPTEURS' AS table_hfsql, 'COMPTEUR_FACTURES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."COMPTEURS" s WHERE NOT wdparse_import.vide(s."COMPTEUR_FACTURES") AND wdparse_import.nombre(s."COMPTEUR_FACTURES")::NUMERIC(20) IS NULL) AS anomalies
UNION ALL
SELECT 'COMPTEURS' AS table_hfsql, 'COMPTEUR_CPT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."COMPTEURS" s WHERE NOT wdparse_import.vide(s."COMPTEUR_CPT") AND wdparse_import.nombre(s."COMPTEUR_CPT")::NUMERIC(20) IS NULL) AS anomalies
UNION ALL
SELECT 'COMPTEURS' AS table_hfsql, 'COMPTEUR_DAE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."COMPTEURS" s WHERE NOT wdparse_import.vide(s."COMPTEUR_DAE") AND wdparse_import.nombre(s."COMPTEUR_DAE")::NUMERIC(20) IS NULL) AS anomalies
UNION ALL
SELECT 'COMPTEURS' AS table_hfsql, 'COMPTEUR_DSAE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."COMPTEURS" s WHERE NOT wdparse_import.vide(s."COMPTEUR_DSAE") AND wdparse_import.nombre(s."COMPTEUR_DSAE")::NUMERIC(20) IS NULL) AS anomalies
UNION ALL
SELECT 'COMPTEURS' AS table_hfsql, 'COMPTEUR_PREFACTURES_GROUPEMENTS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."COMPTEURS" s WHERE NOT wdparse_import.vide(s."COMPTEUR_PREFACTURES_GROUPEMENTS") AND wdparse_import.nombre(s."COMPTEUR_PREFACTURES_GROUPEMENTS")::NUMERIC(20) IS NULL) AS anomalies
UNION ALL
SELECT 'COMPTEURS' AS table_hfsql, 'IDCOMPTEURS' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDCOMPTEURS")::BIGINT AS k1 FROM wdparse_import."COMPTEURS" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'TYPEVIN' AS table_hfsql, 'IDTYPEVIN' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."TYPEVIN" s WHERE NOT wdparse_import.vide(s."IDTYPEVIN") AND wdparse_import.nombre(s."IDTYPEVIN")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'TYPEVIN' AS table_hfsql, 'IDTYPEVIN' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."TYPEVIN" s WHERE wdparse_import.vide(s."IDTYPEVIN") AND wdparse_import.nombre(s."IDTYPEVIN")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'TYPEVIN' AS table_hfsql, 'CODE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."TYPEVIN" s WHERE length(s."CODE") > 20) AS anomalies
UNION ALL
SELECT 'TYPEVIN' AS table_hfsql, 'LIBELLE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."TYPEVIN" s WHERE length(s."LIBELLE") > 50) AS anomalies
UNION ALL
SELECT 'TYPEVIN' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."TYPEVIN" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'TYPEVIN' AS table_hfsql, 'IDTYPEVIN' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDTYPEVIN")::BIGINT AS k1 FROM wdparse_import."TYPEVIN" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'TYPEVIN' AS table_hfsql, 'CODE' AS colonne, 'doublon (contrainte unique)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT s."CODE" AS k1 FROM wdparse_import."TYPEVIN" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'APPORT_FAMILLE' AS table_hfsql, 'IDAPPORT_FAMILLE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_FAMILLE" s WHERE NOT wdparse_import.vide(s."IDAPPORT_FAMILLE") AND wdparse_import.nombre(s."IDAPPORT_FAMILLE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_FAMILLE' AS table_hfsql, 'IDAPPORT_FAMILLE' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_FAMILLE" s WHERE wdparse_import.vide(s."IDAPPORT_FAMILLE") AND wdparse_import.nombre(s."IDAPPORT_FAMILLE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_FAMILLE' AS table_hfsql, 'CODE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_FAMILLE" s WHERE length(s."CODE") > 20) AS anomalies
UNION ALL
SELECT 'APPORT_FAMILLE' AS table_hfsql, 'LIBELLE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_FAMILLE" s WHERE length(s."LIBELLE") > 50) AS anomalies
UNION ALL
SELECT 'APPORT_FAMILLE' AS table_hfsql, 'CVOL' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_FAMILLE" s WHERE NOT wdparse_import.vide(s."CVOL") AND wdparse_import.booleen(s."CVOL") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_FAMILLE' AS table_hfsql, 'CDEG' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_FAMILLE" s WHERE NOT wdparse_import.vide(s."CDEG") AND wdparse_import.booleen(s."CDEG") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_FAMILLE' AS table_hfsql, 'CALC' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_FAMILLE" s WHERE NOT wdparse_import.vide(s."CALC") AND wdparse_import.booleen(s."CALC") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_FAMILLE' AS table_hfsql, 'APURATION' AS colonne, 'texte de plus de 4 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_FAMILLE" s WHERE length(s."APURATION") > 4) AS anomalies
UNION ALL
SELECT 'APPORT_FAMILLE' AS table_hfsql, 'ABRUT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_FAMILLE" s WHERE NOT wdparse_import.vide(s."ABRUT") AND wdparse_import.booleen(s."ABRUT") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_FAMILLE' AS table_hfsql, 'ATARE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_FAMILLE" s WHERE NOT wdparse_import.vide(s."ATARE") AND wdparse_import.booleen(s."ATARE") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_FAMILLE' AS table_hfsql, 'ANET' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_FAMILLE" s WHERE NOT wdparse_import.vide(s."ANET") AND wdparse_import.booleen(s."ANET") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_FAMILLE' AS table_hfsql, 'AVOL' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_FAMILLE" s WHERE NOT wdparse_import.vide(s."AVOL") AND wdparse_import.booleen(s."AVOL") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_FAMILLE' AS table_hfsql, 'ADEGRE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_FAMILLE" s WHERE NOT wdparse_import.vide(s."ADEGRE") AND wdparse_import.booleen(s."ADEGRE") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_FAMILLE' AS table_hfsql, 'AALC' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_FAMILLE" s WHERE NOT wdparse_import.vide(s."AALC") AND wdparse_import.booleen(s."AALC") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_FAMILLE' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_FAMILLE" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_FAMILLE' AS table_hfsql, 'IDAPPORT_FAMILLE' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDAPPORT_FAMILLE")::BIGINT AS k1 FROM wdparse_import."APPORT_FAMILLE" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'APPORT_FAMILLE' AS table_hfsql, 'CODE' AS colonne, 'doublon (contrainte unique)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT s."CODE" AS k1 FROM wdparse_import."APPORT_FAMILLE" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'APPORT_TYPE' AS table_hfsql, 'IDAPPORT_TYPE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TYPE" s WHERE NOT wdparse_import.vide(s."IDAPPORT_TYPE") AND wdparse_import.nombre(s."IDAPPORT_TYPE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_TYPE' AS table_hfsql, 'IDAPPORT_TYPE' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TYPE" s WHERE wdparse_import.vide(s."IDAPPORT_TYPE") AND wdparse_import.nombre(s."IDAPPORT_TYPE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_TYPE' AS table_hfsql, 'CODE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TYPE" s WHERE length(s."CODE") > 20) AS anomalies
UNION ALL
SELECT 'APPORT_TYPE' AS table_hfsql, 'LIBELLE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TYPE" s WHERE length(s."LIBELLE") > 50) AS anomalies
UNION ALL
SELECT 'APPORT_TYPE' AS table_hfsql, 'IDAPPORT_FAMILLE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TYPE" s WHERE NOT wdparse_import.vide(s."IDAPPORT_FAMILLE") AND wdparse_import.nombre(s."IDAPPORT_FAMILLE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_TYPE' AS table_hfsql, 'SANSCONTRAT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TYPE" s WHERE NOT wdparse_import.vide(s."SANSCONTRAT") AND wdparse_import.booleen(s."SANSCONTRAT") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_TYPE' AS table_hfsql, 'TVP' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TYPE" s WHERE NOT wdparse_import.vide(s."TVP") AND wdparse_import.nombre(s."TVP")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_TYPE' AS table_hfsql, 'TVM' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TYPE" s WHERE NOT wdparse_import.vide(s."TVM") AND wdparse_import.nombre(s."TVM")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_TYPE' AS table_hfsql, 'TDP' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TYPE" s WHERE NOT wdparse_import.vide(s."TDP") AND wdparse_import.nombre(s."TDP")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_TYPE' AS table_hfsql, 'TCLIENTX' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TYPE" s WHERE NOT wdparse_import.vide(s."TCLIENTX") AND wdparse_import.nombre(s."TCLIENTX")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_TYPE' AS table_hfsql, 'TAP' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TYPE" s WHERE NOT wdparse_import.vide(s."TAP") AND wdparse_import.nombre(s."TAP")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_TYPE' AS table_hfsql, 'TAM' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TYPE" s WHERE NOT wdparse_import.vide(s."TAM") AND wdparse_import.nombre(s."TAM")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_TYPE' AS table_hfsql, 'MODEECH' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TYPE" s WHERE NOT wdparse_import.vide(s."MODEECH") AND wdparse_import.nombre(s."MODEECH")::SMALLINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_TYPE' AS table_hfsql, 'BPDAPP' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TYPE" s WHERE NOT wdparse_import.vide(s."BPDAPP") AND wdparse_import.nombre(s."BPDAPP")::SMALLINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_TYPE' AS table_hfsql, 'NBRMOIS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TYPE" s WHERE NOT wdparse_import.vide(s."NBRMOIS") AND wdparse_import.nombre(s."NBRMOIS")::SMALLINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_TYPE' AS table_hfsql, 'NBRJOURS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TYPE" s WHERE NOT wdparse_import.vide(s."NBRJOURS") AND wdparse_import.nombre(s."NBRJOURS")::SMALLINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_TYPE' AS table_hfsql, 'DTECH' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TYPE" s WHERE NOT wdparse_import.date_vide(s."DTECH") AND wdparse_import.date(s."DTECH") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_TYPE' AS table_hfsql, 'TAUXR' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TYPE" s WHERE NOT wdparse_import.vide(s."TAUXR") AND wdparse_import.nombre(s."TAUXR")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_TYPE' AS table_hfsql, 'TAUXP' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TYPE" s WHERE NOT wdparse_import.vide(s."TAUXP") AND wdparse_import.nombre(s."TAUXP")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_TYPE' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TYPE" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_TYPE' AS table_hfsql, 'CodeFrAgriMer' AS colonne, 'texte de plus de 4 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TYPE" s WHERE length(s."CodeFrAgriMer") > 4) AS anomalies
UNION ALL
SELECT 'APPORT_TYPE' AS table_hfsql, 'CodeFrAgriMerTypeVin' AS colonne, 'texte de plus de 5 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TYPE" s WHERE length(s."CodeFrAgriMerTypeVin") > 5) AS anomalies
UNION ALL
SELECT 'APPORT_TYPE' AS table_hfsql, 'APPORTPERIODEDEBUT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TYPE" s WHERE NOT wdparse_import.date_vide(s."APPORTPERIODEDEBUT") AND wdparse_import.date(s."APPORTPERIODEDEBUT") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_TYPE' AS table_hfsql, 'APPORTPERIODEFIN' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TYPE" s WHERE NOT wdparse_import.date_vide(s."APPORTPERIODEFIN") AND wdparse_import.date(s."APPORTPERIODEFIN") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_TYPE' AS table_hfsql, 'APPORTANNEEDEBUT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TYPE" s WHERE NOT wdparse_import.vide(s."APPORTANNEEDEBUT") AND wdparse_import.nombre(s."APPORTANNEEDEBUT")::SMALLINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_TYPE' AS table_hfsql, 'APPORTANNEEFIN' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TYPE" s WHERE NOT wdparse_import.vide(s."APPORTANNEEFIN") AND wdparse_import.nombre(s."APPORTANNEEFIN")::SMALLINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_TYPE' AS table_hfsql, 'IDAPPORT_TYPE' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDAPPORT_TYPE")::BIGINT AS k1 FROM wdparse_import."APPORT_TYPE" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'APPORT_TYPE' AS table_hfsql, 'CODE' AS colonne, 'doublon (contrainte unique)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT s."CODE" AS k1 FROM wdparse_import."APPORT_TYPE" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'CLIENTS' AS table_hfsql, 'IDCLIENTS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."CLIENTS" s WHERE NOT wdparse_import.vide(s."IDCLIENTS") AND wdparse_import.nombre(s."IDCLIENTS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'CLIENTS' AS table_hfsql, 'IDCLIENTS' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."CLIENTS" s WHERE wdparse_import.vide(s."IDCLIENTS") AND wdparse_import.nombre(s."IDCLIENTS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'CLIENTS' AS table_hfsql, 'CODE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CLIENTS" s WHERE length(s."CODE") > 20) AS anomalies
UNION ALL
SELECT 'CLIENTS' AS table_hfsql, 'RAISON_SOCIALE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CLIENTS" s WHERE length(s."RAISON_SOCIALE") > 50) AS anomalies
UNION ALL
SELECT 'CLIENTS' AS table_hfsql, 'NOM' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CLIENTS" s WHERE length(s."NOM") > 50) AS anomalies
UNION ALL
SELECT 'CLIENTS' AS table_hfsql, 'PRENOM' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CLIENTS" s WHERE length(s."PRENOM") > 50) AS anomalies
UNION ALL
SELECT 'CLIENTS' AS table_hfsql, 'ADRESSE1' AS colonne, 'texte de plus de 100 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CLIENTS" s WHERE length(s."ADRESSE1") > 100) AS anomalies
UNION ALL
SELECT 'CLIENTS' AS table_hfsql, 'ADRESSE2' AS colonne, 'texte de plus de 100 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CLIENTS" s WHERE length(s."ADRESSE2") > 100) AS anomalies
UNION ALL
SELECT 'CLIENTS' AS table_hfsql, 'CODEPOSTAL' AS colonne, 'texte de plus de 10 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CLIENTS" s WHERE length(s."CODEPOSTAL") > 10) AS anomalies
UNION ALL
SELECT 'CLIENTS' AS table_hfsql, 'VILLE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CLIENTS" s WHERE length(s."VILLE") > 50) AS anomalies
UNION ALL
SELECT 'CLIENTS' AS table_hfsql, 'TELEPHONE1' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CLIENTS" s WHERE length(s."TELEPHONE1") > 20) AS anomalies
UNION ALL
SELECT 'CLIENTS' AS table_hfsql, 'TELEPHONE2' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CLIENTS" s WHERE length(s."TELEPHONE2") > 20) AS anomalies
UNION ALL
SELECT 'CLIENTS' AS table_hfsql, 'TELEPHONEPORTABLE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CLIENTS" s WHERE length(s."TELEPHONEPORTABLE") > 20) AS anomalies
UNION ALL
SELECT 'CLIENTS' AS table_hfsql, 'TELECOPIE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CLIENTS" s WHERE length(s."TELECOPIE") > 20) AS anomalies
UNION ALL
SELECT 'CLIENTS' AS table_hfsql, 'ADRESSEEMAIL' AS colonne, 'texte de plus de 80 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CLIENTS" s WHERE length(s."ADRESSEEMAIL") > 80) AS anomalies
UNION ALL
SELECT 'CLIENTS' AS table_hfsql, 'ADRESSESITE' AS colonne, 'texte de plus de 80 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CLIENTS" s WHERE length(s."ADRESSESITE") > 80) AS anomalies
UNION ALL
SELECT 'CLIENTS' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."CLIENTS" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'CLIENTS' AS table_hfsql, 'PAYS' AS colonne, 'texte de plus de 3 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CLIENTS" s WHERE length(s."PAYS") > 3) AS anomalies
UNION ALL
SELECT 'CLIENTS' AS table_hfsql, 'NUM_TVA' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CLIENTS" s WHERE length(s."NUM_TVA") > 20) AS anomalies
UNION ALL
SELECT 'CLIENTS' AS table_hfsql, 'NUM_ACCISE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CLIENTS" s WHERE length(s."NUM_ACCISE") > 20) AS anomalies
UNION ALL
SELECT 'CLIENTS' AS table_hfsql, 'IDCLIENTS' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDCLIENTS")::BIGINT AS k1 FROM wdparse_import."CLIENTS" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'CLIENTS' AS table_hfsql, 'CODE' AS colonne, 'doublon (contrainte unique)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT s."CODE" AS k1 FROM wdparse_import."CLIENTS" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'TEXTE_COURRIER' AS table_hfsql, 'IDTEXTE_COURRIER' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."TEXTE_COURRIER" s WHERE NOT wdparse_import.vide(s."IDTEXTE_COURRIER") AND wdparse_import.nombre(s."IDTEXTE_COURRIER")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'TEXTE_COURRIER' AS table_hfsql, 'IDTEXTE_COURRIER' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."TEXTE_COURRIER" s WHERE wdparse_import.vide(s."IDTEXTE_COURRIER") AND wdparse_import.nombre(s."IDTEXTE_COURRIER")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'TEXTE_COURRIER' AS table_hfsql, 'CODE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."TEXTE_COURRIER" s WHERE length(s."CODE") > 20) AS anomalies
UNION ALL
SELECT 'TEXTE_COURRIER' AS table_hfsql, 'LIBELLE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."TEXTE_COURRIER" s WHERE length(s."LIBELLE") > 50) AS anomalies
UNION ALL
SELECT 'TEXTE_COURRIER' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."TEXTE_COURRIER" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'TEXTE_COURRIER' AS table_hfsql, 'IDTEXTE_COURRIER' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDTEXTE_COURRIER")::BIGINT AS k1 FROM wdparse_import."TEXTE_COURRIER" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'TEXTE_COURRIER' AS table_hfsql, 'CODE' AS colonne, 'doublon (contrainte unique)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT s."CODE" AS k1 FROM wdparse_import."TEXTE_COURRIER" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'FAMILLES_PRODUITS_DOUANES' AS table_hfsql, 'IDFAMILLES_PRODUITS_DOUANES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."FAMILLES_PRODUITS_DOUANES" s WHERE NOT wdparse_import.vide(s."IDFAMILLES_PRODUITS_DOUANES") AND wdparse_import.nombre(s."IDFAMILLES_PRODUITS_DOUANES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'FAMILLES_PRODUITS_DOUANES' AS table_hfsql, 'IDFAMILLES_PRODUITS_DOUANES' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."FAMILLES_PRODUITS_DOUANES" s WHERE wdparse_import.vide(s."IDFAMILLES_PRODUITS_DOUANES") AND wdparse_import.nombre(s."IDFAMILLES_PRODUITS_DOUANES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'FAMILLES_PRODUITS_DOUANES' AS table_hfsql, 'CODE_FAMILLE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."FAMILLES_PRODUITS_DOUANES" s WHERE length(s."CODE_FAMILLE") > 20) AS anomalies
UNION ALL
SELECT 'FAMILLES_PRODUITS_DOUANES' AS table_hfsql, 'LIBELLE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."FAMILLES_PRODUITS_DOUANES" s WHERE length(s."LIBELLE") > 50) AS anomalies
UNION ALL
SELECT 'FAMILLES_PRODUITS_DOUANES' AS table_hfsql, 'ORDRE_REGIE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."FAMILLES_PRODUITS_DOUANES" s WHERE NOT wdparse_import.vide(s."ORDRE_REGIE") AND wdparse_import.nombre(s."ORDRE_REGIE")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'FAMILLES_PRODUITS_DOUANES' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."FAMILLES_PRODUITS_DOUANES" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'FAMILLES_PRODUITS_DOUANES' AS table_hfsql, 'IDFAMILLES_PRODUITS_DOUANES' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDFAMILLES_PRODUITS_DOUANES")::BIGINT AS k1 FROM wdparse_import."FAMILLES_PRODUITS_DOUANES" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'FAMILLES_PRODUITS_DOUANES' AS table_hfsql, 'CODE_FAMILLE' AS colonne, 'doublon (contrainte unique)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT s."CODE_FAMILLE" AS k1 FROM wdparse_import."FAMILLES_PRODUITS_DOUANES" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'CONTRAT' AS table_hfsql, 'IDCONTRAT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."CONTRAT" s WHERE NOT wdparse_import.vide(s."IDCONTRAT") AND wdparse_import.nombre(s."IDCONTRAT")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'CONTRAT' AS table_hfsql, 'IDCONTRAT' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."CONTRAT" s WHERE wdparse_import.vide(s."IDCONTRAT") AND wdparse_import.nombre(s."IDCONTRAT")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'CONTRAT' AS table_hfsql, 'IDAPPORT_TYPE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."CONTRAT" s WHERE NOT wdparse_import.vide(s."IDAPPORT_TYPE") AND wdparse_import.nombre(s."IDAPPORT_TYPE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'CONTRAT' AS table_hfsql, 'IDAPPORTEURS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."CONTRAT" s WHERE NOT wdparse_import.vide(s."IDAPPORTEURS") AND wdparse_import.nombre(s."IDAPPORTEURS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'CONTRAT' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."CONTRAT" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'CONTRAT' AS table_hfsql, 'NUMC' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."CONTRAT" s WHERE NOT wdparse_import.vide(s."NUMC") AND wdparse_import.nombre(s."NUMC")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'CONTRAT' AS table_hfsql, 'NUMC' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."CONTRAT" s WHERE wdparse_import.vide(s."NUMC") AND CASE WHEN wdparse_import.vide(s."NUMC") THEN 0 ELSE wdparse_import.nombre(s."NUMC")::BIGINT END IS NULL) AS anomalies
UNION ALL
SELECT 'CONTRAT' AS table_hfsql, 'DATEC' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."CONTRAT" s WHERE NOT wdparse_import.date_vide(s."DATEC") AND wdparse_import.date(s."DATEC") IS NULL) AS anomalies
UNION ALL
SELECT 'CONTRAT' AS table_hfsql, 'IDTYPEVIN' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."CONTRAT" s WHERE NOT wdparse_import.vide(s."IDTYPEVIN") AND wdparse_import.nombre(s."IDTYPEVIN")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'CONTRAT' AS table_hfsql, 'IDZONE_VITICOLE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."CONTRAT" s WHERE NOT wdparse_import.vide(s."IDZONE_VITICOLE") AND wdparse_import.nombre(s."IDZONE_VITICOLE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'CONTRAT' AS table_hfsql, 'VOLS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."CONTRAT" s WHERE NOT wdparse_import.vide(s."VOLS") AND wdparse_import.nombre(s."VOLS")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'CONTRAT' AS table_hfsql, 'VOLS' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."CONTRAT" s WHERE wdparse_import.vide(s."VOLS") AND CASE WHEN wdparse_import.vide(s."VOLS") THEN 0 ELSE wdparse_import.nombre(s."VOLS")::NUMERIC(24, 6) END IS NULL) AS anomalies
UNION ALL
SELECT 'CONTRAT' AS table_hfsql, 'DEGS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."CONTRAT" s WHERE NOT wdparse_import.vide(s."DEGS") AND wdparse_import.nombre(s."DEGS")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'CONTRAT' AS table_hfsql, 'DEGS' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."CONTRAT" s WHERE wdparse_import.vide(s."DEGS") AND CASE WHEN wdparse_import.vide(s."DEGS") THEN 0 ELSE wdparse_import.nombre(s."DEGS")::NUMERIC(24, 6) END IS NULL) AS anomalies
UNION ALL
SELECT 'CONTRAT' AS table_hfsql, 'APS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."CONTRAT" s WHERE NOT wdparse_import.vide(s."APS") AND wdparse_import.nombre(s."APS")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'CONTRAT' AS table_hfsql, 'APS' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."CONTRAT" s WHERE wdparse_import.vide(s."APS") AND CASE WHEN wdparse_import.vide(s."APS") THEN 0 ELSE wdparse_import.nombre(s."APS")::NUMERIC(24, 6) END IS NULL) AS anomalies
UNION ALL
SELECT 'CONTRAT' AS table_hfsql, 'VOLE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."CONTRAT" s WHERE NOT wdparse_import.vide(s."VOLE") AND wdparse_import.nombre(s."VOLE")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'CONTRAT' AS table_hfsql, 'VOLE' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."CONTRAT" s WHERE wdparse_import.vide(s."VOLE") AND CASE WHEN wdparse_import.vide(s."VOLE") THEN 0 ELSE wdparse_import.nombre(s."VOLE")::NUMERIC(24, 6) END IS NULL) AS anomalies
UNION ALL
SELECT 'CONTRAT' AS table_hfsql, 'AVANCE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."CONTRAT" s WHERE NOT wdparse_import.vide(s."AVANCE") AND wdparse_import.booleen(s."AVANCE") IS NULL) AS anomalies
UNION ALL
SELECT 'CONTRAT' AS table_hfsql, 'AVANCE' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."CONTRAT" s WHERE wdparse_import.vide(s."AVANCE") AND CASE WHEN wdparse_import.vide(s."AVANCE") THEN FALSE ELSE wdparse_import.booleen(s."AVANCE") END IS NULL) AS anomalies
UNION ALL
SELECT 'CONTRAT' AS table_hfsql, 'APURE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."CONTRAT" s WHERE NOT wdparse_import.vide(s."APURE") AND wdparse_import.booleen(s."APURE") IS NULL) AS anomalies
UNION ALL
SELECT 'CONTRAT' AS table_hfsql, 'APURE' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."CONTRAT" s WHERE wdparse_import.vide(s."APURE") AND CASE WHEN wdparse_import.vide(s."APURE") THEN FALSE ELSE wdparse_import.booleen(s."APURE") END IS NULL) AS anomalies
UNION ALL
SELECT 'CONTRAT' AS table_hfsql, 'APURECONF' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."CONTRAT" s WHERE NOT wdparse_import.vide(s."APURECONF") AND wdparse_import.booleen(s."APURECONF") IS NULL) AS anomalies
UNION ALL
SELECT 'CONTRAT' AS table_hfsql, 'APURECONF' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."CONTRAT" s WHERE wdparse_import.vide(s."APURECONF") AND CASE WHEN wdparse_import.vide(s."APURECONF") THEN FALSE ELSE wdparse_import.booleen(s."APURECONF") END IS NULL) AS anomalies
UNION ALL
SELECT 'CONTRAT' AS table_hfsql, 'DATEECHP' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."CONTRAT" s WHERE NOT wdparse_import.date_vide(s."DATEECHP") AND wdparse_import.date(s."DATEECHP") IS NULL) AS anomalies
UNION ALL
SELECT 'CONTRAT' AS table_hfsql, 'FLFACTURE' AS colonne, 'texte de plus de 8 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CONTRAT" s WHERE length(s."FLFACTURE") > 8) AS anomalies
UNION ALL
SELECT 'CONTRAT' AS table_hfsql, 'FLAVANCE' AS colonne, 'texte de plus de 8 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CONTRAT" s WHERE length(s."FLAVANCE") > 8) AS anomalies
UNION ALL
SELECT 'CONTRAT' AS table_hfsql, 'CAMPAGNE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."CONTRAT" s WHERE NOT wdparse_import.vide(s."CAMPAGNE") AND wdparse_import.nombre(s."CAMPAGNE")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'CONTRAT' AS table_hfsql, 'CAMPAGNE' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."CONTRAT" s WHERE wdparse_import.vide(s."CAMPAGNE") AND CASE WHEN wdparse_import.vide(s."CAMPAGNE") THEN 0 ELSE wdparse_import.nombre(s."CAMPAGNE")::INTEGER END IS NULL) AS anomalies
UNION ALL
SELECT 'CONTRAT' AS table_hfsql, 'TypeMLV' AS colonne, 'texte de plus de 1 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CONTRAT" s WHERE length(s."TypeMLV") > 1) AS anomalies
UNION ALL
SELECT 'CONTRAT' AS table_hfsql, 'IDSITES_DISTILLERIES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."CONTRAT" s WHERE NOT wdparse_import.vide(s."IDSITES_DISTILLERIES") AND wdparse_import.nombre(s."IDSITES_DISTILLERIES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'CONTRAT' AS table_hfsql, 'VOLSI' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."CONTRAT" s WHERE NOT wdparse_import.vide(s."VOLSI") AND wdparse_import.nombre(s."VOLSI")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'CONTRAT' AS table_hfsql, 'VOLSI' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."CONTRAT" s WHERE wdparse_import.vide(s."VOLSI") AND CASE WHEN wdparse_import.vide(s."VOLSI") THEN 0 ELSE wdparse_import.nombre(s."VOLSI")::NUMERIC(24, 6) END IS NULL) AS anomalies
UNION ALL
SELECT 'CONTRAT' AS table_hfsql, 'DEGSI' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."CONTRAT" s WHERE NOT wdparse_import.vide(s."DEGSI") AND wdparse_import.nombre(s."DEGSI")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'CONTRAT' AS table_hfsql, 'DEGSI' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."CONTRAT" s WHERE wdparse_import.vide(s."DEGSI") AND CASE WHEN wdparse_import.vide(s."DEGSI") THEN 0 ELSE wdparse_import.nombre(s."DEGSI")::NUMERIC(24, 6) END IS NULL) AS anomalies
UNION ALL
SELECT 'CONTRAT' AS table_hfsql, 'APSI' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."CONTRAT" s WHERE NOT wdparse_import.vide(s."APSI") AND wdparse_import.nombre(s."APSI")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'CONTRAT' AS table_hfsql, 'APSI' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."CONTRAT" s WHERE wdparse_import.vide(s."APSI") AND CASE WHEN wdparse_import.vide(s."APSI") THEN 0 ELSE wdparse_import.nombre(s."APSI")::NUMERIC(24, 6) END IS NULL) AS anomalies
UNION ALL
SELECT 'CONTRAT' AS table_hfsql, 'TRANCHE' AS colonne, 'texte de plus de 10 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CONTRAT" s WHERE length(s."TRANCHE") > 10) AS anomalies
UNION ALL
SELECT 'CONTRAT' AS table_hfsql, 'IDCONTRAT' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDCONTRAT")::BIGINT AS k1 FROM wdparse_import."CONTRAT" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'CONTRAT' AS table_hfsql, 'CAMPAGNE, IDAPPORT_TYPE, IDAPPORTEURS, IDTYPEVIN, NUMC' AS colonne, 'doublon (index unique CAMPAGNEIDAPPORT_TYPEIDAPPORTEURSNUMC)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT CASE WHEN wdparse_import.vide(s."CAMPAGNE") THEN 0 ELSE wdparse_import.nombre(s."CAMPAGNE")::INTEGER END AS k1, nullif(wdparse_import.nombre(s."IDAPPORT_TYPE"), 0)::BIGINT AS k2, nullif(wdparse_import.nombre(s."IDAPPORTEURS"), 0)::BIGINT AS k3, nullif(wdparse_import.nombre(s."IDTYPEVIN"), 0)::BIGINT AS k4, CASE WHEN wdparse_import.vide(s."NUMC") THEN 0 ELSE wdparse_import.nombre(s."NUMC")::BIGINT END AS k5 FROM wdparse_import."CONTRAT" s) k WHERE k1 IS NOT NULL AND k2 IS NOT NULL AND k3 IS NOT NULL AND k4 IS NOT NULL AND k5 IS NOT NULL GROUP BY k1, k2, k3, k4, k5 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'ZONE_VITICOLE' AS table_hfsql, 'IDZONE_VITICOLE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ZONE_VITICOLE" s WHERE NOT wdparse_import.vide(s."IDZONE_VITICOLE") AND wdparse_import.nombre(s."IDZONE_VITICOLE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'ZONE_VITICOLE' AS table_hfsql, 'IDZONE_VITICOLE' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."ZONE_VITICOLE" s WHERE wdparse_import.vide(s."IDZONE_VITICOLE") AND wdparse_import.nombre(s."IDZONE_VITICOLE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'ZONE_VITICOLE' AS table_hfsql, 'CODE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."ZONE_VITICOLE" s WHERE length(s."CODE") > 20) AS anomalies
UNION ALL
SELECT 'ZONE_VITICOLE' AS table_hfsql, 'LIBELLE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."ZONE_VITICOLE" s WHERE length(s."LIBELLE") > 50) AS anomalies
UNION ALL
SELECT 'ZONE_VITICOLE' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ZONE_VITICOLE" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'ZONE_VITICOLE' AS table_hfsql, 'IDZONEPRODOUANE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ZONE_VITICOLE" s WHERE NOT wdparse_import.vide(s."IDZONEPRODOUANE") AND wdparse_import.nombre(s."IDZONEPRODOUANE")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'ZONE_VITICOLE' AS table_hfsql, 'IDZONE_VITICOLE' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDZONE_VITICOLE")::BIGINT AS k1 FROM wdparse_import."ZONE_VITICOLE" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'ZONE_VITICOLE' AS table_hfsql, 'CODE' AS colonne, 'doublon (contrainte unique)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT s."CODE" AS k1 FROM wdparse_import."ZONE_VITICOLE" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'SV8_PRODUIT' AS table_hfsql, 'IDSV8_PRODUIT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SV8_PRODUIT" s WHERE NOT wdparse_import.vide(s."IDSV8_PRODUIT") AND wdparse_import.nombre(s."IDSV8_PRODUIT")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'SV8_PRODUIT' AS table_hfsql, 'IDSV8_PRODUIT' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."SV8_PRODUIT" s WHERE wdparse_import.vide(s."IDSV8_PRODUIT") AND wdparse_import.nombre(s."IDSV8_PRODUIT")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'SV8_PRODUIT' AS table_hfsql, 'CODE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SV8_PRODUIT" s WHERE length(s."CODE") > 20) AS anomalies
UNION ALL
SELECT 'SV8_PRODUIT' AS table_hfsql, 'LIBELLE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."SV8_PRODUIT" s WHERE length(s."LIBELLE") > 50) AS anomalies
UNION ALL
SELECT 'SV8_PRODUIT' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SV8_PRODUIT" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'SV8_PRODUIT' AS table_hfsql, 'IDSV8_PRODUIT' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDSV8_PRODUIT")::BIGINT AS k1 FROM wdparse_import."SV8_PRODUIT" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'SV8_PRODUIT' AS table_hfsql, 'CODE' AS colonne, 'doublon (contrainte unique)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT s."CODE" AS k1 FROM wdparse_import."SV8_PRODUIT" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'SV8_ZONE_VITICOLE_PRODUIT' AS table_hfsql, 'IDSV8_PRODUIT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SV8_ZONE_VITICOLE_PRODUIT" s WHERE NOT wdparse_import.vide(s."IDSV8_PRODUIT") AND wdparse_import.nombre(s."IDSV8_PRODUIT")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'SV8_ZONE_VITICOLE_PRODUIT' AS table_hfsql, 'IDSV8_PRODUIT' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."SV8_ZONE_VITICOLE_PRODUIT" s WHERE wdparse_import.vide(s."IDSV8_PRODUIT") AND wdparse_import.nombre(s."IDSV8_PRODUIT")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'SV8_ZONE_VITICOLE_PRODUIT' AS table_hfsql, 'IDSV8_PRODUIT' AS colonne, 'lien vide (0) dans la clé primaire' AS controle, (SELECT count(*) FROM wdparse_import."SV8_ZONE_VITICOLE_PRODUIT" s WHERE coalesce(wdparse_import.nombre(s."IDSV8_PRODUIT"), 0) = 0) AS anomalies
UNION ALL
SELECT 'SV8_ZONE_VITICOLE_PRODUIT' AS table_hfsql, 'IDZONE_VITICOLE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SV8_ZONE_VITICOLE_PRODUIT" s WHERE NOT wdparse_import.vide(s."IDZONE_VITICOLE") AND wdparse_import.nombre(s."IDZONE_VITICOLE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'SV8_ZONE_VITICOLE_PRODUIT' AS table_hfsql, 'IDZONE_VITICOLE' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."SV8_ZONE_VITICOLE_PRODUIT" s WHERE wdparse_import.vide(s."IDZONE_VITICOLE") AND wdparse_import.nombre(s."IDZONE_VITICOLE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'SV8_ZONE_VITICOLE_PRODUIT' AS table_hfsql, 'IDZONE_VITICOLE' AS colonne, 'lien vide (0) dans la clé primaire' AS controle, (SELECT count(*) FROM wdparse_import."SV8_ZONE_VITICOLE_PRODUIT" s WHERE coalesce(wdparse_import.nombre(s."IDZONE_VITICOLE"), 0) = 0) AS anomalies
UNION ALL
SELECT 'SV8_ZONE_VITICOLE_PRODUIT' AS table_hfsql, 'TAUX' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SV8_ZONE_VITICOLE_PRODUIT" s WHERE NOT wdparse_import.vide(s."TAUX") AND wdparse_import.nombre(s."TAUX")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'SV8_ZONE_VITICOLE_PRODUIT' AS table_hfsql, 'TAUX' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."SV8_ZONE_VITICOLE_PRODUIT" s WHERE wdparse_import.vide(s."TAUX") AND CASE WHEN wdparse_import.vide(s."TAUX") THEN 0 ELSE wdparse_import.nombre(s."TAUX")::NUMERIC(24, 6) END IS NULL) AS anomalies
UNION ALL
SELECT 'SV8_ZONE_VITICOLE_PRODUIT' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SV8_ZONE_VITICOLE_PRODUIT" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'SV8_ZONE_VITICOLE_PRODUIT' AS table_hfsql, 'IDZONE_VITICOLE, IDSV8_PRODUIT' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDZONE_VITICOLE")::BIGINT AS k1, wdparse_import.nombre(s."IDSV8_PRODUIT")::BIGINT AS k2 FROM wdparse_import."SV8_ZONE_VITICOLE_PRODUIT" s) k WHERE k1 IS NOT NULL AND k2 IS NOT NULL GROUP BY k1, k2 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'SV8_VOLUME' AS table_hfsql, 'IDSV8_VOLUME' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SV8_VOLUME" s WHERE NOT wdparse_import.vide(s."IDSV8_VOLUME") AND wdparse_import.nombre(s."IDSV8_VOLUME")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'SV8_VOLUME' AS table_hfsql, 'IDSV8_VOLUME' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."SV8_VOLUME" s WHERE wdparse_import.vide(s."IDSV8_VOLUME") AND wdparse_import.nombre(s."IDSV8_VOLUME")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'SV8_VOLUME' AS table_hfsql, 'CAMPAGNE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SV8_VOLUME" s WHERE NOT wdparse_import.vide(s."CAMPAGNE") AND wdparse_import.nombre(s."CAMPAGNE")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'SV8_VOLUME' AS table_hfsql, 'CAMPAGNE' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."SV8_VOLUME" s WHERE wdparse_import.vide(s."CAMPAGNE") AND CASE WHEN wdparse_import.vide(s."CAMPAGNE") THEN 0 ELSE wdparse_import.nombre(s."CAMPAGNE")::INTEGER END IS NULL) AS anomalies
UNION ALL
SELECT 'SV8_VOLUME' AS table_hfsql, 'IDSV8_PRODUIT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SV8_VOLUME" s WHERE NOT wdparse_import.vide(s."IDSV8_PRODUIT") AND wdparse_import.nombre(s."IDSV8_PRODUIT")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'SV8_VOLUME' AS table_hfsql, 'IDAPPORTEURS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SV8_VOLUME" s WHERE NOT wdparse_import.vide(s."IDAPPORTEURS") AND wdparse_import.nombre(s."IDAPPORTEURS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'SV8_VOLUME' AS table_hfsql, 'IDZONE_VITICOLE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SV8_VOLUME" s WHERE NOT wdparse_import.vide(s."IDZONE_VITICOLE") AND wdparse_import.nombre(s."IDZONE_VITICOLE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'SV8_VOLUME' AS table_hfsql, 'HLPRO' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SV8_VOLUME" s WHERE NOT wdparse_import.vide(s."HLPRO") AND wdparse_import.nombre(s."HLPRO")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'SV8_VOLUME' AS table_hfsql, 'HLPRO' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."SV8_VOLUME" s WHERE wdparse_import.vide(s."HLPRO") AND CASE WHEN wdparse_import.vide(s."HLPRO") THEN 0 ELSE wdparse_import.nombre(s."HLPRO")::NUMERIC(24, 6) END IS NULL) AS anomalies
UNION ALL
SELECT 'SV8_VOLUME' AS table_hfsql, 'TAUX' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SV8_VOLUME" s WHERE NOT wdparse_import.vide(s."TAUX") AND wdparse_import.nombre(s."TAUX")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'SV8_VOLUME' AS table_hfsql, 'TAUX' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."SV8_VOLUME" s WHERE wdparse_import.vide(s."TAUX") AND CASE WHEN wdparse_import.vide(s."TAUX") THEN 0 ELSE wdparse_import.nombre(s."TAUX")::NUMERIC(24, 6) END IS NULL) AS anomalies
UNION ALL
SELECT 'SV8_VOLUME' AS table_hfsql, 'ALCLIV' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SV8_VOLUME" s WHERE NOT wdparse_import.vide(s."ALCLIV") AND wdparse_import.nombre(s."ALCLIV")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'SV8_VOLUME' AS table_hfsql, 'ALCLIV' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."SV8_VOLUME" s WHERE wdparse_import.vide(s."ALCLIV") AND CASE WHEN wdparse_import.vide(s."ALCLIV") THEN 0 ELSE wdparse_import.nombre(s."ALCLIV")::NUMERIC(24, 6) END IS NULL) AS anomalies
UNION ALL
SELECT 'SV8_VOLUME' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SV8_VOLUME" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'SV8_VOLUME' AS table_hfsql, 'HLTOTAUX' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."SV8_VOLUME" s WHERE NOT wdparse_import.vide(s."HLTOTAUX") AND wdparse_import.nombre(s."HLTOTAUX")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'SV8_VOLUME' AS table_hfsql, 'HLTOTAUX' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."SV8_VOLUME" s WHERE wdparse_import.vide(s."HLTOTAUX") AND CASE WHEN wdparse_import.vide(s."HLTOTAUX") THEN 0 ELSE wdparse_import.nombre(s."HLTOTAUX")::NUMERIC(24, 6) END IS NULL) AS anomalies
UNION ALL
SELECT 'SV8_VOLUME' AS table_hfsql, 'IDSV8_VOLUME' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDSV8_VOLUME")::BIGINT AS k1 FROM wdparse_import."SV8_VOLUME" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'SV8_VOLUME' AS table_hfsql, 'CAMPAGNE, IDAPPORTEURS, IDSV8_PRODUIT' AS colonne, 'doublon (index unique CAMPAGNEIDAPPORTEURSIDSV8_PRODUIT)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT CASE WHEN wdparse_import.vide(s."CAMPAGNE") THEN 0 ELSE wdparse_import.nombre(s."CAMPAGNE")::INTEGER END AS k1, nullif(wdparse_import.nombre(s."IDAPPORTEURS"), 0)::BIGINT AS k2, nullif(wdparse_import.nombre(s."IDSV8_PRODUIT"), 0)::BIGINT AS k3 FROM wdparse_import."SV8_VOLUME" s) k WHERE k1 IS NOT NULL AND k2 IS NOT NULL AND k3 IS NOT NULL GROUP BY k1, k2, k3 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN' AS table_hfsql, 'IDAPPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN" s WHERE NOT wdparse_import.vide(s."IDAPPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN") AND wdparse_import.nombre(s."IDAPPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN' AS table_hfsql, 'IDAPPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN" s WHERE wdparse_import.vide(s."IDAPPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN") AND wdparse_import.nombre(s."IDAPPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN' AS table_hfsql, 'DEGMAXI' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN" s WHERE NOT wdparse_import.vide(s."DEGMAXI") AND wdparse_import.nombre(s."DEGMAXI")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN' AS table_hfsql, 'DEGMINI' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN" s WHERE NOT wdparse_import.vide(s."DEGMINI") AND wdparse_import.nombre(s."DEGMINI")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN' AS table_hfsql, 'IDAPPORT_TYPE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN" s WHERE NOT wdparse_import.vide(s."IDAPPORT_TYPE") AND wdparse_import.nombre(s."IDAPPORT_TYPE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN' AS table_hfsql, 'IDTYPEVIN' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN" s WHERE NOT wdparse_import.vide(s."IDTYPEVIN") AND wdparse_import.nombre(s."IDTYPEVIN")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN' AS table_hfsql, 'IDPRODUITS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN" s WHERE NOT wdparse_import.vide(s."IDPRODUITS") AND wdparse_import.nombre(s."IDPRODUITS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN' AS table_hfsql, 'IDZONE_VITICOLE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN" s WHERE NOT wdparse_import.vide(s."IDZONE_VITICOLE") AND wdparse_import.nombre(s."IDZONE_VITICOLE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN' AS table_hfsql, 'DEGOBL' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN" s WHERE NOT wdparse_import.vide(s."DEGOBL") AND wdparse_import.booleen(s."DEGOBL") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN' AS table_hfsql, 'IDAPPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDAPPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN")::BIGINT AS k1 FROM wdparse_import."APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN' AS table_hfsql, 'IDAPPORT_TYPE, IDTYPEVIN, IDPRODUITS, IDZONE_VITICOLE' AS colonne, 'doublon (index unique IDAPPORT_TYPEIDTYPEVINIDPRODUITSIDZONE_VITICOLE)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT nullif(wdparse_import.nombre(s."IDAPPORT_TYPE"), 0)::BIGINT AS k1, nullif(wdparse_import.nombre(s."IDTYPEVIN"), 0)::BIGINT AS k2, nullif(wdparse_import.nombre(s."IDPRODUITS"), 0)::BIGINT AS k3, nullif(wdparse_import.nombre(s."IDZONE_VITICOLE"), 0)::BIGINT AS k4 FROM wdparse_import."APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN" s) k WHERE k1 IS NOT NULL AND k2 IS NOT NULL AND k3 IS NOT NULL AND k4 IS NOT NULL GROUP BY k1, k2, k3, k4 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'EMAIL_EDITON' AS table_hfsql, 'IDEMAIL_EDITON' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."EMAIL_EDITON" s WHERE NOT wdparse_import.vide(s."IDEMAIL_EDITON") AND wdparse_import.nombre(s."IDEMAIL_EDITON")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'EMAIL_EDITON' AS table_hfsql, 'IDEMAIL_EDITON' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."EMAIL_EDITON" s WHERE wdparse_import.vide(s."IDEMAIL_EDITON") AND wdparse_import.nombre(s."IDEMAIL_EDITON")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'EMAIL_EDITON' AS table_hfsql, 'ReferenceEtat' AS colonne, 'texte de plus de 10 caractères' AS controle, (SELECT count(*) FROM wdparse_import."EMAIL_EDITON" s WHERE length(s."ReferenceEtat") > 10) AS anomalies
UNION ALL
SELECT 'EMAIL_EDITON' AS table_hfsql, 'Objetemail' AS colonne, 'texte de plus de 100 caractères' AS controle, (SELECT count(*) FROM wdparse_import."EMAIL_EDITON" s WHERE length(s."Objetemail") > 100) AS anomalies
UNION ALL
SELECT 'EMAIL_EDITON' AS table_hfsql, 'IDEMAIL_EDITON' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDEMAIL_EDITON")::BIGINT AS k1 FROM wdparse_import."EMAIL_EDITON" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'EMAIL_EDITON' AS table_hfsql, 'ReferenceEtat' AS colonne, 'doublon (contrainte unique)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT s."ReferenceEtat" AS k1 FROM wdparse_import."EMAIL_EDITON" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'MESSAGESEDITIONS' AS table_hfsql, 'IdMessageEdition' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."MESSAGESEDITIONS" s WHERE NOT wdparse_import.vide(s."IdMessageEdition") AND wdparse_import.nombre(s."IdMessageEdition")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'MESSAGESEDITIONS' AS table_hfsql, 'IdMessageEdition' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."MESSAGESEDITIONS" s WHERE wdparse_import.vide(s."IdMessageEdition") AND wdparse_import.nombre(s."IdMessageEdition")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'MESSAGESEDITIONS' AS table_hfsql, 'NoTable' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."MESSAGESEDITIONS" s WHERE NOT wdparse_import.vide(s."NoTable") AND wdparse_import.nombre(s."NoTable")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'MESSAGESEDITIONS' AS table_hfsql, 'NoOrdre' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."MESSAGESEDITIONS" s WHERE NOT wdparse_import.vide(s."NoOrdre") AND wdparse_import.nombre(s."NoOrdre")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'MESSAGESEDITIONS' AS table_hfsql, 'NomEtat' AS colonne, 'texte de plus de 40 caractères' AS controle, (SELECT count(*) FROM wdparse_import."MESSAGESEDITIONS" s WHERE length(s."NomEtat") > 40) AS anomalies
UNION ALL
SELECT 'MESSAGESEDITIONS' AS table_hfsql, 'TexteOfficielON' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."MESSAGESEDITIONS" s WHERE NOT wdparse_import.vide(s."TexteOfficielON") AND wdparse_import.booleen(s."TexteOfficielON") IS NULL) AS anomalies
UNION ALL
SELECT 'MESSAGESEDITIONS' AS table_hfsql, 'TexteofficielModifie' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."MESSAGESEDITIONS" s WHERE NOT wdparse_import.vide(s."TexteofficielModifie") AND wdparse_import.booleen(s."TexteofficielModifie") IS NULL) AS anomalies
UNION ALL
SELECT 'MESSAGESEDITIONS' AS table_hfsql, 'IdTypeMessage' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."MESSAGESEDITIONS" s WHERE NOT wdparse_import.vide(s."IdTypeMessage") AND wdparse_import.nombre(s."IdTypeMessage")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'MESSAGESEDITIONS' AS table_hfsql, 'EnFctCritere' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."MESSAGESEDITIONS" s WHERE NOT wdparse_import.vide(s."EnFctCritere") AND wdparse_import.booleen(s."EnFctCritere") IS NULL) AS anomalies
UNION ALL
SELECT 'MESSAGESEDITIONS' AS table_hfsql, 'IdCritGenRef' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."MESSAGESEDITIONS" s WHERE NOT wdparse_import.vide(s."IdCritGenRef") AND wdparse_import.nombre(s."IdCritGenRef")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'MESSAGESEDITIONS' AS table_hfsql, 'IdMessageEdition' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IdMessageEdition")::BIGINT AS k1 FROM wdparse_import."MESSAGESEDITIONS" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'MODELE_IMPORTAPPORT_ENTETE' AS table_hfsql, 'IDMODELE_IMPORTAPPORT_ENTETE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."MODELE_IMPORTAPPORT_ENTETE" s WHERE NOT wdparse_import.vide(s."IDMODELE_IMPORTAPPORT_ENTETE") AND wdparse_import.nombre(s."IDMODELE_IMPORTAPPORT_ENTETE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'MODELE_IMPORTAPPORT_ENTETE' AS table_hfsql, 'IDMODELE_IMPORTAPPORT_ENTETE' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."MODELE_IMPORTAPPORT_ENTETE" s WHERE wdparse_import.vide(s."IDMODELE_IMPORTAPPORT_ENTETE") AND wdparse_import.nombre(s."IDMODELE_IMPORTAPPORT_ENTETE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'MODELE_IMPORTAPPORT_ENTETE' AS table_hfsql, 'CODE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."MODELE_IMPORTAPPORT_ENTETE" s WHERE length(s."CODE") > 20) AS anomalies
UNION ALL
SELECT 'MODELE_IMPORTAPPORT_ENTETE' AS table_hfsql, 'LIBELLE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."MODELE_IMPORTAPPORT_ENTETE" s WHERE length(s."LIBELLE") > 50) AS anomalies
UNION ALL
SELECT 'MODELE_IMPORTAPPORT_ENTETE' AS table_hfsql, 'Format' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."MODELE_IMPORTAPPORT_ENTETE" s WHERE NOT wdparse_import.vide(s."Format") AND wdparse_import.nombre(s."Format")::SMALLINT IS NULL) AS anomalies
UNION ALL
SELECT 'MODELE_IMPORTAPPORT_ENTETE' AS table_hfsql, 'DelimiteurASCII' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."MODELE_IMPORTAPPORT_ENTETE" s WHERE NOT wdparse_import.vide(s."DelimiteurASCII") AND wdparse_import.nombre(s."DelimiteurASCII")::SMALLINT IS NULL) AS anomalies
UNION ALL
SELECT 'MODELE_IMPORTAPPORT_ENTETE' AS table_hfsql, 'FormatDate' AS colonne, 'texte de plus de 15 caractères' AS controle, (SELECT count(*) FROM wdparse_import."MODELE_IMPORTAPPORT_ENTETE" s WHERE length(s."FormatDate") > 15) AS anomalies
UNION ALL
SELECT 'MODELE_IMPORTAPPORT_ENTETE' AS table_hfsql, 'NbLigneEntete' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."MODELE_IMPORTAPPORT_ENTETE" s WHERE NOT wdparse_import.vide(s."NbLigneEntete") AND wdparse_import.nombre(s."NbLigneEntete")::SMALLINT IS NULL) AS anomalies
UNION ALL
SELECT 'MODELE_IMPORTAPPORT_ENTETE' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."MODELE_IMPORTAPPORT_ENTETE" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'MODELE_IMPORTAPPORT_ENTETE' AS table_hfsql, 'DelimiteurClair' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."MODELE_IMPORTAPPORT_ENTETE" s WHERE length(s."DelimiteurClair") > 50) AS anomalies
UNION ALL
SELECT 'MODELE_IMPORTAPPORT_ENTETE' AS table_hfsql, 'CoefPoids' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."MODELE_IMPORTAPPORT_ENTETE" s WHERE NOT wdparse_import.vide(s."CoefPoids") AND wdparse_import.nombre(s."CoefPoids")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'MODELE_IMPORTAPPORT_ENTETE' AS table_hfsql, 'CoefVolume' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."MODELE_IMPORTAPPORT_ENTETE" s WHERE NOT wdparse_import.vide(s."CoefVolume") AND wdparse_import.nombre(s."CoefVolume")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'MODELE_IMPORTAPPORT_ENTETE' AS table_hfsql, 'IDMODELE_IMPORTAPPORT_ENTETE' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDMODELE_IMPORTAPPORT_ENTETE")::BIGINT AS k1 FROM wdparse_import."MODELE_IMPORTAPPORT_ENTETE" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'MODELE_IMPORTAPPORT_ENTETE' AS table_hfsql, 'CODE' AS colonne, 'doublon (contrainte unique)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT s."CODE" AS k1 FROM wdparse_import."MODELE_IMPORTAPPORT_ENTETE" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'MODELE_IMPORTAPPORT_DETAIL' AS table_hfsql, 'IDMODELE_IMPORTAPPORT_DETAIL' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."MODELE_IMPORTAPPORT_DETAIL" s WHERE NOT wdparse_import.vide(s."IDMODELE_IMPORTAPPORT_DETAIL") AND wdparse_import.nombre(s."IDMODELE_IMPORTAPPORT_DETAIL")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'MODELE_IMPORTAPPORT_DETAIL' AS table_hfsql, 'IDMODELE_IMPORTAPPORT_DETAIL' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."MODELE_IMPORTAPPORT_DETAIL" s WHERE wdparse_import.vide(s."IDMODELE_IMPORTAPPORT_DETAIL") AND wdparse_import.nombre(s."IDMODELE_IMPORTAPPORT_DETAIL")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'MODELE_IMPORTAPPORT_DETAIL' AS table_hfsql, 'IDMODELE_IMPORTAPPORT_ENTETE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."MODELE_IMPORTAPPORT_DETAIL" s WHERE NOT wdparse_import.vide(s."IDMODELE_IMPORTAPPORT_ENTETE") AND wdparse_import.nombre(s."IDMODELE_IMPORTAPPORT_ENTETE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'MODELE_IMPORTAPPORT_DETAIL' AS table_hfsql, 'NomChamp' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."MODELE_IMPORTAPPORT_DETAIL" s WHERE length(s."NomChamp") > 50) AS anomalies
UNION ALL
SELECT 'MODELE_IMPORTAPPORT_DETAIL' AS table_hfsql, 'PositionDebut' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."MODELE_IMPORTAPPORT_DETAIL" s WHERE NOT wdparse_import.vide(s."PositionDebut") AND wdparse_import.nombre(s."PositionDebut")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'MODELE_IMPORTAPPORT_DETAIL' AS table_hfsql, 'Longueur' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."MODELE_IMPORTAPPORT_DETAIL" s WHERE NOT wdparse_import.vide(s."Longueur") AND wdparse_import.nombre(s."Longueur")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'MODELE_IMPORTAPPORT_DETAIL' AS table_hfsql, 'ValeurDefaut' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."MODELE_IMPORTAPPORT_DETAIL" s WHERE length(s."ValeurDefaut") > 50) AS anomalies
UNION ALL
SELECT 'MODELE_IMPORTAPPORT_DETAIL' AS table_hfsql, 'ASaisir' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."MODELE_IMPORTAPPORT_DETAIL" s WHERE NOT wdparse_import.vide(s."ASaisir") AND wdparse_import.booleen(s."ASaisir") IS NULL) AS anomalies
UNION ALL
SELECT 'MODELE_IMPORTAPPORT_DETAIL' AS table_hfsql, 'IDMODELE_IMPORTAPPORT_DETAIL' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDMODELE_IMPORTAPPORT_DETAIL")::BIGINT AS k1 FROM wdparse_import."MODELE_IMPORTAPPORT_DETAIL" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'MODELE_IMPORTAPPORT_DETAIL' AS table_hfsql, 'IDMODELE_IMPORTAPPORT_ENTETE, NomChamp' AS colonne, 'doublon (index unique IDMODELE_IMPORTAPPORT_ENTETENomChamp)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT nullif(wdparse_import.nombre(s."IDMODELE_IMPORTAPPORT_ENTETE"), 0)::BIGINT AS k1, s."NomChamp" AS k2 FROM wdparse_import."MODELE_IMPORTAPPORT_DETAIL" s) k WHERE k1 IS NOT NULL AND k2 IS NOT NULL GROUP BY k1, k2 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'DEPOTS' AS table_hfsql, 'IDDEPOTS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."DEPOTS" s WHERE NOT wdparse_import.vide(s."IDDEPOTS") AND wdparse_import.nombre(s."IDDEPOTS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'DEPOTS' AS table_hfsql, 'IDDEPOTS' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."DEPOTS" s WHERE wdparse_import.vide(s."IDDEPOTS") AND wdparse_import.nombre(s."IDDEPOTS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'DEPOTS' AS table_hfsql, 'CODE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."DEPOTS" s WHERE length(s."CODE") > 20) AS anomalies
UNION ALL
SELECT 'DEPOTS' AS table_hfsql, 'LIBELLE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."DEPOTS" s WHERE length(s."LIBELLE") > 50) AS anomalies
UNION ALL
SELECT 'DEPOTS' AS table_hfsql, 'NOMPROPRIETAIRE' AS colonne, 'texte de plus de 100 caractères' AS controle, (SELECT count(*) FROM wdparse_import."DEPOTS" s WHERE length(s."NOMPROPRIETAIRE") > 100) AS anomalies
UNION ALL
SELECT 'DEPOTS' AS table_hfsql, 'GEOLOCALISATION' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."DEPOTS" s WHERE length(s."GEOLOCALISATION") > 50) AS anomalies
UNION ALL
SELECT 'DEPOTS' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."DEPOTS" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'DEPOTS' AS table_hfsql, 'IDDEPOTS' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDDEPOTS")::BIGINT AS k1 FROM wdparse_import."DEPOTS" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'DEPOTS' AS table_hfsql, 'CODE' AS colonne, 'doublon (contrainte unique)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT s."CODE" AS k1 FROM wdparse_import."DEPOTS" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'APPORT_TRANSFERT' AS table_hfsql, 'IDAPPORT_TRANSFERT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TRANSFERT" s WHERE NOT wdparse_import.vide(s."IDAPPORT_TRANSFERT") AND wdparse_import.nombre(s."IDAPPORT_TRANSFERT")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_TRANSFERT' AS table_hfsql, 'IDAPPORT_TRANSFERT' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TRANSFERT" s WHERE wdparse_import.vide(s."IDAPPORT_TRANSFERT") AND wdparse_import.nombre(s."IDAPPORT_TRANSFERT")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_TRANSFERT' AS table_hfsql, 'CAMPAGNE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TRANSFERT" s WHERE NOT wdparse_import.vide(s."CAMPAGNE") AND wdparse_import.nombre(s."CAMPAGNE")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_TRANSFERT' AS table_hfsql, 'IDAPPORT_TYPE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TRANSFERT" s WHERE NOT wdparse_import.vide(s."IDAPPORT_TYPE") AND wdparse_import.nombre(s."IDAPPORT_TYPE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_TRANSFERT' AS table_hfsql, 'IDSITES_DISTILLERIES_ORIGINE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TRANSFERT" s WHERE NOT wdparse_import.vide(s."IDSITES_DISTILLERIES_ORIGINE") AND wdparse_import.nombre(s."IDSITES_DISTILLERIES_ORIGINE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_TRANSFERT' AS table_hfsql, 'IDSITES_DISTILLERIES_DESTINATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TRANSFERT" s WHERE NOT wdparse_import.vide(s."IDSITES_DISTILLERIES_DESTINATION") AND wdparse_import.nombre(s."IDSITES_DISTILLERIES_DESTINATION")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_TRANSFERT' AS table_hfsql, 'DATE_MVT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TRANSFERT" s WHERE NOT wdparse_import.date_vide(s."DATE_MVT") AND wdparse_import.horodatage(s."DATE_MVT") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_TRANSFERT' AS table_hfsql, 'LIBELLE' AS colonne, 'texte de plus de 150 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TRANSFERT" s WHERE length(s."LIBELLE") > 150) AS anomalies
UNION ALL
SELECT 'APPORT_TRANSFERT' AS table_hfsql, 'IDPRODUITS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TRANSFERT" s WHERE NOT wdparse_import.vide(s."IDPRODUITS") AND wdparse_import.nombre(s."IDPRODUITS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_TRANSFERT' AS table_hfsql, 'IDTRANSPORTEURS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TRANSFERT" s WHERE NOT wdparse_import.vide(s."IDTRANSPORTEURS") AND wdparse_import.nombre(s."IDTRANSPORTEURS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_TRANSFERT' AS table_hfsql, 'NUM_TIMBRE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TRANSFERT" s WHERE length(s."NUM_TIMBRE") > 20) AS anomalies
UNION ALL
SELECT 'APPORT_TRANSFERT' AS table_hfsql, 'NUM_DOC_ACCOMPAGNEMENT' AS colonne, 'texte de plus de 21 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TRANSFERT" s WHERE length(s."NUM_DOC_ACCOMPAGNEMENT") > 21) AS anomalies
UNION ALL
SELECT 'APPORT_TRANSFERT' AS table_hfsql, 'POIDSNET' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TRANSFERT" s WHERE NOT wdparse_import.vide(s."POIDSNET") AND wdparse_import.nombre(s."POIDSNET")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_TRANSFERT' AS table_hfsql, 'VOLUME' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TRANSFERT" s WHERE NOT wdparse_import.vide(s."VOLUME") AND wdparse_import.nombre(s."VOLUME")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_TRANSFERT' AS table_hfsql, 'DEGRE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TRANSFERT" s WHERE NOT wdparse_import.vide(s."DEGRE") AND wdparse_import.nombre(s."DEGRE")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_TRANSFERT' AS table_hfsql, 'ALCP' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TRANSFERT" s WHERE NOT wdparse_import.vide(s."ALCP") AND wdparse_import.nombre(s."ALCP")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_TRANSFERT' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TRANSFERT" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_TRANSFERT' AS table_hfsql, 'IDVITI_RECETTES_DOUANES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TRANSFERT" s WHERE NOT wdparse_import.vide(s."IDVITI_RECETTES_DOUANES") AND wdparse_import.nombre(s."IDVITI_RECETTES_DOUANES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_TRANSFERT' AS table_hfsql, 'NUM_TICKET' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TRANSFERT" s WHERE length(s."NUM_TICKET") > 20) AS anomalies
UNION ALL
SELECT 'APPORT_TRANSFERT' AS table_hfsql, 'DATE_ARRIVEE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TRANSFERT" s WHERE NOT wdparse_import.date_vide(s."DATE_ARRIVEE") AND wdparse_import.horodatage(s."DATE_ARRIVEE") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_TRANSFERT' AS table_hfsql, 'FLAGFACTURETRANSPORTEUR' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TRANSFERT" s WHERE NOT wdparse_import.vide(s."FLAGFACTURETRANSPORTEUR") AND wdparse_import.booleen(s."FLAGFACTURETRANSPORTEUR") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_TRANSFERT' AS table_hfsql, 'NUMFACTURETRANSPORTEUR' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TRANSFERT" s WHERE length(s."NUMFACTURETRANSPORTEUR") > 50) AS anomalies
UNION ALL
SELECT 'APPORT_TRANSFERT' AS table_hfsql, 'DATEFACTURETRANSPORTEUR' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TRANSFERT" s WHERE NOT wdparse_import.date_vide(s."DATEFACTURETRANSPORTEUR") AND wdparse_import.date(s."DATEFACTURETRANSPORTEUR") IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_TRANSFERT' AS table_hfsql, 'IDOPERATIONS_ENTETES_SORTIE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TRANSFERT" s WHERE NOT wdparse_import.vide(s."IDOPERATIONS_ENTETES_SORTIE") AND wdparse_import.nombre(s."IDOPERATIONS_ENTETES_SORTIE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_TRANSFERT' AS table_hfsql, 'IDOPERATIONS_ENTETES_ENTREE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TRANSFERT" s WHERE NOT wdparse_import.vide(s."IDOPERATIONS_ENTETES_ENTREE") AND wdparse_import.nombre(s."IDOPERATIONS_ENTETES_ENTREE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_TRANSFERT' AS table_hfsql, 'IDAPPORT_TRANSFERT' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDAPPORT_TRANSFERT")::BIGINT AS k1 FROM wdparse_import."APPORT_TRANSFERT" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'COURTIERS' AS table_hfsql, 'IDCOURTIERS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."COURTIERS" s WHERE NOT wdparse_import.vide(s."IDCOURTIERS") AND wdparse_import.nombre(s."IDCOURTIERS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'COURTIERS' AS table_hfsql, 'IDCOURTIERS' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."COURTIERS" s WHERE wdparse_import.vide(s."IDCOURTIERS") AND wdparse_import.nombre(s."IDCOURTIERS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'COURTIERS' AS table_hfsql, 'CODE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."COURTIERS" s WHERE length(s."CODE") > 20) AS anomalies
UNION ALL
SELECT 'COURTIERS' AS table_hfsql, 'RAISON_SOCIALE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."COURTIERS" s WHERE length(s."RAISON_SOCIALE") > 50) AS anomalies
UNION ALL
SELECT 'COURTIERS' AS table_hfsql, 'NOM' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."COURTIERS" s WHERE length(s."NOM") > 50) AS anomalies
UNION ALL
SELECT 'COURTIERS' AS table_hfsql, 'PRENOM' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."COURTIERS" s WHERE length(s."PRENOM") > 50) AS anomalies
UNION ALL
SELECT 'COURTIERS' AS table_hfsql, 'ADRESSE1' AS colonne, 'texte de plus de 100 caractères' AS controle, (SELECT count(*) FROM wdparse_import."COURTIERS" s WHERE length(s."ADRESSE1") > 100) AS anomalies
UNION ALL
SELECT 'COURTIERS' AS table_hfsql, 'ADRESSE2' AS colonne, 'texte de plus de 100 caractères' AS controle, (SELECT count(*) FROM wdparse_import."COURTIERS" s WHERE length(s."ADRESSE2") > 100) AS anomalies
UNION ALL
SELECT 'COURTIERS' AS table_hfsql, 'CODEPOSTAL' AS colonne, 'texte de plus de 10 caractères' AS controle, (SELECT count(*) FROM wdparse_import."COURTIERS" s WHERE length(s."CODEPOSTAL") > 10) AS anomalies
UNION ALL
SELECT 'COURTIERS' AS table_hfsql, 'VILLE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."COURTIERS" s WHERE length(s."VILLE") > 50) AS anomalies
UNION ALL
SELECT 'COURTIERS' AS table_hfsql, 'TELEPHONE1' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."COURTIERS" s WHERE length(s."TELEPHONE1") > 20) AS anomalies
UNION ALL
SELECT 'COURTIERS' AS table_hfsql, 'TELEPHONE2' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."COURTIERS" s WHERE length(s."TELEPHONE2") > 20) AS anomalies
UNION ALL
SELECT 'COURTIERS' AS table_hfsql, 'TELEPHONEPORTABLE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."COURTIERS" s WHERE length(s."TELEPHONEPORTABLE") > 20) AS anomalies
UNION ALL
SELECT 'COURTIERS' AS table_hfsql, 'TELECOPIE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."COURTIERS" s WHERE length(s."TELECOPIE") > 20) AS anomalies
UNION ALL
SELECT 'COURTIERS' AS table_hfsql, 'ADRESSEEMAIL' AS colonne, 'texte de plus de 80 caractères' AS controle, (SELECT count(*) FROM wdparse_import."COURTIERS" s WHERE length(s."ADRESSEEMAIL") > 80) AS anomalies
UNION ALL
SELECT 'COURTIERS' AS table_hfsql, 'ADRESSESITE' AS colonne, 'texte de plus de 80 caractères' AS controle, (SELECT count(*) FROM wdparse_import."COURTIERS" s WHERE length(s."ADRESSESITE") > 80) AS anomalies
UNION ALL
SELECT 'COURTIERS' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."COURTIERS" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'COURTIERS' AS table_hfsql, 'IDCOURTIERS' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDCOURTIERS")::BIGINT AS k1 FROM wdparse_import."COURTIERS" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'COURTIERS' AS table_hfsql, 'CODE' AS colonne, 'doublon (contrainte unique)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT s."CODE" AS k1 FROM wdparse_import."COURTIERS" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'TVA_TAUX' AS table_hfsql, 'IDTVA_TAUX' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."TVA_TAUX" s WHERE NOT wdparse_import.vide(s."IDTVA_TAUX") AND wdparse_import.nombre(s."IDTVA_TAUX")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'TVA_TAUX' AS table_hfsql, 'IDTVA_TAUX' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."TVA_TAUX" s WHERE wdparse_import.vide(s."IDTVA_TAUX") AND wdparse_import.nombre(s."IDTVA_TAUX")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'TVA_TAUX' AS table_hfsql, 'CODE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."TVA_TAUX" s WHERE length(s."CODE") > 20) AS anomalies
UNION ALL
SELECT 'TVA_TAUX' AS table_hfsql, 'LIBELLE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."TVA_TAUX" s WHERE length(s."LIBELLE") > 50) AS anomalies
UNION ALL
SELECT 'TVA_TAUX' AS table_hfsql, 'TAUX' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."TVA_TAUX" s WHERE NOT wdparse_import.vide(s."TAUX") AND wdparse_import.nombre(s."TAUX")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'TVA_TAUX' AS table_hfsql, 'NUM_CPT' AS colonne, 'texte de plus de 12 caractères' AS controle, (SELECT count(*) FROM wdparse_import."TVA_TAUX" s WHERE length(s."NUM_CPT") > 12) AS anomalies
UNION ALL
SELECT 'TVA_TAUX' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."TVA_TAUX" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'TVA_TAUX' AS table_hfsql, 'IDTVA_TAUX' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDTVA_TAUX")::BIGINT AS k1 FROM wdparse_import."TVA_TAUX" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'TVA_TAUX' AS table_hfsql, 'CODE' AS colonne, 'doublon (contrainte unique)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT s."CODE" AS k1 FROM wdparse_import."TVA_TAUX" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'TVA_TAUX' AS table_hfsql, 'TAUX' AS colonne, 'doublon (contrainte unique)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."TAUX")::NUMERIC(24, 6) AS k1 FROM wdparse_import."TVA_TAUX" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'BANQUES' AS table_hfsql, 'IDBANQUES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."BANQUES" s WHERE NOT wdparse_import.vide(s."IDBANQUES") AND wdparse_import.nombre(s."IDBANQUES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'BANQUES' AS table_hfsql, 'IDBANQUES' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."BANQUES" s WHERE wdparse_import.vide(s."IDBANQUES") AND wdparse_import.nombre(s."IDBANQUES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'BANQUES' AS table_hfsql, 'T4RIBBANQ' AS colonne, 'texte de plus de 5 caractères' AS controle, (SELECT count(*) FROM wdparse_import."BANQUES" s WHERE length(s."T4RIBBANQ") > 5) AS anomalies
UNION ALL
SELECT 'BANQUES' AS table_hfsql, 'T4RIBGUI' AS colonne, 'texte de plus de 5 caractères' AS controle, (SELECT count(*) FROM wdparse_import."BANQUES" s WHERE length(s."T4RIBGUI") > 5) AS anomalies
UNION ALL
SELECT 'BANQUES' AS table_hfsql, 'T4RIBCPTE' AS colonne, 'texte de plus de 11 caractères' AS controle, (SELECT count(*) FROM wdparse_import."BANQUES" s WHERE length(s."T4RIBCPTE") > 11) AS anomalies
UNION ALL
SELECT 'BANQUES' AS table_hfsql, 'T4RIBCLE' AS colonne, 'texte de plus de 2 caractères' AS controle, (SELECT count(*) FROM wdparse_import."BANQUES" s WHERE length(s."T4RIBCLE") > 2) AS anomalies
UNION ALL
SELECT 'BANQUES' AS table_hfsql, 'T4RIBTITU' AS colonne, 'texte de plus de 30 caractères' AS controle, (SELECT count(*) FROM wdparse_import."BANQUES" s WHERE length(s."T4RIBTITU") > 30) AS anomalies
UNION ALL
SELECT 'BANQUES' AS table_hfsql, 'T4RIBNOMBANQ' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."BANQUES" s WHERE length(s."T4RIBNOMBANQ") > 20) AS anomalies
UNION ALL
SELECT 'BANQUES' AS table_hfsql, 'T4RIBADRBANQ' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."BANQUES" s WHERE length(s."T4RIBADRBANQ") > 20) AS anomalies
UNION ALL
SELECT 'BANQUES' AS table_hfsql, 'T4RIBNO' AS colonne, 'texte de plus de 3 caractères' AS controle, (SELECT count(*) FROM wdparse_import."BANQUES" s WHERE length(s."T4RIBNO") > 3) AS anomalies
UNION ALL
SELECT 'BANQUES' AS table_hfsql, 'T4BICCodeBANQ' AS colonne, 'texte de plus de 4 caractères' AS controle, (SELECT count(*) FROM wdparse_import."BANQUES" s WHERE length(s."T4BICCodeBANQ") > 4) AS anomalies
UNION ALL
SELECT 'BANQUES' AS table_hfsql, 'T4BICCodeIsoPays' AS colonne, 'texte de plus de 2 caractères' AS controle, (SELECT count(*) FROM wdparse_import."BANQUES" s WHERE length(s."T4BICCodeIsoPays") > 2) AS anomalies
UNION ALL
SELECT 'BANQUES' AS table_hfsql, 'T4BICLocalisation' AS colonne, 'texte de plus de 2 caractères' AS controle, (SELECT count(*) FROM wdparse_import."BANQUES" s WHERE length(s."T4BICLocalisation") > 2) AS anomalies
UNION ALL
SELECT 'BANQUES' AS table_hfsql, 'T4BICBranchCode' AS colonne, 'texte de plus de 3 caractères' AS controle, (SELECT count(*) FROM wdparse_import."BANQUES" s WHERE length(s."T4BICBranchCode") > 3) AS anomalies
UNION ALL
SELECT 'BANQUES' AS table_hfsql, 'T4IBANCodePays' AS colonne, 'texte de plus de 2 caractères' AS controle, (SELECT count(*) FROM wdparse_import."BANQUES" s WHERE length(s."T4IBANCodePays") > 2) AS anomalies
UNION ALL
SELECT 'BANQUES' AS table_hfsql, 'T4IBANCle' AS colonne, 'texte de plus de 2 caractères' AS controle, (SELECT count(*) FROM wdparse_import."BANQUES" s WHERE length(s."T4IBANCle") > 2) AS anomalies
UNION ALL
SELECT 'BANQUES' AS table_hfsql, 'T4IBANBBAN' AS colonne, 'texte de plus de 30 caractères' AS controle, (SELECT count(*) FROM wdparse_import."BANQUES" s WHERE length(s."T4IBANBBAN") > 30) AS anomalies
UNION ALL
SELECT 'BANQUES' AS table_hfsql, 'T4RUM' AS colonne, 'texte de plus de 35 caractères' AS controle, (SELECT count(*) FROM wdparse_import."BANQUES" s WHERE length(s."T4RUM") > 35) AS anomalies
UNION ALL
SELECT 'BANQUES' AS table_hfsql, 'T4RUMDATE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."BANQUES" s WHERE NOT wdparse_import.date_vide(s."T4RUMDATE") AND wdparse_import.date(s."T4RUMDATE") IS NULL) AS anomalies
UNION ALL
SELECT 'BANQUES' AS table_hfsql, 'T4RUMDATE' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."BANQUES" s WHERE wdparse_import.date_vide(s."T4RUMDATE") AND CASE WHEN wdparse_import.date_vide(s."T4RUMDATE") THEN DATE '1980-01-01' ELSE wdparse_import.date(s."T4RUMDATE") END IS NULL) AS anomalies
UNION ALL
SELECT 'BANQUES' AS table_hfsql, 'T4FRST' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."BANQUES" s WHERE NOT wdparse_import.vide(s."T4FRST") AND wdparse_import.booleen(s."T4FRST") IS NULL) AS anomalies
UNION ALL
SELECT 'BANQUES' AS table_hfsql, 'T4FRST' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."BANQUES" s WHERE wdparse_import.vide(s."T4FRST") AND CASE WHEN wdparse_import.vide(s."T4FRST") THEN FALSE ELSE wdparse_import.booleen(s."T4FRST") END IS NULL) AS anomalies
UNION ALL
SELECT 'BANQUES' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."BANQUES" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'BANQUES' AS table_hfsql, 'NUM_CPT' AS colonne, 'texte de plus de 12 caractères' AS controle, (SELECT count(*) FROM wdparse_import."BANQUES" s WHERE length(s."NUM_CPT") > 12) AS anomalies
UNION ALL
SELECT 'BANQUES' AS table_hfsql, 'CODE_JOURNAL_CPT' AS colonne, 'texte de plus de 12 caractères' AS controle, (SELECT count(*) FROM wdparse_import."BANQUES" s WHERE length(s."CODE_JOURNAL_CPT") > 12) AS anomalies
UNION ALL
SELECT 'BANQUES' AS table_hfsql, 'PREFIXE_CPT' AS colonne, 'texte de plus de 1 caractères' AS controle, (SELECT count(*) FROM wdparse_import."BANQUES" s WHERE length(s."PREFIXE_CPT") > 1) AS anomalies
UNION ALL
SELECT 'BANQUES' AS table_hfsql, 'COMPTEUR_CPT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."BANQUES" s WHERE NOT wdparse_import.vide(s."COMPTEUR_CPT") AND wdparse_import.nombre(s."COMPTEUR_CPT")::NUMERIC(20) IS NULL) AS anomalies
UNION ALL
SELECT 'BANQUES' AS table_hfsql, 'COMPTEUR_CPT' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."BANQUES" s WHERE wdparse_import.vide(s."COMPTEUR_CPT") AND CASE WHEN wdparse_import.vide(s."COMPTEUR_CPT") THEN 0 ELSE wdparse_import.nombre(s."COMPTEUR_CPT")::NUMERIC(20) END IS NULL) AS anomalies
UNION ALL
SELECT 'BANQUES' AS table_hfsql, 'Ville' AS colonne, 'texte de plus de 32 caractères' AS controle, (SELECT count(*) FROM wdparse_import."BANQUES" s WHERE length(s."Ville") > 32) AS anomalies
UNION ALL
SELECT 'BANQUES' AS table_hfsql, 'CodePostal' AS colonne, 'texte de plus de 5 caractères' AS controle, (SELECT count(*) FROM wdparse_import."BANQUES" s WHERE length(s."CodePostal") > 5) AS anomalies
UNION ALL
SELECT 'BANQUES' AS table_hfsql, 'IDPAYS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."BANQUES" s WHERE NOT wdparse_import.vide(s."IDPAYS") AND wdparse_import.nombre(s."IDPAYS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'BANQUES' AS table_hfsql, 'IDBANQUES' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDBANQUES")::BIGINT AS k1 FROM wdparse_import."BANQUES" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'BANQUES' AS table_hfsql, 'T4RIBCLE, T4RIBNO' AS colonne, 'doublon (index unique T4CLE)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT coalesce(s."T4RIBCLE", '') AS k1, coalesce(s."T4RIBNO", '') AS k2 FROM wdparse_import."BANQUES" s) k WHERE k1 IS NOT NULL AND k2 IS NOT NULL GROUP BY k1, k2 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'FAMILLES_PRODUITS_PAIEMENT' AS table_hfsql, 'IDFAMILLES_PRODUITS_PAIEMENT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."FAMILLES_PRODUITS_PAIEMENT" s WHERE NOT wdparse_import.vide(s."IDFAMILLES_PRODUITS_PAIEMENT") AND wdparse_import.nombre(s."IDFAMILLES_PRODUITS_PAIEMENT")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'FAMILLES_PRODUITS_PAIEMENT' AS table_hfsql, 'IDFAMILLES_PRODUITS_PAIEMENT' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."FAMILLES_PRODUITS_PAIEMENT" s WHERE wdparse_import.vide(s."IDFAMILLES_PRODUITS_PAIEMENT") AND wdparse_import.nombre(s."IDFAMILLES_PRODUITS_PAIEMENT")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'FAMILLES_PRODUITS_PAIEMENT' AS table_hfsql, 'CODE_FAMILLE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."FAMILLES_PRODUITS_PAIEMENT" s WHERE length(s."CODE_FAMILLE") > 20) AS anomalies
UNION ALL
SELECT 'FAMILLES_PRODUITS_PAIEMENT' AS table_hfsql, 'LIBELLE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."FAMILLES_PRODUITS_PAIEMENT" s WHERE length(s."LIBELLE") > 50) AS anomalies
UNION ALL
SELECT 'FAMILLES_PRODUITS_PAIEMENT' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."FAMILLES_PRODUITS_PAIEMENT" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'FAMILLES_PRODUITS_PAIEMENT' AS table_hfsql, 'NUM_CPT_ADH' AS colonne, 'texte de plus de 12 caractères' AS controle, (SELECT count(*) FROM wdparse_import."FAMILLES_PRODUITS_PAIEMENT" s WHERE length(s."NUM_CPT_ADH") > 12) AS anomalies
UNION ALL
SELECT 'FAMILLES_PRODUITS_PAIEMENT' AS table_hfsql, 'NUM_CPT_NADH' AS colonne, 'texte de plus de 12 caractères' AS controle, (SELECT count(*) FROM wdparse_import."FAMILLES_PRODUITS_PAIEMENT" s WHERE length(s."NUM_CPT_NADH") > 12) AS anomalies
UNION ALL
SELECT 'FAMILLES_PRODUITS_PAIEMENT' AS table_hfsql, 'SECTION_ANALYTIQUE_ADH' AS colonne, 'texte de plus de 12 caractères' AS controle, (SELECT count(*) FROM wdparse_import."FAMILLES_PRODUITS_PAIEMENT" s WHERE length(s."SECTION_ANALYTIQUE_ADH") > 12) AS anomalies
UNION ALL
SELECT 'FAMILLES_PRODUITS_PAIEMENT' AS table_hfsql, 'SECTION_ANALYTIQUE_NADH' AS colonne, 'texte de plus de 12 caractères' AS controle, (SELECT count(*) FROM wdparse_import."FAMILLES_PRODUITS_PAIEMENT" s WHERE length(s."SECTION_ANALYTIQUE_NADH") > 12) AS anomalies
UNION ALL
SELECT 'FAMILLES_PRODUITS_PAIEMENT' AS table_hfsql, 'IDFAMILLES_PRODUITS_PAIEMENT' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDFAMILLES_PRODUITS_PAIEMENT")::BIGINT AS k1 FROM wdparse_import."FAMILLES_PRODUITS_PAIEMENT" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'FAMILLES_PRODUITS_PAIEMENT' AS table_hfsql, 'CODE_FAMILLE' AS colonne, 'doublon (contrainte unique)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT s."CODE_FAMILLE" AS k1 FROM wdparse_import."FAMILLES_PRODUITS_PAIEMENT" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'PRODUITS_PAIEMENT' AS table_hfsql, 'IDPRODUITS_PAIEMENT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS_PAIEMENT" s WHERE NOT wdparse_import.vide(s."IDPRODUITS_PAIEMENT") AND wdparse_import.nombre(s."IDPRODUITS_PAIEMENT")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'PRODUITS_PAIEMENT' AS table_hfsql, 'IDPRODUITS_PAIEMENT' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS_PAIEMENT" s WHERE wdparse_import.vide(s."IDPRODUITS_PAIEMENT") AND wdparse_import.nombre(s."IDPRODUITS_PAIEMENT")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'PRODUITS_PAIEMENT' AS table_hfsql, 'CODE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS_PAIEMENT" s WHERE length(s."CODE") > 20) AS anomalies
UNION ALL
SELECT 'PRODUITS_PAIEMENT' AS table_hfsql, 'LIBELLE' AS colonne, 'texte de plus de 100 caractères' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS_PAIEMENT" s WHERE length(s."LIBELLE") > 100) AS anomalies
UNION ALL
SELECT 'PRODUITS_PAIEMENT' AS table_hfsql, 'IDFAMILLES_PRODUITS_PAIEMENT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS_PAIEMENT" s WHERE NOT wdparse_import.vide(s."IDFAMILLES_PRODUITS_PAIEMENT") AND wdparse_import.nombre(s."IDFAMILLES_PRODUITS_PAIEMENT")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'PRODUITS_PAIEMENT' AS table_hfsql, 'IDTVA_TAUX' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS_PAIEMENT" s WHERE NOT wdparse_import.vide(s."IDTVA_TAUX") AND wdparse_import.nombre(s."IDTVA_TAUX")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'PRODUITS_PAIEMENT' AS table_hfsql, 'PU' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS_PAIEMENT" s WHERE NOT wdparse_import.vide(s."PU") AND wdparse_import.nombre(s."PU")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'PRODUITS_PAIEMENT' AS table_hfsql, 'PARAM_QUANTITE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS_PAIEMENT" s WHERE NOT wdparse_import.vide(s."PARAM_QUANTITE") AND wdparse_import.nombre(s."PARAM_QUANTITE")::SMALLINT IS NULL) AS anomalies
UNION ALL
SELECT 'PRODUITS_PAIEMENT' AS table_hfsql, 'PARAM_DEGRE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS_PAIEMENT" s WHERE NOT wdparse_import.vide(s."PARAM_DEGRE") AND wdparse_import.nombre(s."PARAM_DEGRE")::SMALLINT IS NULL) AS anomalies
UNION ALL
SELECT 'PRODUITS_PAIEMENT' AS table_hfsql, 'PARAM_TYPEALCOOL' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS_PAIEMENT" s WHERE NOT wdparse_import.vide(s."PARAM_TYPEALCOOL") AND wdparse_import.nombre(s."PARAM_TYPEALCOOL")::SMALLINT IS NULL) AS anomalies
UNION ALL
SELECT 'PRODUITS_PAIEMENT' AS table_hfsql, 'PARAM_ALCOOL' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS_PAIEMENT" s WHERE NOT wdparse_import.vide(s."PARAM_ALCOOL") AND wdparse_import.nombre(s."PARAM_ALCOOL")::SMALLINT IS NULL) AS anomalies
UNION ALL
SELECT 'PRODUITS_PAIEMENT' AS table_hfsql, 'PARAM_MONTANT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS_PAIEMENT" s WHERE NOT wdparse_import.vide(s."PARAM_MONTANT") AND wdparse_import.nombre(s."PARAM_MONTANT")::SMALLINT IS NULL) AS anomalies
UNION ALL
SELECT 'PRODUITS_PAIEMENT' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS_PAIEMENT" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'PRODUITS_PAIEMENT' AS table_hfsql, 'COEFF_CONV_ALCP' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS_PAIEMENT" s WHERE NOT wdparse_import.vide(s."COEFF_CONV_ALCP") AND wdparse_import.nombre(s."COEFF_CONV_ALCP")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'PRODUITS_PAIEMENT' AS table_hfsql, 'DEDUCTIONCOLLECTE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS_PAIEMENT" s WHERE NOT wdparse_import.vide(s."DEDUCTIONCOLLECTE") AND wdparse_import.booleen(s."DEDUCTIONCOLLECTE") IS NULL) AS anomalies
UNION ALL
SELECT 'PRODUITS_PAIEMENT' AS table_hfsql, 'FACTURE_QTE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS_PAIEMENT" s WHERE NOT wdparse_import.vide(s."FACTURE_QTE") AND wdparse_import.booleen(s."FACTURE_QTE") IS NULL) AS anomalies
UNION ALL
SELECT 'PRODUITS_PAIEMENT' AS table_hfsql, 'FACTURE_DEGRE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS_PAIEMENT" s WHERE NOT wdparse_import.vide(s."FACTURE_DEGRE") AND wdparse_import.booleen(s."FACTURE_DEGRE") IS NULL) AS anomalies
UNION ALL
SELECT 'PRODUITS_PAIEMENT' AS table_hfsql, 'FACTURE_ALCP' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS_PAIEMENT" s WHERE NOT wdparse_import.vide(s."FACTURE_ALCP") AND wdparse_import.booleen(s."FACTURE_ALCP") IS NULL) AS anomalies
UNION ALL
SELECT 'PRODUITS_PAIEMENT' AS table_hfsql, 'FACTURE_PUHT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS_PAIEMENT" s WHERE NOT wdparse_import.vide(s."FACTURE_PUHT") AND wdparse_import.booleen(s."FACTURE_PUHT") IS NULL) AS anomalies
UNION ALL
SELECT 'PRODUITS_PAIEMENT' AS table_hfsql, 'IDPRODUITS_PAIEMENT' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDPRODUITS_PAIEMENT")::BIGINT AS k1 FROM wdparse_import."PRODUITS_PAIEMENT" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'PRODUITS_PAIEMENT' AS table_hfsql, 'CODE' AS colonne, 'doublon (contrainte unique)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT s."CODE" AS k1 FROM wdparse_import."PRODUITS_PAIEMENT" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'PREFACTURES_ENTETES' AS table_hfsql, 'IDPREFACTURES_ENTETES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_ENTETES" s WHERE NOT wdparse_import.vide(s."IDPREFACTURES_ENTETES") AND wdparse_import.nombre(s."IDPREFACTURES_ENTETES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'PREFACTURES_ENTETES' AS table_hfsql, 'IDPREFACTURES_ENTETES' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_ENTETES" s WHERE wdparse_import.vide(s."IDPREFACTURES_ENTETES") AND wdparse_import.nombre(s."IDPREFACTURES_ENTETES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'PREFACTURES_ENTETES' AS table_hfsql, 'CAMPAGNE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_ENTETES" s WHERE NOT wdparse_import.vide(s."CAMPAGNE") AND wdparse_import.nombre(s."CAMPAGNE")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'PREFACTURES_ENTETES' AS table_hfsql, 'NUM_PREFACTURE' AS colonne, 'texte de plus de 11 caractères' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_ENTETES" s WHERE length(s."NUM_PREFACTURE") > 11) AS anomalies
UNION ALL
SELECT 'PREFACTURES_ENTETES' AS table_hfsql, 'DATE_PREFACTURE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_ENTETES" s WHERE NOT wdparse_import.date_vide(s."DATE_PREFACTURE") AND wdparse_import.date(s."DATE_PREFACTURE") IS NULL) AS anomalies
UNION ALL
SELECT 'PREFACTURES_ENTETES' AS table_hfsql, 'TYPE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_ENTETES" s WHERE NOT wdparse_import.vide(s."TYPE") AND wdparse_import.nombre(s."TYPE")::SMALLINT IS NULL) AS anomalies
UNION ALL
SELECT 'PREFACTURES_ENTETES' AS table_hfsql, 'IDAPPORTEURS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_ENTETES" s WHERE NOT wdparse_import.vide(s."IDAPPORTEURS") AND wdparse_import.nombre(s."IDAPPORTEURS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'PREFACTURES_ENTETES' AS table_hfsql, 'CODE_APPORTEUR' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_ENTETES" s WHERE length(s."CODE_APPORTEUR") > 20) AS anomalies
UNION ALL
SELECT 'PREFACTURES_ENTETES' AS table_hfsql, 'RAISON_SOCIALE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_ENTETES" s WHERE length(s."RAISON_SOCIALE") > 50) AS anomalies
UNION ALL
SELECT 'PREFACTURES_ENTETES' AS table_hfsql, 'NOM' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_ENTETES" s WHERE length(s."NOM") > 50) AS anomalies
UNION ALL
SELECT 'PREFACTURES_ENTETES' AS table_hfsql, 'PRENOM' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_ENTETES" s WHERE length(s."PRENOM") > 50) AS anomalies
UNION ALL
SELECT 'PREFACTURES_ENTETES' AS table_hfsql, 'ADRESSE1' AS colonne, 'texte de plus de 100 caractères' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_ENTETES" s WHERE length(s."ADRESSE1") > 100) AS anomalies
UNION ALL
SELECT 'PREFACTURES_ENTETES' AS table_hfsql, 'ADRESSE2' AS colonne, 'texte de plus de 100 caractères' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_ENTETES" s WHERE length(s."ADRESSE2") > 100) AS anomalies
UNION ALL
SELECT 'PREFACTURES_ENTETES' AS table_hfsql, 'CODEPOSTAL' AS colonne, 'texte de plus de 10 caractères' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_ENTETES" s WHERE length(s."CODEPOSTAL") > 10) AS anomalies
UNION ALL
SELECT 'PREFACTURES_ENTETES' AS table_hfsql, 'VILLE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_ENTETES" s WHERE length(s."VILLE") > 50) AS anomalies
UNION ALL
SELECT 'PREFACTURES_ENTETES' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_ENTETES" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'PREFACTURES_ENTETES' AS table_hfsql, 'IDCONTRAT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_ENTETES" s WHERE NOT wdparse_import.vide(s."IDCONTRAT") AND wdparse_import.nombre(s."IDCONTRAT")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'PREFACTURES_ENTETES' AS table_hfsql, 'MONTANT_HT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_ENTETES" s WHERE NOT wdparse_import.vide(s."MONTANT_HT") AND wdparse_import.nombre(s."MONTANT_HT")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'PREFACTURES_ENTETES' AS table_hfsql, 'MONTANT_TVA' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_ENTETES" s WHERE NOT wdparse_import.vide(s."MONTANT_TVA") AND wdparse_import.nombre(s."MONTANT_TVA")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'PREFACTURES_ENTETES' AS table_hfsql, 'MONTANT_TTC' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_ENTETES" s WHERE NOT wdparse_import.vide(s."MONTANT_TTC") AND wdparse_import.nombre(s."MONTANT_TTC")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'PREFACTURES_ENTETES' AS table_hfsql, 'IDMODE_REGLEMENT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_ENTETES" s WHERE NOT wdparse_import.vide(s."IDMODE_REGLEMENT") AND wdparse_import.nombre(s."IDMODE_REGLEMENT")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'PREFACTURES_ENTETES' AS table_hfsql, 'DATE_REGLEMENT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_ENTETES" s WHERE NOT wdparse_import.date_vide(s."DATE_REGLEMENT") AND wdparse_import.date(s."DATE_REGLEMENT") IS NULL) AS anomalies
UNION ALL
SELECT 'PREFACTURES_ENTETES' AS table_hfsql, 'ASSUJETTITVA' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_ENTETES" s WHERE NOT wdparse_import.vide(s."ASSUJETTITVA") AND wdparse_import.booleen(s."ASSUJETTITVA") IS NULL) AS anomalies
UNION ALL
SELECT 'PREFACTURES_ENTETES' AS table_hfsql, 'DESTINATION_GROUPEMENT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_ENTETES" s WHERE NOT wdparse_import.vide(s."DESTINATION_GROUPEMENT") AND wdparse_import.booleen(s."DESTINATION_GROUPEMENT") IS NULL) AS anomalies
UNION ALL
SELECT 'PREFACTURES_ENTETES' AS table_hfsql, 'TITRE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_ENTETES" s WHERE length(s."TITRE") > 50) AS anomalies
UNION ALL
SELECT 'PREFACTURES_ENTETES' AS table_hfsql, 'IDSITES_DISTILLERIES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_ENTETES" s WHERE NOT wdparse_import.vide(s."IDSITES_DISTILLERIES") AND wdparse_import.nombre(s."IDSITES_DISTILLERIES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'PREFACTURES_ENTETES' AS table_hfsql, 'IDPREFACTURES_ENTETES' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDPREFACTURES_ENTETES")::BIGINT AS k1 FROM wdparse_import."PREFACTURES_ENTETES" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'PREFACTURES_ENTETES' AS table_hfsql, 'NUM_PREFACTURE' AS colonne, 'doublon (contrainte unique)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT s."NUM_PREFACTURE" AS k1 FROM wdparse_import."PREFACTURES_ENTETES" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'PREFACTURES_LIGNES' AS table_hfsql, 'IDPREFACTURES_LIGNES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_LIGNES" s WHERE NOT wdparse_import.vide(s."IDPREFACTURES_LIGNES") AND wdparse_import.nombre(s."IDPREFACTURES_LIGNES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'PREFACTURES_LIGNES' AS table_hfsql, 'IDPREFACTURES_LIGNES' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_LIGNES" s WHERE wdparse_import.vide(s."IDPREFACTURES_LIGNES") AND wdparse_import.nombre(s."IDPREFACTURES_LIGNES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'PREFACTURES_LIGNES' AS table_hfsql, 'IDPREFACTURES_ENTETES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_LIGNES" s WHERE NOT wdparse_import.vide(s."IDPREFACTURES_ENTETES") AND wdparse_import.nombre(s."IDPREFACTURES_ENTETES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'PREFACTURES_LIGNES' AS table_hfsql, 'NUM_LIGNE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_LIGNES" s WHERE NOT wdparse_import.vide(s."NUM_LIGNE") AND wdparse_import.nombre(s."NUM_LIGNE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'PREFACTURES_LIGNES' AS table_hfsql, 'IDPRODUITS_PAIEMENT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_LIGNES" s WHERE NOT wdparse_import.vide(s."IDPRODUITS_PAIEMENT") AND wdparse_import.nombre(s."IDPRODUITS_PAIEMENT")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'PREFACTURES_LIGNES' AS table_hfsql, 'CODE_PRODUITS_PAIEMENT' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_LIGNES" s WHERE length(s."CODE_PRODUITS_PAIEMENT") > 20) AS anomalies
UNION ALL
SELECT 'PREFACTURES_LIGNES' AS table_hfsql, 'LIBELLE_PRODUITS_PAIEMENT' AS colonne, 'texte de plus de 200 caractères' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_LIGNES" s WHERE length(s."LIBELLE_PRODUITS_PAIEMENT") > 200) AS anomalies
UNION ALL
SELECT 'PREFACTURES_LIGNES' AS table_hfsql, 'QTE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_LIGNES" s WHERE NOT wdparse_import.vide(s."QTE") AND wdparse_import.nombre(s."QTE")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'PREFACTURES_LIGNES' AS table_hfsql, 'DEGRE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_LIGNES" s WHERE NOT wdparse_import.vide(s."DEGRE") AND wdparse_import.nombre(s."DEGRE")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'PREFACTURES_LIGNES' AS table_hfsql, 'ALCP' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_LIGNES" s WHERE NOT wdparse_import.vide(s."ALCP") AND wdparse_import.nombre(s."ALCP")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'PREFACTURES_LIGNES' AS table_hfsql, 'PU' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_LIGNES" s WHERE NOT wdparse_import.vide(s."PU") AND wdparse_import.nombre(s."PU")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'PREFACTURES_LIGNES' AS table_hfsql, 'PN' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_LIGNES" s WHERE NOT wdparse_import.vide(s."PN") AND wdparse_import.nombre(s."PN")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'PREFACTURES_LIGNES' AS table_hfsql, 'IDTVA_TAUX' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_LIGNES" s WHERE NOT wdparse_import.vide(s."IDTVA_TAUX") AND wdparse_import.nombre(s."IDTVA_TAUX")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'PREFACTURES_LIGNES' AS table_hfsql, 'CODE_TVA_TAUX' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_LIGNES" s WHERE length(s."CODE_TVA_TAUX") > 20) AS anomalies
UNION ALL
SELECT 'PREFACTURES_LIGNES' AS table_hfsql, 'TVA_TAUX' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_LIGNES" s WHERE NOT wdparse_import.vide(s."TVA_TAUX") AND wdparse_import.nombre(s."TVA_TAUX")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'PREFACTURES_LIGNES' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_LIGNES" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'PREFACTURES_LIGNES' AS table_hfsql, 'IDFAMILLES_PRODUITS_PAIEMENT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_LIGNES" s WHERE NOT wdparse_import.vide(s."IDFAMILLES_PRODUITS_PAIEMENT") AND wdparse_import.nombre(s."IDFAMILLES_PRODUITS_PAIEMENT")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'PREFACTURES_LIGNES' AS table_hfsql, 'IDPREFACTURES_LIGNES' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDPREFACTURES_LIGNES")::BIGINT AS k1 FROM wdparse_import."PREFACTURES_LIGNES" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'FACTURES_ENTETES' AS table_hfsql, 'IDFACTURES_ENTETES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."FACTURES_ENTETES" s WHERE NOT wdparse_import.vide(s."IDFACTURES_ENTETES") AND wdparse_import.nombre(s."IDFACTURES_ENTETES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'FACTURES_ENTETES' AS table_hfsql, 'IDFACTURES_ENTETES' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."FACTURES_ENTETES" s WHERE wdparse_import.vide(s."IDFACTURES_ENTETES") AND wdparse_import.nombre(s."IDFACTURES_ENTETES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'FACTURES_ENTETES' AS table_hfsql, 'IDPREFACTURES_ENTETES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."FACTURES_ENTETES" s WHERE NOT wdparse_import.vide(s."IDPREFACTURES_ENTETES") AND wdparse_import.nombre(s."IDPREFACTURES_ENTETES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'FACTURES_ENTETES' AS table_hfsql, 'NUM_FACTURE' AS colonne, 'texte de plus de 9 caractères' AS controle, (SELECT count(*) FROM wdparse_import."FACTURES_ENTETES" s WHERE length(s."NUM_FACTURE") > 9) AS anomalies
UNION ALL
SELECT 'FACTURES_ENTETES' AS table_hfsql, 'DATE_FACTURE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."FACTURES_ENTETES" s WHERE NOT wdparse_import.date_vide(s."DATE_FACTURE") AND wdparse_import.date(s."DATE_FACTURE") IS NULL) AS anomalies
UNION ALL
SELECT 'FACTURES_ENTETES' AS table_hfsql, 'PAYEE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."FACTURES_ENTETES" s WHERE NOT wdparse_import.vide(s."PAYEE") AND wdparse_import.booleen(s."PAYEE") IS NULL) AS anomalies
UNION ALL
SELECT 'FACTURES_ENTETES' AS table_hfsql, 'IDCCCAVET4' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."FACTURES_ENTETES" s WHERE NOT wdparse_import.vide(s."IDCCCAVET4") AND wdparse_import.nombre(s."IDCCCAVET4")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'FACTURES_ENTETES' AS table_hfsql, 'IDVIREMENTS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."FACTURES_ENTETES" s WHERE NOT wdparse_import.vide(s."IDVIREMENTS") AND wdparse_import.nombre(s."IDVIREMENTS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'FACTURES_ENTETES' AS table_hfsql, 'IDEXPORTS_COMPTABLES_FACTURE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."FACTURES_ENTETES" s WHERE NOT wdparse_import.vide(s."IDEXPORTS_COMPTABLES_FACTURE") AND wdparse_import.nombre(s."IDEXPORTS_COMPTABLES_FACTURE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'FACTURES_ENTETES' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."FACTURES_ENTETES" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'FACTURES_ENTETES' AS table_hfsql, 'IDEXPORTS_COMPTABLES_REGLEMENT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."FACTURES_ENTETES" s WHERE NOT wdparse_import.vide(s."IDEXPORTS_COMPTABLES_REGLEMENT") AND wdparse_import.nombre(s."IDEXPORTS_COMPTABLES_REGLEMENT")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'FACTURES_ENTETES' AS table_hfsql, 'NUM_PIECE_CPT_FACTURE' AS colonne, 'texte de plus de 15 caractères' AS controle, (SELECT count(*) FROM wdparse_import."FACTURES_ENTETES" s WHERE length(s."NUM_PIECE_CPT_FACTURE") > 15) AS anomalies
UNION ALL
SELECT 'FACTURES_ENTETES' AS table_hfsql, 'NUM_PIECE_CPT_REGLEMENT' AS colonne, 'texte de plus de 15 caractères' AS controle, (SELECT count(*) FROM wdparse_import."FACTURES_ENTETES" s WHERE length(s."NUM_PIECE_CPT_REGLEMENT") > 15) AS anomalies
UNION ALL
SELECT 'FACTURES_ENTETES' AS table_hfsql, 'IDFACTURES_ENTETES' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDFACTURES_ENTETES")::BIGINT AS k1 FROM wdparse_import."FACTURES_ENTETES" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'FACTURES_ENTETES' AS table_hfsql, 'IDPREFACTURES_ENTETES' AS colonne, 'doublon (contrainte unique)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT nullif(wdparse_import.nombre(s."IDPREFACTURES_ENTETES"), 0)::BIGINT AS k1 FROM wdparse_import."FACTURES_ENTETES" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'FACTURES_ENTETES' AS table_hfsql, 'NUM_FACTURE' AS colonne, 'doublon (contrainte unique)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT s."NUM_FACTURE" AS k1 FROM wdparse_import."FACTURES_ENTETES" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'PREFACTURES_TVA_DETAIL' AS table_hfsql, 'IDPREFACTURES_TVA_DETAIL' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_TVA_DETAIL" s WHERE NOT wdparse_import.vide(s."IDPREFACTURES_TVA_DETAIL") AND wdparse_import.nombre(s."IDPREFACTURES_TVA_DETAIL")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'PREFACTURES_TVA_DETAIL' AS table_hfsql, 'IDPREFACTURES_TVA_DETAIL' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_TVA_DETAIL" s WHERE wdparse_import.vide(s."IDPREFACTURES_TVA_DETAIL") AND wdparse_import.nombre(s."IDPREFACTURES_TVA_DETAIL")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'PREFACTURES_TVA_DETAIL' AS table_hfsql, 'IDPREFACTURES_ENTETES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_TVA_DETAIL" s WHERE NOT wdparse_import.vide(s."IDPREFACTURES_ENTETES") AND wdparse_import.nombre(s."IDPREFACTURES_ENTETES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'PREFACTURES_TVA_DETAIL' AS table_hfsql, 'MONTANT_HT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_TVA_DETAIL" s WHERE NOT wdparse_import.vide(s."MONTANT_HT") AND wdparse_import.nombre(s."MONTANT_HT")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'PREFACTURES_TVA_DETAIL' AS table_hfsql, 'IDTVA_TAUX' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_TVA_DETAIL" s WHERE NOT wdparse_import.vide(s."IDTVA_TAUX") AND wdparse_import.nombre(s."IDTVA_TAUX")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'PREFACTURES_TVA_DETAIL' AS table_hfsql, 'CODE_TVA_TAUX' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_TVA_DETAIL" s WHERE length(s."CODE_TVA_TAUX") > 20) AS anomalies
UNION ALL
SELECT 'PREFACTURES_TVA_DETAIL' AS table_hfsql, 'TVA_TAUX' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_TVA_DETAIL" s WHERE NOT wdparse_import.vide(s."TVA_TAUX") AND wdparse_import.nombre(s."TVA_TAUX")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'PREFACTURES_TVA_DETAIL' AS table_hfsql, 'MONTANT_TVA' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_TVA_DETAIL" s WHERE NOT wdparse_import.vide(s."MONTANT_TVA") AND wdparse_import.nombre(s."MONTANT_TVA")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'PREFACTURES_TVA_DETAIL' AS table_hfsql, 'MONTANT_TTC' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_TVA_DETAIL" s WHERE NOT wdparse_import.vide(s."MONTANT_TTC") AND wdparse_import.nombre(s."MONTANT_TTC")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'PREFACTURES_TVA_DETAIL' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_TVA_DETAIL" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'PREFACTURES_TVA_DETAIL' AS table_hfsql, 'IDPREFACTURES_TVA_DETAIL' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDPREFACTURES_TVA_DETAIL")::BIGINT AS k1 FROM wdparse_import."PREFACTURES_TVA_DETAIL" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'VIREMENTS' AS table_hfsql, 'IDVIREMENTS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."VIREMENTS" s WHERE NOT wdparse_import.vide(s."IDVIREMENTS") AND wdparse_import.nombre(s."IDVIREMENTS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'VIREMENTS' AS table_hfsql, 'IDVIREMENTS' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."VIREMENTS" s WHERE wdparse_import.vide(s."IDVIREMENTS") AND wdparse_import.nombre(s."IDVIREMENTS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'VIREMENTS' AS table_hfsql, 'DATE_VIREMENT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."VIREMENTS" s WHERE NOT wdparse_import.date_vide(s."DATE_VIREMENT") AND wdparse_import.date(s."DATE_VIREMENT") IS NULL) AS anomalies
UNION ALL
SELECT 'VIREMENTS' AS table_hfsql, 'IDBANQUES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."VIREMENTS" s WHERE NOT wdparse_import.vide(s."IDBANQUES") AND wdparse_import.nombre(s."IDBANQUES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'VIREMENTS' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."VIREMENTS" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'VIREMENTS' AS table_hfsql, 'IDMODE_REGLEMENT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."VIREMENTS" s WHERE NOT wdparse_import.vide(s."IDMODE_REGLEMENT") AND wdparse_import.nombre(s."IDMODE_REGLEMENT")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'VIREMENTS' AS table_hfsql, 'DATE_DU' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."VIREMENTS" s WHERE NOT wdparse_import.date_vide(s."DATE_DU") AND wdparse_import.date(s."DATE_DU") IS NULL) AS anomalies
UNION ALL
SELECT 'VIREMENTS' AS table_hfsql, 'DATE_AU' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."VIREMENTS" s WHERE NOT wdparse_import.date_vide(s."DATE_AU") AND wdparse_import.date(s."DATE_AU") IS NULL) AS anomalies
UNION ALL
SELECT 'VIREMENTS' AS table_hfsql, 'TYPE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."VIREMENTS" s WHERE NOT wdparse_import.vide(s."TYPE") AND wdparse_import.nombre(s."TYPE")::SMALLINT IS NULL) AS anomalies
UNION ALL
SELECT 'VIREMENTS' AS table_hfsql, 'CAMPAGNE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."VIREMENTS" s WHERE NOT wdparse_import.vide(s."CAMPAGNE") AND wdparse_import.nombre(s."CAMPAGNE")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'VIREMENTS' AS table_hfsql, 'LIBELLE' AS colonne, 'texte de plus de 100 caractères' AS controle, (SELECT count(*) FROM wdparse_import."VIREMENTS" s WHERE length(s."LIBELLE") > 100) AS anomalies
UNION ALL
SELECT 'VIREMENTS' AS table_hfsql, 'IDSITES_DISTILLERIES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."VIREMENTS" s WHERE NOT wdparse_import.vide(s."IDSITES_DISTILLERIES") AND wdparse_import.nombre(s."IDSITES_DISTILLERIES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'VIREMENTS' AS table_hfsql, 'IDVIREMENTS' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDVIREMENTS")::BIGINT AS k1 FROM wdparse_import."VIREMENTS" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'EXPORTS_COMPTABLES' AS table_hfsql, 'IDEXPORTS_COMPTABLES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."EXPORTS_COMPTABLES" s WHERE NOT wdparse_import.vide(s."IDEXPORTS_COMPTABLES") AND wdparse_import.nombre(s."IDEXPORTS_COMPTABLES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'EXPORTS_COMPTABLES' AS table_hfsql, 'IDEXPORTS_COMPTABLES' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."EXPORTS_COMPTABLES" s WHERE wdparse_import.vide(s."IDEXPORTS_COMPTABLES") AND wdparse_import.nombre(s."IDEXPORTS_COMPTABLES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'EXPORTS_COMPTABLES' AS table_hfsql, 'DATE_EXPORT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."EXPORTS_COMPTABLES" s WHERE NOT wdparse_import.date_vide(s."DATE_EXPORT") AND wdparse_import.date(s."DATE_EXPORT") IS NULL) AS anomalies
UNION ALL
SELECT 'EXPORTS_COMPTABLES' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."EXPORTS_COMPTABLES" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'EXPORTS_COMPTABLES' AS table_hfsql, 'GENERATION_FACTURATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."EXPORTS_COMPTABLES" s WHERE NOT wdparse_import.vide(s."GENERATION_FACTURATION") AND wdparse_import.booleen(s."GENERATION_FACTURATION") IS NULL) AS anomalies
UNION ALL
SELECT 'EXPORTS_COMPTABLES' AS table_hfsql, 'GENERATION_REGLEMENT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."EXPORTS_COMPTABLES" s WHERE NOT wdparse_import.vide(s."GENERATION_REGLEMENT") AND wdparse_import.booleen(s."GENERATION_REGLEMENT") IS NULL) AS anomalies
UNION ALL
SELECT 'EXPORTS_COMPTABLES' AS table_hfsql, 'CAMPAGNE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."EXPORTS_COMPTABLES" s WHERE NOT wdparse_import.vide(s."CAMPAGNE") AND wdparse_import.nombre(s."CAMPAGNE")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'EXPORTS_COMPTABLES' AS table_hfsql, 'TYPE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."EXPORTS_COMPTABLES" s WHERE NOT wdparse_import.vide(s."TYPE") AND wdparse_import.nombre(s."TYPE")::SMALLINT IS NULL) AS anomalies
UNION ALL
SELECT 'EXPORTS_COMPTABLES' AS table_hfsql, 'DATE_DU' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."EXPORTS_COMPTABLES" s WHERE NOT wdparse_import.date_vide(s."DATE_DU") AND wdparse_import.date(s."DATE_DU") IS NULL) AS anomalies
UNION ALL
SELECT 'EXPORTS_COMPTABLES' AS table_hfsql, 'DATE_AU' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."EXPORTS_COMPTABLES" s WHERE NOT wdparse_import.date_vide(s."DATE_AU") AND wdparse_import.date(s."DATE_AU") IS NULL) AS anomalies
UNION ALL
SELECT 'EXPORTS_COMPTABLES' AS table_hfsql, 'FACTURE_DISTILLERIE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."EXPORTS_COMPTABLES" s WHERE NOT wdparse_import.vide(s."FACTURE_DISTILLERIE") AND wdparse_import.booleen(s."FACTURE_DISTILLERIE") IS NULL) AS anomalies
UNION ALL
SELECT 'EXPORTS_COMPTABLES' AS table_hfsql, 'FACTURE_GROUPEMENT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."EXPORTS_COMPTABLES" s WHERE NOT wdparse_import.vide(s."FACTURE_GROUPEMENT") AND wdparse_import.booleen(s."FACTURE_GROUPEMENT") IS NULL) AS anomalies
UNION ALL
SELECT 'EXPORTS_COMPTABLES' AS table_hfsql, 'LIBELLE_COMPTABLE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."EXPORTS_COMPTABLES" s WHERE length(s."LIBELLE_COMPTABLE") > 50) AS anomalies
UNION ALL
SELECT 'EXPORTS_COMPTABLES' AS table_hfsql, 'LIBELLE' AS colonne, 'texte de plus de 100 caractères' AS controle, (SELECT count(*) FROM wdparse_import."EXPORTS_COMPTABLES" s WHERE length(s."LIBELLE") > 100) AS anomalies
UNION ALL
SELECT 'EXPORTS_COMPTABLES' AS table_hfsql, 'IDEXPORTS_COMPTABLES' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDEXPORTS_COMPTABLES")::BIGINT AS k1 FROM wdparse_import."EXPORTS_COMPTABLES" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'ALCOOL_OBTENU' AS table_hfsql, 'IDALCOOL_OBTENU' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ALCOOL_OBTENU" s WHERE NOT wdparse_import.vide(s."IDALCOOL_OBTENU") AND wdparse_import.nombre(s."IDALCOOL_OBTENU")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'ALCOOL_OBTENU' AS table_hfsql, 'IDALCOOL_OBTENU' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."ALCOOL_OBTENU" s WHERE wdparse_import.vide(s."IDALCOOL_OBTENU") AND wdparse_import.nombre(s."IDALCOOL_OBTENU")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'ALCOOL_OBTENU' AS table_hfsql, 'IDSITES_DISTILLERIES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ALCOOL_OBTENU" s WHERE NOT wdparse_import.vide(s."IDSITES_DISTILLERIES") AND wdparse_import.nombre(s."IDSITES_DISTILLERIES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'ALCOOL_OBTENU' AS table_hfsql, 'TypeMLV' AS colonne, 'texte de plus de 1 caractères' AS controle, (SELECT count(*) FROM wdparse_import."ALCOOL_OBTENU" s WHERE length(s."TypeMLV") > 1) AS anomalies
UNION ALL
SELECT 'ALCOOL_OBTENU' AS table_hfsql, 'HLAlcoolObtenu' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ALCOOL_OBTENU" s WHERE NOT wdparse_import.vide(s."HLAlcoolObtenu") AND wdparse_import.nombre(s."HLAlcoolObtenu")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'ALCOOL_OBTENU' AS table_hfsql, 'CAMPAGNE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ALCOOL_OBTENU" s WHERE NOT wdparse_import.vide(s."CAMPAGNE") AND wdparse_import.nombre(s."CAMPAGNE")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'ALCOOL_OBTENU' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ALCOOL_OBTENU" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'ALCOOL_OBTENU' AS table_hfsql, 'DegreObtenu' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ALCOOL_OBTENU" s WHERE NOT wdparse_import.vide(s."DegreObtenu") AND wdparse_import.nombre(s."DegreObtenu")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'ALCOOL_OBTENU' AS table_hfsql, 'DoitEtreAffecte' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ALCOOL_OBTENU" s WHERE NOT wdparse_import.vide(s."DoitEtreAffecte") AND wdparse_import.booleen(s."DoitEtreAffecte") IS NULL) AS anomalies
UNION ALL
SELECT 'ALCOOL_OBTENU' AS table_hfsql, 'DegréObtenuNonarrondi' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ALCOOL_OBTENU" s WHERE NOT wdparse_import.vide(s."DegréObtenuNonarrondi") AND wdparse_import.nombre(s."DegréObtenuNonarrondi")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'ALCOOL_OBTENU' AS table_hfsql, 'IDALCOOL_OBTENU' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDALCOOL_OBTENU")::BIGINT AS k1 FROM wdparse_import."ALCOOL_OBTENU" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'ALCOOL_OBTENU' AS table_hfsql, 'CAMPAGNE, IDSITES_DISTILLERIES, TypeMLV' AS colonne, 'doublon (index unique CAMPAGNEIDSITES_DISTILLERIESTypeMLV)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."CAMPAGNE")::INTEGER AS k1, nullif(wdparse_import.nombre(s."IDSITES_DISTILLERIES"), 0)::BIGINT AS k2, s."TypeMLV" AS k3 FROM wdparse_import."ALCOOL_OBTENU" s) k WHERE k1 IS NOT NULL AND k2 IS NOT NULL AND k3 IS NOT NULL GROUP BY k1, k2, k3 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'APPORT_TRANSFERT_REPARTITION' AS table_hfsql, 'IDAPPORT_TRANSFERT_REPARTITION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TRANSFERT_REPARTITION" s WHERE NOT wdparse_import.vide(s."IDAPPORT_TRANSFERT_REPARTITION") AND wdparse_import.nombre(s."IDAPPORT_TRANSFERT_REPARTITION")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_TRANSFERT_REPARTITION' AS table_hfsql, 'IDAPPORT_TRANSFERT_REPARTITION' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TRANSFERT_REPARTITION" s WHERE wdparse_import.vide(s."IDAPPORT_TRANSFERT_REPARTITION") AND wdparse_import.nombre(s."IDAPPORT_TRANSFERT_REPARTITION")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_TRANSFERT_REPARTITION' AS table_hfsql, 'POIDSNET' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TRANSFERT_REPARTITION" s WHERE NOT wdparse_import.vide(s."POIDSNET") AND wdparse_import.nombre(s."POIDSNET")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_TRANSFERT_REPARTITION' AS table_hfsql, 'VOLUME' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TRANSFERT_REPARTITION" s WHERE NOT wdparse_import.vide(s."VOLUME") AND wdparse_import.nombre(s."VOLUME")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_TRANSFERT_REPARTITION' AS table_hfsql, 'ALCP' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TRANSFERT_REPARTITION" s WHERE NOT wdparse_import.vide(s."ALCP") AND wdparse_import.nombre(s."ALCP")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_TRANSFERT_REPARTITION' AS table_hfsql, 'IDAPPORT_TRANSFERT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TRANSFERT_REPARTITION" s WHERE NOT wdparse_import.vide(s."IDAPPORT_TRANSFERT") AND wdparse_import.nombre(s."IDAPPORT_TRANSFERT")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_TRANSFERT_REPARTITION' AS table_hfsql, 'IDAPPORTS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TRANSFERT_REPARTITION" s WHERE NOT wdparse_import.vide(s."IDAPPORTS") AND wdparse_import.nombre(s."IDAPPORTS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_TRANSFERT_REPARTITION' AS table_hfsql, 'ALCOOLOBTENU' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TRANSFERT_REPARTITION" s WHERE NOT wdparse_import.vide(s."ALCOOLOBTENU") AND wdparse_import.nombre(s."ALCOOLOBTENU")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'APPORT_TRANSFERT_REPARTITION' AS table_hfsql, 'IDAPPORT_TRANSFERT_REPARTITION' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDAPPORT_TRANSFERT_REPARTITION")::BIGINT AS k1 FROM wdparse_import."APPORT_TRANSFERT_REPARTITION" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'APPORT_TRANSFERT_REPARTITION' AS table_hfsql, 'IDAPPORT_TRANSFERT, IDAPPORTS' AS colonne, 'doublon (index unique IDAPPORT_TRANSFERTIDAPPORTS)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT nullif(wdparse_import.nombre(s."IDAPPORT_TRANSFERT"), 0)::BIGINT AS k1, nullif(wdparse_import.nombre(s."IDAPPORTS"), 0)::BIGINT AS k2 FROM wdparse_import."APPORT_TRANSFERT_REPARTITION" s) k WHERE k1 IS NOT NULL AND k2 IS NOT NULL GROUP BY k1, k2 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'CUVES' AS table_hfsql, 'IDCUVES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."CUVES" s WHERE NOT wdparse_import.vide(s."IDCUVES") AND wdparse_import.nombre(s."IDCUVES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'CUVES' AS table_hfsql, 'IDCUVES' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."CUVES" s WHERE wdparse_import.vide(s."IDCUVES") AND wdparse_import.nombre(s."IDCUVES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'CUVES' AS table_hfsql, 'CODE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CUVES" s WHERE length(s."CODE") > 20) AS anomalies
UNION ALL
SELECT 'CUVES' AS table_hfsql, 'LIBELLE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."CUVES" s WHERE length(s."LIBELLE") > 50) AS anomalies
UNION ALL
SELECT 'CUVES' AS table_hfsql, 'IDSITES_DISTILLERIES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."CUVES" s WHERE NOT wdparse_import.vide(s."IDSITES_DISTILLERIES") AND wdparse_import.nombre(s."IDSITES_DISTILLERIES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'CUVES' AS table_hfsql, 'EST_INACTIF' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."CUVES" s WHERE NOT wdparse_import.vide(s."EST_INACTIF") AND wdparse_import.booleen(s."EST_INACTIF") IS NULL) AS anomalies
UNION ALL
SELECT 'CUVES' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."CUVES" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'CUVES' AS table_hfsql, 'IDCUVES' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDCUVES")::BIGINT AS k1 FROM wdparse_import."CUVES" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'CUVES' AS table_hfsql, 'IDSITES_DISTILLERIES, CODE' AS colonne, 'doublon (index unique IDSITES_DISTILLERIESCODE)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT nullif(wdparse_import.nombre(s."IDSITES_DISTILLERIES"), 0)::BIGINT AS k1, s."CODE" AS k2 FROM wdparse_import."CUVES" s) k WHERE k1 IS NOT NULL AND k2 IS NOT NULL GROUP BY k1, k2 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'TYPE_ALCOOL' AS table_hfsql, 'IDTYPE_ALCOOL' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."TYPE_ALCOOL" s WHERE NOT wdparse_import.vide(s."IDTYPE_ALCOOL") AND wdparse_import.nombre(s."IDTYPE_ALCOOL")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'TYPE_ALCOOL' AS table_hfsql, 'IDTYPE_ALCOOL' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."TYPE_ALCOOL" s WHERE wdparse_import.vide(s."IDTYPE_ALCOOL") AND wdparse_import.nombre(s."IDTYPE_ALCOOL")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'TYPE_ALCOOL' AS table_hfsql, 'CodeTypeAlcool' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."TYPE_ALCOOL" s WHERE length(s."CodeTypeAlcool") > 50) AS anomalies
UNION ALL
SELECT 'TYPE_ALCOOL' AS table_hfsql, 'TypeOnivin' AS colonne, 'texte de plus de 3 caractères' AS controle, (SELECT count(*) FROM wdparse_import."TYPE_ALCOOL" s WHERE length(s."TypeOnivin") > 3) AS anomalies
UNION ALL
SELECT 'TYPE_ALCOOL' AS table_hfsql, 'TAVAlcool' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."TYPE_ALCOOL" s WHERE length(s."TAVAlcool") > 50) AS anomalies
UNION ALL
SELECT 'TYPE_ALCOOL' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."TYPE_ALCOOL" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'TYPE_ALCOOL' AS table_hfsql, 'Colonne_FrAgrimer' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."TYPE_ALCOOL" s WHERE NOT wdparse_import.vide(s."Colonne_FrAgrimer") AND wdparse_import.nombre(s."Colonne_FrAgrimer")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'TYPE_ALCOOL' AS table_hfsql, 'IDTYPE_ALCOOL' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDTYPE_ALCOOL")::BIGINT AS k1 FROM wdparse_import."TYPE_ALCOOL" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'TYPE_ALCOOL' AS table_hfsql, 'CodeTypeAlcool' AS colonne, 'doublon (contrainte unique)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT s."CodeTypeAlcool" AS k1 FROM wdparse_import."TYPE_ALCOOL" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_ENTETE' AS table_hfsql, 'IDETAT_FRAGRIMER_ENTETE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_ENTETE" s WHERE NOT wdparse_import.vide(s."IDETAT_FRAGRIMER_ENTETE") AND wdparse_import.nombre(s."IDETAT_FRAGRIMER_ENTETE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_ENTETE' AS table_hfsql, 'IDETAT_FRAGRIMER_ENTETE' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_ENTETE" s WHERE wdparse_import.vide(s."IDETAT_FRAGRIMER_ENTETE") AND wdparse_import.nombre(s."IDETAT_FRAGRIMER_ENTETE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_ENTETE' AS table_hfsql, 'TypeEtat' AS colonne, 'texte de plus de 10 caractères' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_ENTETE" s WHERE length(s."TypeEtat") > 10) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_ENTETE' AS table_hfsql, 'LIBELLE' AS colonne, 'texte de plus de 150 caractères' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_ENTETE" s WHERE length(s."LIBELLE") > 150) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_ENTETE' AS table_hfsql, 'DateEtat' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_ENTETE" s WHERE NOT wdparse_import.date_vide(s."DateEtat") AND wdparse_import.date(s."DateEtat") IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_ENTETE' AS table_hfsql, 'DebutPeriode' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_ENTETE" s WHERE NOT wdparse_import.date_vide(s."DebutPeriode") AND wdparse_import.date(s."DebutPeriode") IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_ENTETE' AS table_hfsql, 'FinPeriode' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_ENTETE" s WHERE NOT wdparse_import.date_vide(s."FinPeriode") AND wdparse_import.date(s."FinPeriode") IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_ENTETE' AS table_hfsql, 'TypeMLV' AS colonne, 'texte de plus de 1 caractères' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_ENTETE" s WHERE length(s."TypeMLV") > 1) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_ENTETE' AS table_hfsql, 'ALCPAAffecter' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_ENTETE" s WHERE NOT wdparse_import.vide(s."ALCPAAffecter") AND wdparse_import.nombre(s."ALCPAAffecter")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_ENTETE' AS table_hfsql, 'VOLUMEAAffecter' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_ENTETE" s WHERE NOT wdparse_import.vide(s."VOLUMEAAffecter") AND wdparse_import.nombre(s."VOLUMEAAffecter")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_ENTETE' AS table_hfsql, 'PDSAAffecter' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_ENTETE" s WHERE NOT wdparse_import.vide(s."PDSAAffecter") AND wdparse_import.nombre(s."PDSAAffecter")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_ENTETE' AS table_hfsql, 'CoefObtentionAlcool' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_ENTETE" s WHERE NOT wdparse_import.vide(s."CoefObtentionAlcool") AND wdparse_import.nombre(s."CoefObtentionAlcool")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_ENTETE' AS table_hfsql, 'AlcoolAObtenir' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_ENTETE" s WHERE NOT wdparse_import.vide(s."AlcoolAObtenir") AND wdparse_import.nombre(s."AlcoolAObtenir")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_ENTETE' AS table_hfsql, 'AideDistillation' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_ENTETE" s WHERE NOT wdparse_import.vide(s."AideDistillation") AND wdparse_import.booleen(s."AideDistillation") IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_ENTETE' AS table_hfsql, 'Experimentation' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_ENTETE" s WHERE NOT wdparse_import.vide(s."Experimentation") AND wdparse_import.booleen(s."Experimentation") IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_ENTETE' AS table_hfsql, 'Collecte' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_ENTETE" s WHERE NOT wdparse_import.vide(s."Collecte") AND wdparse_import.booleen(s."Collecte") IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_ENTETE' AS table_hfsql, 'SoldeAnnexe' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_ENTETE" s WHERE NOT wdparse_import.vide(s."SoldeAnnexe") AND wdparse_import.booleen(s."SoldeAnnexe") IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_ENTETE' AS table_hfsql, 'Redistillation' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_ENTETE" s WHERE NOT wdparse_import.vide(s."Redistillation") AND wdparse_import.booleen(s."Redistillation") IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_ENTETE' AS table_hfsql, 'AideCarbuIndustrie' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_ENTETE" s WHERE NOT wdparse_import.vide(s."AideCarbuIndustrie") AND wdparse_import.booleen(s."AideCarbuIndustrie") IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_ENTETE' AS table_hfsql, 'DateExport' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_ENTETE" s WHERE NOT wdparse_import.date_vide(s."DateExport") AND wdparse_import.date(s."DateExport") IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_ENTETE' AS table_hfsql, 'Campagne' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_ENTETE" s WHERE NOT wdparse_import.vide(s."Campagne") AND wdparse_import.nombre(s."Campagne")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_ENTETE' AS table_hfsql, 'IDAPPORT_TYPE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_ENTETE" s WHERE NOT wdparse_import.vide(s."IDAPPORT_TYPE") AND wdparse_import.nombre(s."IDAPPORT_TYPE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_ENTETE' AS table_hfsql, 'IDSITES_DISTILLERIES_Apport' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_ENTETE" s WHERE NOT wdparse_import.vide(s."IDSITES_DISTILLERIES_Apport") AND wdparse_import.nombre(s."IDSITES_DISTILLERIES_Apport")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_ENTETE' AS table_hfsql, 'IDSITES_DISTILLERIES_Annexe' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_ENTETE" s WHERE NOT wdparse_import.vide(s."IDSITES_DISTILLERIES_Annexe") AND wdparse_import.nombre(s."IDSITES_DISTILLERIES_Annexe")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_ENTETE' AS table_hfsql, 'IDTYPE_ALCOOL' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_ENTETE" s WHERE NOT wdparse_import.vide(s."IDTYPE_ALCOOL") AND wdparse_import.nombre(s."IDTYPE_ALCOOL")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_ENTETE' AS table_hfsql, 'TypeDeVin' AS colonne, 'texte de plus de 1 caractères' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_ENTETE" s WHERE length(s."TypeDeVin") > 1) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_ENTETE' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_ENTETE" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_ENTETE' AS table_hfsql, 'ModeCalcul' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_ENTETE" s WHERE NOT wdparse_import.vide(s."ModeCalcul") AND wdparse_import.nombre(s."ModeCalcul")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_ENTETE' AS table_hfsql, 'AlcoolLivre' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_ENTETE" s WHERE NOT wdparse_import.vide(s."AlcoolLivre") AND wdparse_import.nombre(s."AlcoolLivre")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_ENTETE' AS table_hfsql, 'DateLivraison' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_ENTETE" s WHERE NOT wdparse_import.date_vide(s."DateLivraison") AND wdparse_import.date(s."DateLivraison") IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_ENTETE' AS table_hfsql, 'IDETAT_FRAGRIMER_ENTETE' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDETAT_FRAGRIMER_ENTETE")::BIGINT AS k1 FROM wdparse_import."ETAT_FRAGRIMER_ENTETE" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_DETAIL' AS table_hfsql, 'IDETAT_FRAGRIMER_DETAIL' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_DETAIL" s WHERE NOT wdparse_import.vide(s."IDETAT_FRAGRIMER_DETAIL") AND wdparse_import.nombre(s."IDETAT_FRAGRIMER_DETAIL")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_DETAIL' AS table_hfsql, 'IDETAT_FRAGRIMER_DETAIL' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_DETAIL" s WHERE wdparse_import.vide(s."IDETAT_FRAGRIMER_DETAIL") AND wdparse_import.nombre(s."IDETAT_FRAGRIMER_DETAIL")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_DETAIL' AS table_hfsql, 'IDETAT_FRAGRIMER_ENTETE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_DETAIL" s WHERE NOT wdparse_import.vide(s."IDETAT_FRAGRIMER_ENTETE") AND wdparse_import.nombre(s."IDETAT_FRAGRIMER_ENTETE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_DETAIL' AS table_hfsql, 'IDAPPORTS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_DETAIL" s WHERE NOT wdparse_import.vide(s."IDAPPORTS") AND wdparse_import.nombre(s."IDAPPORTS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_DETAIL' AS table_hfsql, 'VSI' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_DETAIL" s WHERE NOT wdparse_import.vide(s."VSI") AND wdparse_import.booleen(s."VSI") IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_DETAIL' AS table_hfsql, 'PDSAffecte' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_DETAIL" s WHERE NOT wdparse_import.vide(s."PDSAffecte") AND wdparse_import.nombre(s."PDSAffecte")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_DETAIL' AS table_hfsql, 'VOLAffecte' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_DETAIL" s WHERE NOT wdparse_import.vide(s."VOLAffecte") AND wdparse_import.nombre(s."VOLAffecte")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_DETAIL' AS table_hfsql, 'ALCPAffecte' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_DETAIL" s WHERE NOT wdparse_import.vide(s."ALCPAffecte") AND wdparse_import.nombre(s."ALCPAffecte")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_DETAIL' AS table_hfsql, 'AlcObtenuAffecte' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_DETAIL" s WHERE NOT wdparse_import.vide(s."AlcObtenuAffecte") AND wdparse_import.nombre(s."AlcObtenuAffecte")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_DETAIL' AS table_hfsql, 'AlcLivre' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_DETAIL" s WHERE NOT wdparse_import.vide(s."AlcLivre") AND wdparse_import.nombre(s."AlcLivre")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_DETAIL' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_DETAIL" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_DETAIL' AS table_hfsql, 'IDETAT_FRAGRIMER_DETAIL' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDETAT_FRAGRIMER_DETAIL")::BIGINT AS k1 FROM wdparse_import."ETAT_FRAGRIMER_DETAIL" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_PRODUITS' AS table_hfsql, 'IDETAT_FRAGRIMER_PRODUITS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_PRODUITS" s WHERE NOT wdparse_import.vide(s."IDETAT_FRAGRIMER_PRODUITS") AND wdparse_import.nombre(s."IDETAT_FRAGRIMER_PRODUITS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_PRODUITS' AS table_hfsql, 'IDETAT_FRAGRIMER_PRODUITS' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_PRODUITS" s WHERE wdparse_import.vide(s."IDETAT_FRAGRIMER_PRODUITS") AND wdparse_import.nombre(s."IDETAT_FRAGRIMER_PRODUITS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_PRODUITS' AS table_hfsql, 'IDETAT_FRAGRIMER_ENTETE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_PRODUITS" s WHERE NOT wdparse_import.vide(s."IDETAT_FRAGRIMER_ENTETE") AND wdparse_import.nombre(s."IDETAT_FRAGRIMER_ENTETE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_PRODUITS' AS table_hfsql, 'IDPRODUITS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_PRODUITS" s WHERE NOT wdparse_import.vide(s."IDPRODUITS") AND wdparse_import.nombre(s."IDPRODUITS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_PRODUITS' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_PRODUITS" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_PRODUITS' AS table_hfsql, 'IDETAT_FRAGRIMER_PRODUITS' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDETAT_FRAGRIMER_PRODUITS")::BIGINT AS k1 FROM wdparse_import."ETAT_FRAGRIMER_PRODUITS" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_PRODUITS' AS table_hfsql, 'IDETAT_FRAGRIMER_ENTETE, IDPRODUITS' AS colonne, 'doublon (index unique IDETAT_FRAGRIMER_ENTETEIDPRODUITS)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT nullif(wdparse_import.nombre(s."IDETAT_FRAGRIMER_ENTETE"), 0)::BIGINT AS k1, nullif(wdparse_import.nombre(s."IDPRODUITS"), 0)::BIGINT AS k2 FROM wdparse_import."ETAT_FRAGRIMER_PRODUITS" s) k WHERE k1 IS NOT NULL AND k2 IS NOT NULL GROUP BY k1, k2 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_APPORTEURS' AS table_hfsql, 'IDETAT_FRAGRIMER_APPORTEURS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_APPORTEURS" s WHERE NOT wdparse_import.vide(s."IDETAT_FRAGRIMER_APPORTEURS") AND wdparse_import.nombre(s."IDETAT_FRAGRIMER_APPORTEURS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_APPORTEURS' AS table_hfsql, 'IDETAT_FRAGRIMER_APPORTEURS' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_APPORTEURS" s WHERE wdparse_import.vide(s."IDETAT_FRAGRIMER_APPORTEURS") AND wdparse_import.nombre(s."IDETAT_FRAGRIMER_APPORTEURS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_APPORTEURS' AS table_hfsql, 'IDETAT_FRAGRIMER_ENTETE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_APPORTEURS" s WHERE NOT wdparse_import.vide(s."IDETAT_FRAGRIMER_ENTETE") AND wdparse_import.nombre(s."IDETAT_FRAGRIMER_ENTETE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_APPORTEURS' AS table_hfsql, 'IDAPPORTEURS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_APPORTEURS" s WHERE NOT wdparse_import.vide(s."IDAPPORTEURS") AND wdparse_import.nombre(s."IDAPPORTEURS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_APPORTEURS' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_APPORTEURS" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_APPORTEURS' AS table_hfsql, 'IDETAT_FRAGRIMER_APPORTEURS' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDETAT_FRAGRIMER_APPORTEURS")::BIGINT AS k1 FROM wdparse_import."ETAT_FRAGRIMER_APPORTEURS" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_APPORTEURS' AS table_hfsql, 'IDETAT_FRAGRIMER_ENTETE, IDAPPORTEURS' AS colonne, 'doublon (index unique IDETAT_FRAGRIMER_ENTETEIDAPPORTEURS1)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT nullif(wdparse_import.nombre(s."IDETAT_FRAGRIMER_ENTETE"), 0)::BIGINT AS k1, nullif(wdparse_import.nombre(s."IDAPPORTEURS"), 0)::BIGINT AS k2 FROM wdparse_import."ETAT_FRAGRIMER_APPORTEURS" s) k WHERE k1 IS NOT NULL AND k2 IS NOT NULL GROUP BY k1, k2 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_APPORTS' AS table_hfsql, 'IDETAT_FRAGRIMER_APPORTS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_APPORTS" s WHERE NOT wdparse_import.vide(s."IDETAT_FRAGRIMER_APPORTS") AND wdparse_import.nombre(s."IDETAT_FRAGRIMER_APPORTS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_APPORTS' AS table_hfsql, 'IDETAT_FRAGRIMER_APPORTS' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_APPORTS" s WHERE wdparse_import.vide(s."IDETAT_FRAGRIMER_APPORTS") AND wdparse_import.nombre(s."IDETAT_FRAGRIMER_APPORTS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_APPORTS' AS table_hfsql, 'IDETAT_FRAGRIMER_ENTETE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_APPORTS" s WHERE NOT wdparse_import.vide(s."IDETAT_FRAGRIMER_ENTETE") AND wdparse_import.nombre(s."IDETAT_FRAGRIMER_ENTETE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_APPORTS' AS table_hfsql, 'IDAPPORTS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_APPORTS" s WHERE NOT wdparse_import.vide(s."IDAPPORTS") AND wdparse_import.nombre(s."IDAPPORTS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_APPORTS' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_APPORTS" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_APPORTS' AS table_hfsql, 'IDETAT_FRAGRIMER_APPORTS' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDETAT_FRAGRIMER_APPORTS")::BIGINT AS k1 FROM wdparse_import."ETAT_FRAGRIMER_APPORTS" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'NOMENCLATURE_CEE' AS table_hfsql, 'IDNOMENCLATURE_CEE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."NOMENCLATURE_CEE" s WHERE NOT wdparse_import.vide(s."IDNOMENCLATURE_CEE") AND wdparse_import.nombre(s."IDNOMENCLATURE_CEE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'NOMENCLATURE_CEE' AS table_hfsql, 'IDNOMENCLATURE_CEE' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."NOMENCLATURE_CEE" s WHERE wdparse_import.vide(s."IDNOMENCLATURE_CEE") AND wdparse_import.nombre(s."IDNOMENCLATURE_CEE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'NOMENCLATURE_CEE' AS table_hfsql, 'CODE' AS colonne, 'texte de plus de 8 caractères' AS controle, (SELECT count(*) FROM wdparse_import."NOMENCLATURE_CEE" s WHERE length(s."CODE") > 8) AS anomalies
UNION ALL
SELECT 'NOMENCLATURE_CEE' AS table_hfsql, 'LIBELLE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."NOMENCLATURE_CEE" s WHERE length(s."LIBELLE") > 50) AS anomalies
UNION ALL
SELECT 'NOMENCLATURE_CEE' AS table_hfsql, 'CODE_STAT_REGION' AS colonne, 'texte de plus de 4 caractères' AS controle, (SELECT count(*) FROM wdparse_import."NOMENCLATURE_CEE" s WHERE length(s."CODE_STAT_REGION") > 4) AS anomalies
UNION ALL
SELECT 'NOMENCLATURE_CEE' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."NOMENCLATURE_CEE" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'NOMENCLATURE_CEE' AS table_hfsql, 'IDNOMENCLATURE_CEE' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDNOMENCLATURE_CEE")::BIGINT AS k1 FROM wdparse_import."NOMENCLATURE_CEE" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'NOMENCLATURE_CEE' AS table_hfsql, 'CODE' AS colonne, 'doublon (contrainte unique)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT s."CODE" AS k1 FROM wdparse_import."NOMENCLATURE_CEE" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'IDOPERATIONS_ENTETES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE NOT wdparse_import.vide(s."IDOPERATIONS_ENTETES") AND wdparse_import.nombre(s."IDOPERATIONS_ENTETES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'IDOPERATIONS_ENTETES' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE wdparse_import.vide(s."IDOPERATIONS_ENTETES") AND wdparse_import.nombre(s."IDOPERATIONS_ENTETES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'NUM_OPERATION' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE length(s."NUM_OPERATION") > 20) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'AAAAMM' AS colonne, 'texte de plus de 6 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE length(s."AAAAMM") > 6) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'CAMPAGNE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE NOT wdparse_import.vide(s."CAMPAGNE") AND wdparse_import.nombre(s."CAMPAGNE")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'DATE_MVT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE NOT wdparse_import.date_vide(s."DATE_MVT") AND wdparse_import.horodatage(s."DATE_MVT") IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'LIBELLE_OPERATION' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE length(s."LIBELLE_OPERATION") > 50) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'IDTYPE_OPERATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE NOT wdparse_import.vide(s."IDTYPE_OPERATION") AND wdparse_import.nombre(s."IDTYPE_OPERATION")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'CODE_TYPE_MOUVEMENT' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE length(s."CODE_TYPE_MOUVEMENT") > 20) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'IDSITES_DISTILLERIES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE NOT wdparse_import.vide(s."IDSITES_DISTILLERIES") AND wdparse_import.nombre(s."IDSITES_DISTILLERIES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'LIBELLE_SITE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE length(s."LIBELLE_SITE") > 20) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'NUM_ACCISE_ENTREPOT' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE length(s."NUM_ACCISE_ENTREPOT") > 50) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'IDSOUS_ENTREPOSITAIRES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE NOT wdparse_import.vide(s."IDSOUS_ENTREPOSITAIRES") AND wdparse_import.nombre(s."IDSOUS_ENTREPOSITAIRES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'LIBELLE_SOUS_ENTREPOSITAIRE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE length(s."LIBELLE_SOUS_ENTREPOSITAIRE") > 50) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'NUM_ACCISE_SOUS_ENTREPOSITAIRE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE length(s."NUM_ACCISE_SOUS_ENTREPOSITAIRE") > 20) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'IDCOMPTEURS_ALCOOL' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE NOT wdparse_import.vide(s."IDCOMPTEURS_ALCOOL") AND wdparse_import.nombre(s."IDCOMPTEURS_ALCOOL")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'NUM_COMPTEUR' AS colonne, 'texte de plus de 10 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE length(s."NUM_COMPTEUR") > 10) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'INDEX_VOLUME_AVANT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE NOT wdparse_import.vide(s."INDEX_VOLUME_AVANT") AND wdparse_import.nombre(s."INDEX_VOLUME_AVANT")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'INDEX_VOLUME_APRES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE NOT wdparse_import.vide(s."INDEX_VOLUME_APRES") AND wdparse_import.nombre(s."INDEX_VOLUME_APRES")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'INDEX_ALCOOL_AVANT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE NOT wdparse_import.vide(s."INDEX_ALCOOL_AVANT") AND wdparse_import.nombre(s."INDEX_ALCOOL_AVANT")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'INDEX_ALCOOL_APRES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE NOT wdparse_import.vide(s."INDEX_ALCOOL_APRES") AND wdparse_import.nombre(s."INDEX_ALCOOL_APRES")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'NUM_TIMBRE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE length(s."NUM_TIMBRE") > 20) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'NUM_DOC_ACCOMPAGNEMENT' AS colonne, 'texte de plus de 21 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE length(s."NUM_DOC_ACCOMPAGNEMENT") > 21) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'NUM_LAISSEZ_PASSER' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE length(s."NUM_LAISSEZ_PASSER") > 20) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'IDFOURNISSEURS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE NOT wdparse_import.vide(s."IDFOURNISSEURS") AND wdparse_import.nombre(s."IDFOURNISSEURS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'RAISON_SOCIALE_FOURNISSEUR' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE length(s."RAISON_SOCIALE_FOURNISSEUR") > 50) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'IDSITES_DISTILLERIES_EXTERNE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE NOT wdparse_import.vide(s."IDSITES_DISTILLERIES_EXTERNE") AND wdparse_import.nombre(s."IDSITES_DISTILLERIES_EXTERNE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'LIBELLE_SITE_EXTERNE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE length(s."LIBELLE_SITE_EXTERNE") > 50) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'NUM_ACCISE_SITE_EXTERNE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE length(s."NUM_ACCISE_SITE_EXTERNE") > 20) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'IDSOUS_ENTREPOSITAIRES_EXTERNE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE NOT wdparse_import.vide(s."IDSOUS_ENTREPOSITAIRES_EXTERNE") AND wdparse_import.nombre(s."IDSOUS_ENTREPOSITAIRES_EXTERNE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'LIBELLE_SOUS_ENTREPOSITAIRE_EXTERNE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE length(s."LIBELLE_SOUS_ENTREPOSITAIRE_EXTERNE") > 50) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'NUM_ACCISE_SOUS_ENTREPOSITAIRE_EXTERNE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE length(s."NUM_ACCISE_SOUS_ENTREPOSITAIRE_EXTERNE") > 50) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'IDTYPE_SORTIE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE NOT wdparse_import.vide(s."IDTYPE_SORTIE") AND wdparse_import.nombre(s."IDTYPE_SORTIE")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'CODE_TYPE_SORTIE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE length(s."CODE_TYPE_SORTIE") > 20) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'IDTYPE_REGIE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE NOT wdparse_import.vide(s."IDTYPE_REGIE") AND wdparse_import.nombre(s."IDTYPE_REGIE")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'CODE_TYPE_REGIE' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE length(s."CODE_TYPE_REGIE") > 20) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'IDCLIENTS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE NOT wdparse_import.vide(s."IDCLIENTS") AND wdparse_import.nombre(s."IDCLIENTS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'RAISON_SOCIALE_CLIENT' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE length(s."RAISON_SOCIALE_CLIENT") > 50) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'IDTRANSPORTEURS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE NOT wdparse_import.vide(s."IDTRANSPORTEURS") AND wdparse_import.nombre(s."IDTRANSPORTEURS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'RAISON_SOCIALE_TRANSPORTEUR' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE length(s."RAISON_SOCIALE_TRANSPORTEUR") > 50) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'IMMATRICULATION' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE length(s."IMMATRICULATION") > 20) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'PARCOURS' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE length(s."PARCOURS") > 20) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'NUM_PLOMB' AS colonne, 'texte de plus de 200 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE length(s."NUM_PLOMB") > 200) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'DELAI_HEURES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE NOT wdparse_import.vide(s."DELAI_HEURES") AND wdparse_import.nombre(s."DELAI_HEURES")::SMALLINT IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'DELAI_JOURS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE NOT wdparse_import.vide(s."DELAI_JOURS") AND wdparse_import.nombre(s."DELAI_JOURS")::SMALLINT IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'HEURE_DEPART' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE NOT wdparse_import.vide(s."HEURE_DEPART") AND wdparse_import.heure(s."HEURE_DEPART") IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'POINT_SORTIE_CEE' AS colonne, 'texte de plus de 40 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE length(s."POINT_SORTIE_CEE") > 40) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'TRANSPORT_COMMENTAIRE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE length(s."TRANSPORT_COMMENTAIRE") > 50) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'NUM_FACTURE' AS colonne, 'texte de plus de 9 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE length(s."NUM_FACTURE") > 9) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'DCANOOR' AS colonne, 'texte de plus de 10 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE length(s."DCANOOR") > 10) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'DCADATE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE NOT wdparse_import.date_vide(s."DCADATE") AND wdparse_import.date(s."DCADATE") IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'DATE_DEBUT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE NOT wdparse_import.date_vide(s."DATE_DEBUT") AND wdparse_import.horodatage(s."DATE_DEBUT") IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'IDDESTINATAIRE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE NOT wdparse_import.vide(s."IDDESTINATAIRE") AND wdparse_import.nombre(s."IDDESTINATAIRE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'RAISON_SOCIALE_DESTINATAIRE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE length(s."RAISON_SOCIALE_DESTINATAIRE") > 50) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'IDOPERATIONS_ENTETES' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDOPERATIONS_ENTETES")::BIGINT AS k1 FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES' AS table_hfsql, 'IDOPERATIONS_LIGNES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s WHERE NOT wdparse_import.vide(s."IDOPERATIONS_LIGNES") AND wdparse_import.nombre(s."IDOPERATIONS_LIGNES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES' AS table_hfsql, 'IDOPERATIONS_LIGNES' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s WHERE wdparse_import.vide(s."IDOPERATIONS_LIGNES") AND wdparse_import.nombre(s."IDOPERATIONS_LIGNES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES' AS table_hfsql, 'IDOPERATIONS_ENTETES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s WHERE NOT wdparse_import.vide(s."IDOPERATIONS_ENTETES") AND wdparse_import.nombre(s."IDOPERATIONS_ENTETES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES' AS table_hfsql, 'IDPRODUITS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s WHERE NOT wdparse_import.vide(s."IDPRODUITS") AND wdparse_import.nombre(s."IDPRODUITS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES' AS table_hfsql, 'LIBELLE_PRODUIT' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s WHERE length(s."LIBELLE_PRODUIT") > 50) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES' AS table_hfsql, 'IDPRODUITS_DOUANES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s WHERE NOT wdparse_import.vide(s."IDPRODUITS_DOUANES") AND wdparse_import.nombre(s."IDPRODUITS_DOUANES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES' AS table_hfsql, 'LIBELLE_PRODUIT_DOUANE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s WHERE length(s."LIBELLE_PRODUIT_DOUANE") > 50) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES' AS table_hfsql, 'ID_CATEGORIE_PRODUIT' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s WHERE NOT wdparse_import.vide(s."ID_CATEGORIE_PRODUIT") AND wdparse_import.nombre(s."ID_CATEGORIE_PRODUIT")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES' AS table_hfsql, 'CODE_CATEGORIE_PRODUIT' AS colonne, 'texte de plus de 20 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s WHERE length(s."CODE_CATEGORIE_PRODUIT") > 20) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES' AS table_hfsql, 'IDTYPES_DROITS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s WHERE NOT wdparse_import.vide(s."IDTYPES_DROITS") AND wdparse_import.nombre(s."IDTYPES_DROITS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES' AS table_hfsql, 'LIBELLE_TYPE_DROIT' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s WHERE length(s."LIBELLE_TYPE_DROIT") > 50) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES' AS table_hfsql, 'DROIT_CIRCULATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s WHERE NOT wdparse_import.vide(s."DROIT_CIRCULATION") AND wdparse_import.nombre(s."DROIT_CIRCULATION")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES' AS table_hfsql, 'DROIT_SECU' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s WHERE NOT wdparse_import.vide(s."DROIT_SECU") AND wdparse_import.nombre(s."DROIT_SECU")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES' AS table_hfsql, 'IDFAMILLES_PRODUITS_DOUANES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s WHERE NOT wdparse_import.vide(s."IDFAMILLES_PRODUITS_DOUANES") AND wdparse_import.nombre(s."IDFAMILLES_PRODUITS_DOUANES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES' AS table_hfsql, 'LIBELLE_FAMILLE_PRODUIT_DOUANE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s WHERE length(s."LIBELLE_FAMILLE_PRODUIT_DOUANE") > 50) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES' AS table_hfsql, 'IDUNITES_STOCKAGES_1' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s WHERE NOT wdparse_import.vide(s."IDUNITES_STOCKAGES_1") AND wdparse_import.nombre(s."IDUNITES_STOCKAGES_1")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES' AS table_hfsql, 'LIBELLE_UNITE_1' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s WHERE length(s."LIBELLE_UNITE_1") > 50) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES' AS table_hfsql, 'IDUNITES_STOCKAGES_2' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s WHERE NOT wdparse_import.vide(s."IDUNITES_STOCKAGES_2") AND wdparse_import.nombre(s."IDUNITES_STOCKAGES_2")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES' AS table_hfsql, 'LIBELLE_UNITE_2' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s WHERE length(s."LIBELLE_UNITE_2") > 50) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES' AS table_hfsql, 'IDFAMILLES_PRODUITS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s WHERE NOT wdparse_import.vide(s."IDFAMILLES_PRODUITS") AND wdparse_import.nombre(s."IDFAMILLES_PRODUITS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES' AS table_hfsql, 'LIBELLE_FAMILLE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s WHERE length(s."LIBELLE_FAMILLE") > 50) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES' AS table_hfsql, 'DEGRE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s WHERE NOT wdparse_import.vide(s."DEGRE") AND wdparse_import.nombre(s."DEGRE")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES' AS table_hfsql, 'CAPACITE_BOUTEILLE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s WHERE NOT wdparse_import.vide(s."CAPACITE_BOUTEILLE") AND wdparse_import.nombre(s."CAPACITE_BOUTEILLE")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES' AS table_hfsql, 'PRODUIT_ENTREE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s WHERE NOT wdparse_import.vide(s."PRODUIT_ENTREE") AND wdparse_import.booleen(s."PRODUIT_ENTREE") IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES' AS table_hfsql, 'QTE_ENTREE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s WHERE NOT wdparse_import.vide(s."QTE_ENTREE") AND wdparse_import.nombre(s."QTE_ENTREE")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES' AS table_hfsql, 'QTE_PIQUETTE_ENTREE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s WHERE NOT wdparse_import.vide(s."QTE_PIQUETTE_ENTREE") AND wdparse_import.nombre(s."QTE_PIQUETTE_ENTREE")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES' AS table_hfsql, 'QTE_SORTIE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s WHERE NOT wdparse_import.vide(s."QTE_SORTIE") AND wdparse_import.nombre(s."QTE_SORTIE")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES' AS table_hfsql, 'QTE_PIQUETTE_SORTIE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s WHERE NOT wdparse_import.vide(s."QTE_PIQUETTE_SORTIE") AND wdparse_import.nombre(s."QTE_PIQUETTE_SORTIE")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES' AS table_hfsql, 'QTE_CONSTATEE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s WHERE NOT wdparse_import.vide(s."QTE_CONSTATEE") AND wdparse_import.nombre(s."QTE_CONSTATEE")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES' AS table_hfsql, 'QTE_PIQUETTE_CONSTATEE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s WHERE NOT wdparse_import.vide(s."QTE_PIQUETTE_CONSTATEE") AND wdparse_import.nombre(s."QTE_PIQUETTE_CONSTATEE")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES' AS table_hfsql, 'IDCUVES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s WHERE NOT wdparse_import.vide(s."IDCUVES") AND wdparse_import.nombre(s."IDCUVES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES' AS table_hfsql, 'LIBELLE_CUVE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s WHERE length(s."LIBELLE_CUVE") > 50) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES' AS table_hfsql, 'QTE_ALCOOL_ENTREE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s WHERE NOT wdparse_import.vide(s."QTE_ALCOOL_ENTREE") AND wdparse_import.nombre(s."QTE_ALCOOL_ENTREE")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES' AS table_hfsql, 'QTE_ALCOOL_SORTIE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s WHERE NOT wdparse_import.vide(s."QTE_ALCOOL_SORTIE") AND wdparse_import.nombre(s."QTE_ALCOOL_SORTIE")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES' AS table_hfsql, 'QTE_ALCOOL_CONSTATEE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s WHERE NOT wdparse_import.vide(s."QTE_ALCOOL_CONSTATEE") AND wdparse_import.nombre(s."QTE_ALCOOL_CONSTATEE")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES' AS table_hfsql, 'VOLUME_ALCOOL' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s WHERE NOT wdparse_import.vide(s."VOLUME_ALCOOL") AND wdparse_import.nombre(s."VOLUME_ALCOOL")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES' AS table_hfsql, 'VOLUME' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s WHERE NOT wdparse_import.vide(s."VOLUME") AND wdparse_import.nombre(s."VOLUME")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES' AS table_hfsql, 'IDOPERATIONS_LIGNES' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDOPERATIONS_LIGNES")::BIGINT AS k1 FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'DRM_COMPTEURS_ALCOOL_MENSUEL' AS table_hfsql, 'IDSITES_DISTILLERIES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."DRM_COMPTEURS_ALCOOL_MENSUEL" s WHERE NOT wdparse_import.vide(s."IDSITES_DISTILLERIES") AND wdparse_import.nombre(s."IDSITES_DISTILLERIES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'DRM_COMPTEURS_ALCOOL_MENSUEL' AS table_hfsql, 'IDCOMPTEURS_ALCOOL' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."DRM_COMPTEURS_ALCOOL_MENSUEL" s WHERE NOT wdparse_import.vide(s."IDCOMPTEURS_ALCOOL") AND wdparse_import.nombre(s."IDCOMPTEURS_ALCOOL")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'DRM_COMPTEURS_ALCOOL_MENSUEL' AS table_hfsql, 'NUM_COMPTEUR' AS colonne, 'texte de plus de 10 caractères' AS controle, (SELECT count(*) FROM wdparse_import."DRM_COMPTEURS_ALCOOL_MENSUEL" s WHERE length(s."NUM_COMPTEUR") > 10) AS anomalies
UNION ALL
SELECT 'DRM_COMPTEURS_ALCOOL_MENSUEL' AS table_hfsql, 'AAAAMM' AS colonne, 'texte de plus de 6 caractères' AS controle, (SELECT count(*) FROM wdparse_import."DRM_COMPTEURS_ALCOOL_MENSUEL" s WHERE length(s."AAAAMM") > 6) AS anomalies
UNION ALL
SELECT 'DRM_COMPTEURS_ALCOOL_MENSUEL' AS table_hfsql, 'INDEX_VOLUME' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."DRM_COMPTEURS_ALCOOL_MENSUEL" s WHERE NOT wdparse_import.vide(s."INDEX_VOLUME") AND wdparse_import.nombre(s."INDEX_VOLUME")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'DRM_COMPTEURS_ALCOOL_MENSUEL' AS table_hfsql, 'INDEX_ALCOOL' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."DRM_COMPTEURS_ALCOOL_MENSUEL" s WHERE NOT wdparse_import.vide(s."INDEX_ALCOOL") AND wdparse_import.nombre(s."INDEX_ALCOOL")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'DRM_COMPTEURS_ALCOOL_MENSUEL' AS table_hfsql, 'IDSITES_DISTILLERIES, IDCOMPTEURS_ALCOOL, AAAAMM' AS colonne, 'doublon (index unique IDSITES_DISTILLERIESIDCOMPTEURS_ALCOOLAAAAMM)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT nullif(wdparse_import.nombre(s."IDSITES_DISTILLERIES"), 0)::BIGINT AS k1, nullif(wdparse_import.nombre(s."IDCOMPTEURS_ALCOOL"), 0)::BIGINT AS k2, s."AAAAMM" AS k3 FROM wdparse_import."DRM_COMPTEURS_ALCOOL_MENSUEL" s) k WHERE k1 IS NOT NULL AND k2 IS NOT NULL AND k3 IS NOT NULL GROUP BY k1, k2, k3 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'HISTO_BONIFICATION' AS table_hfsql, 'IDHISTO_BONIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."HISTO_BONIFICATION" s WHERE NOT wdparse_import.vide(s."IDHISTO_BONIFICATION") AND wdparse_import.nombre(s."IDHISTO_BONIFICATION")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'HISTO_BONIFICATION' AS table_hfsql, 'IDHISTO_BONIFICATION' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."HISTO_BONIFICATION" s WHERE wdparse_import.vide(s."IDHISTO_BONIFICATION") AND wdparse_import.nombre(s."IDHISTO_BONIFICATION")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'HISTO_BONIFICATION' AS table_hfsql, 'DegreAvant' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."HISTO_BONIFICATION" s WHERE NOT wdparse_import.vide(s."DegreAvant") AND wdparse_import.nombre(s."DegreAvant")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'HISTO_BONIFICATION' AS table_hfsql, 'DegreApres' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."HISTO_BONIFICATION" s WHERE NOT wdparse_import.vide(s."DegreApres") AND wdparse_import.nombre(s."DegreApres")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'HISTO_BONIFICATION' AS table_hfsql, 'ALCPAvant' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."HISTO_BONIFICATION" s WHERE NOT wdparse_import.vide(s."ALCPAvant") AND wdparse_import.nombre(s."ALCPAvant")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'HISTO_BONIFICATION' AS table_hfsql, 'ALCPApres' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."HISTO_BONIFICATION" s WHERE NOT wdparse_import.vide(s."ALCPApres") AND wdparse_import.nombre(s."ALCPApres")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'HISTO_BONIFICATION' AS table_hfsql, 'IDAPPORTS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."HISTO_BONIFICATION" s WHERE NOT wdparse_import.vide(s."IDAPPORTS") AND wdparse_import.nombre(s."IDAPPORTS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'HISTO_BONIFICATION' AS table_hfsql, 'DateHeureBonif' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."HISTO_BONIFICATION" s WHERE NOT wdparse_import.date_vide(s."DateHeureBonif") AND wdparse_import.horodatage(s."DateHeureBonif") IS NULL) AS anomalies
UNION ALL
SELECT 'HISTO_BONIFICATION' AS table_hfsql, 'IDHISTO_BONIFICATION_PRECEDENTE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."HISTO_BONIFICATION" s WHERE NOT wdparse_import.vide(s."IDHISTO_BONIFICATION_PRECEDENTE") AND wdparse_import.nombre(s."IDHISTO_BONIFICATION_PRECEDENTE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'HISTO_BONIFICATION' AS table_hfsql, 'IDHISTO_BONIFICATION_SUIVANTE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."HISTO_BONIFICATION" s WHERE NOT wdparse_import.vide(s."IDHISTO_BONIFICATION_SUIVANTE") AND wdparse_import.nombre(s."IDHISTO_BONIFICATION_SUIVANTE")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'HISTO_BONIFICATION' AS table_hfsql, 'IDHISTO_BONIFICATION' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDHISTO_BONIFICATION")::BIGINT AS k1 FROM wdparse_import."HISTO_BONIFICATION" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'BON_LIVRAISON' AS table_hfsql, 'IDBON_LIVRAISON' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."BON_LIVRAISON" s WHERE NOT wdparse_import.vide(s."IDBON_LIVRAISON") AND wdparse_import.nombre(s."IDBON_LIVRAISON")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'BON_LIVRAISON' AS table_hfsql, 'IDBON_LIVRAISON' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."BON_LIVRAISON" s WHERE wdparse_import.vide(s."IDBON_LIVRAISON") AND wdparse_import.nombre(s."IDBON_LIVRAISON")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'BON_LIVRAISON' AS table_hfsql, 'CAMPAGNE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."BON_LIVRAISON" s WHERE NOT wdparse_import.vide(s."CAMPAGNE") AND wdparse_import.nombre(s."CAMPAGNE")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'BON_LIVRAISON' AS table_hfsql, 'IDAPPORTEURS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."BON_LIVRAISON" s WHERE NOT wdparse_import.vide(s."IDAPPORTEURS") AND wdparse_import.nombre(s."IDAPPORTEURS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'BON_LIVRAISON' AS table_hfsql, 'IDTRANSPORTEURS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."BON_LIVRAISON" s WHERE NOT wdparse_import.vide(s."IDTRANSPORTEURS") AND wdparse_import.nombre(s."IDTRANSPORTEURS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'BON_LIVRAISON' AS table_hfsql, 'IDPRODUITS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."BON_LIVRAISON" s WHERE NOT wdparse_import.vide(s."IDPRODUITS") AND wdparse_import.nombre(s."IDPRODUITS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'BON_LIVRAISON' AS table_hfsql, 'IDSITES_DISTILLERIES' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."BON_LIVRAISON" s WHERE NOT wdparse_import.vide(s."IDSITES_DISTILLERIES") AND wdparse_import.nombre(s."IDSITES_DISTILLERIES")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'BON_LIVRAISON' AS table_hfsql, 'QUANTITE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."BON_LIVRAISON" s WHERE NOT wdparse_import.vide(s."QUANTITE") AND wdparse_import.nombre(s."QUANTITE")::NUMERIC(24, 6) IS NULL) AS anomalies
UNION ALL
SELECT 'BON_LIVRAISON' AS table_hfsql, 'CODEPOSTAL' AS colonne, 'texte de plus de 10 caractères' AS controle, (SELECT count(*) FROM wdparse_import."BON_LIVRAISON" s WHERE length(s."CODEPOSTAL") > 10) AS anomalies
UNION ALL
SELECT 'BON_LIVRAISON' AS table_hfsql, 'VILLE' AS colonne, 'texte de plus de 50 caractères' AS controle, (SELECT count(*) FROM wdparse_import."BON_LIVRAISON" s WHERE length(s."VILLE") > 50) AS anomalies
UNION ALL
SELECT 'BON_LIVRAISON' AS table_hfsql, 'NUM_ENVELOPPE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."BON_LIVRAISON" s WHERE NOT wdparse_import.vide(s."NUM_ENVELOPPE") AND wdparse_import.nombre(s."NUM_ENVELOPPE")::INTEGER IS NULL) AS anomalies
UNION ALL
SELECT 'BON_LIVRAISON' AS table_hfsql, 'DATEHEURE_MODIFICATION' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."BON_LIVRAISON" s WHERE NOT wdparse_import.date_vide(s."DATEHEURE_MODIFICATION") AND wdparse_import.horodatage(s."DATEHEURE_MODIFICATION") IS NULL) AS anomalies
UNION ALL
SELECT 'BON_LIVRAISON' AS table_hfsql, 'DATE_ENVELOPPE' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."BON_LIVRAISON" s WHERE NOT wdparse_import.date_vide(s."DATE_ENVELOPPE") AND wdparse_import.date(s."DATE_ENVELOPPE") IS NULL) AS anomalies
UNION ALL
SELECT 'BON_LIVRAISON' AS table_hfsql, 'IDBON_LIVRAISON' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDBON_LIVRAISON")::BIGINT AS k1 FROM wdparse_import."BON_LIVRAISON" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'GPU_HistoMdp' AS table_hfsql, 'IDGPU_HistoMdp' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."GPU_HistoMdp" s WHERE NOT wdparse_import.vide(s."IDGPU_HistoMdp") AND wdparse_import.nombre(s."IDGPU_HistoMdp")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'GPU_HistoMdp' AS table_hfsql, 'IDGPU_HistoMdp' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."GPU_HistoMdp" s WHERE wdparse_import.vide(s."IDGPU_HistoMdp") AND wdparse_import.nombre(s."IDGPU_HistoMdp")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'GPU_HistoMdp' AS table_hfsql, 'Login' AS colonne, 'texte de plus de 255 caractères' AS controle, (SELECT count(*) FROM wdparse_import."GPU_HistoMdp" s WHERE length(s."Login") > 255) AS anomalies
UNION ALL
SELECT 'GPU_HistoMdp' AS table_hfsql, 'Date_Maj' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."GPU_HistoMdp" s WHERE NOT wdparse_import.date_vide(s."Date_Maj") AND wdparse_import.date(s."Date_Maj") IS NULL) AS anomalies
UNION ALL
SELECT 'GPU_HistoMdp' AS table_hfsql, 'MotPasse1' AS colonne, 'texte de plus de 255 caractères' AS controle, (SELECT count(*) FROM wdparse_import."GPU_HistoMdp" s WHERE length(s."MotPasse1") > 255) AS anomalies
UNION ALL
SELECT 'GPU_HistoMdp' AS table_hfsql, 'MotPasse2' AS colonne, 'texte de plus de 255 caractères' AS controle, (SELECT count(*) FROM wdparse_import."GPU_HistoMdp" s WHERE length(s."MotPasse2") > 255) AS anomalies
UNION ALL
SELECT 'GPU_HistoMdp' AS table_hfsql, 'MotPasse3' AS colonne, 'texte de plus de 255 caractères' AS controle, (SELECT count(*) FROM wdparse_import."GPU_HistoMdp" s WHERE length(s."MotPasse3") > 255) AS anomalies
UNION ALL
SELECT 'GPU_HistoMdp' AS table_hfsql, 'IDGPU_HistoMdp' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDGPU_HistoMdp")::BIGINT AS k1 FROM wdparse_import."GPU_HistoMdp" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'GPU_HistoMdp' AS table_hfsql, 'Login' AS colonne, 'doublon (contrainte unique)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT coalesce(s."Login", '') AS k1 FROM wdparse_import."GPU_HistoMdp" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'PAYS' AS table_hfsql, 'IDPAYS' AS colonne, 'valeur illisible' AS controle, (SELECT count(*) FROM wdparse_import."PAYS" s WHERE NOT wdparse_import.vide(s."IDPAYS") AND wdparse_import.nombre(s."IDPAYS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'PAYS' AS table_hfsql, 'IDPAYS' AS colonne, 'obligatoire vide' AS controle, (SELECT count(*) FROM wdparse_import."PAYS" s WHERE wdparse_import.vide(s."IDPAYS") AND wdparse_import.nombre(s."IDPAYS")::BIGINT IS NULL) AS anomalies
UNION ALL
SELECT 'PAYS' AS table_hfsql, 'Code' AS colonne, 'texte de plus de 3 caractères' AS controle, (SELECT count(*) FROM wdparse_import."PAYS" s WHERE length(s."Code") > 3) AS anomalies
UNION ALL
SELECT 'PAYS' AS table_hfsql, 'Libelle' AS colonne, 'texte de plus de 32 caractères' AS controle, (SELECT count(*) FROM wdparse_import."PAYS" s WHERE length(s."Libelle") > 32) AS anomalies
UNION ALL
SELECT 'PAYS' AS table_hfsql, 'CodeISO' AS colonne, 'texte de plus de 2 caractères' AS controle, (SELECT count(*) FROM wdparse_import."PAYS" s WHERE length(s."CodeISO") > 2) AS anomalies
UNION ALL
SELECT 'PAYS' AS table_hfsql, 'IDPAYS' AS colonne, 'clé en double' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT wdparse_import.nombre(s."IDPAYS")::BIGINT AS k1 FROM wdparse_import."PAYS" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'PAYS' AS table_hfsql, 'Libelle' AS colonne, 'doublon (contrainte unique)' AS controle, (SELECT coalesce(sum(n - 1), 0)::bigint FROM (SELECT count(*) AS n FROM (SELECT coalesce(s."Libelle", '') AS k1 FROM wdparse_import."PAYS" s) k WHERE k1 IS NOT NULL GROUP BY k1 HAVING count(*) > 1) d) AS anomalies
UNION ALL
SELECT 'SYS_PARAMS_VALEURS' AS table_hfsql, 'IDSYS_PARAMS_DEFINITIONS' AS colonne, 'lien orphelin vers SYS_PARAMS_DEFINITIONS.IDSYS_PARAMS_DEFINITIONS' AS controle, (SELECT count(*) FROM wdparse_import."SYS_PARAMS_VALEURS" s WHERE wdparse_import.nombre(s."IDSYS_PARAMS_DEFINITIONS") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."SYS_PARAMS_DEFINITIONS" c WHERE wdparse_import.nombre(c."IDSYS_PARAMS_DEFINITIONS") = wdparse_import.nombre(s."IDSYS_PARAMS_DEFINITIONS"))) AS anomalies
UNION ALL
SELECT 'SYS_PARAMS_VALEURS' AS table_hfsql, 'IDSociete' AS colonne, 'lien orphelin vers SOCIETE.IdSocieteSoc' AS controle, (SELECT count(*) FROM wdparse_import."SYS_PARAMS_VALEURS" s WHERE wdparse_import.nombre(s."IDSociete") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."SOCIETE" c WHERE wdparse_import.nombre(c."IdSocieteSoc") = wdparse_import.nombre(s."IDSociete"))) AS anomalies
UNION ALL
SELECT 'SYS_CHAMPS_COMPLEMENTS_VALEURS' AS table_hfsql, 'IDSYS_CHAMPS_COMPLEMENTS_DEFINITION' AS colonne, 'lien orphelin vers SYS_CHAMPS_COMPLEMENTS_DEFINITION.IDSYS_CHAMPS_COMPLEMENTS_DEFINITION' AS controle, (SELECT count(*) FROM wdparse_import."SYS_CHAMPS_COMPLEMENTS_VALEURS" s WHERE wdparse_import.nombre(s."IDSYS_CHAMPS_COMPLEMENTS_DEFINITION") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."SYS_CHAMPS_COMPLEMENTS_DEFINITION" c WHERE wdparse_import.nombre(c."IDSYS_CHAMPS_COMPLEMENTS_DEFINITION") = wdparse_import.nombre(s."IDSYS_CHAMPS_COMPLEMENTS_DEFINITION"))) AS anomalies
UNION ALL
SELECT 'SYS_Parametres_Affichages_Defaut' AS table_hfsql, 'IDParametres_Affichages' AS colonne, 'lien orphelin vers SYS_Parametres_Affichages.IDParametres_Affichages' AS controle, (SELECT count(*) FROM wdparse_import."SYS_Parametres_Affichages_Defaut" s WHERE wdparse_import.nombre(s."IDParametres_Affichages") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."SYS_Parametres_Affichages" c WHERE wdparse_import.nombre(c."IDParametres_Affichages") = wdparse_import.nombre(s."IDParametres_Affichages"))) AS anomalies
UNION ALL
SELECT 'SITES_DISTILLERIES' AS table_hfsql, 'IDDISTILLERIE_APPORTEUSE' AS colonne, 'lien orphelin vers DISTILLERIE_APPORTEUSE.IDDISTILLERIE_APPORTEUSE' AS controle, (SELECT count(*) FROM wdparse_import."SITES_DISTILLERIES" s WHERE wdparse_import.nombre(s."IDDISTILLERIE_APPORTEUSE") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."DISTILLERIE_APPORTEUSE" c WHERE wdparse_import.nombre(c."IDDISTILLERIE_APPORTEUSE") = wdparse_import.nombre(s."IDDISTILLERIE_APPORTEUSE"))) AS anomalies
UNION ALL
SELECT 'SITES_DISTILLERIES' AS table_hfsql, 'IDVITI_RECETTES_DOUANES' AS colonne, 'lien orphelin vers VITI_RECETTES_DOUANES.IDVITI_RECETTES_DOUANES' AS controle, (SELECT count(*) FROM wdparse_import."SITES_DISTILLERIES" s WHERE wdparse_import.nombre(s."IDVITI_RECETTES_DOUANES") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."VITI_RECETTES_DOUANES" c WHERE wdparse_import.nombre(c."IDVITI_RECETTES_DOUANES") = wdparse_import.nombre(s."IDVITI_RECETTES_DOUANES"))) AS anomalies
UNION ALL
SELECT 'SITES_DISTILLERIES' AS table_hfsql, 'IDBANQUES' AS colonne, 'lien orphelin vers BANQUES.IDBANQUES' AS controle, (SELECT count(*) FROM wdparse_import."SITES_DISTILLERIES" s WHERE wdparse_import.nombre(s."IDBANQUES") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."BANQUES" c WHERE wdparse_import.nombre(c."IDBANQUES") = wdparse_import.nombre(s."IDBANQUES"))) AS anomalies
UNION ALL
SELECT 'SOUS_ENTREPOSITAIRES' AS table_hfsql, 'IDSITES_DISTILLERIES' AS colonne, 'lien orphelin vers SITES_DISTILLERIES.IDSITES_DISTILLERIES' AS controle, (SELECT count(*) FROM wdparse_import."SOUS_ENTREPOSITAIRES" s WHERE wdparse_import.nombre(s."IDSITES_DISTILLERIES") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."SITES_DISTILLERIES" c WHERE wdparse_import.nombre(c."IDSITES_DISTILLERIES") = wdparse_import.nombre(s."IDSITES_DISTILLERIES"))) AS anomalies
UNION ALL
SELECT 'PRODUITS_DOUANES' AS table_hfsql, 'IDTYPES_DROITS' AS colonne, 'lien orphelin vers TYPES_DROITS.IDTYPES_DROITS' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS_DOUANES" s WHERE wdparse_import.nombre(s."IDTYPES_DROITS") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."TYPES_DROITS" c WHERE wdparse_import.nombre(c."IDTYPES_DROITS") = wdparse_import.nombre(s."IDTYPES_DROITS"))) AS anomalies
UNION ALL
SELECT 'PRODUITS_DOUANES' AS table_hfsql, 'IDFAMILLES_PRODUITS_DOUANES' AS colonne, 'lien orphelin vers FAMILLES_PRODUITS_DOUANES.IDFAMILLES_PRODUITS_DOUANES' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS_DOUANES" s WHERE wdparse_import.nombre(s."IDFAMILLES_PRODUITS_DOUANES") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."FAMILLES_PRODUITS_DOUANES" c WHERE wdparse_import.nombre(c."IDFAMILLES_PRODUITS_DOUANES") = wdparse_import.nombre(s."IDFAMILLES_PRODUITS_DOUANES"))) AS anomalies
UNION ALL
SELECT 'PRODUITS' AS table_hfsql, 'IDPRODUITS_DOUANES' AS colonne, 'lien orphelin vers PRODUITS_DOUANES.IDPRODUITS_DOUANES' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS" s WHERE wdparse_import.nombre(s."IDPRODUITS_DOUANES") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."PRODUITS_DOUANES" c WHERE wdparse_import.nombre(c."IDPRODUITS_DOUANES") = wdparse_import.nombre(s."IDPRODUITS_DOUANES"))) AS anomalies
UNION ALL
SELECT 'PRODUITS' AS table_hfsql, 'IDUNITES_STOCKAGES_1' AS colonne, 'lien orphelin vers UNITES_STOCKAGES.IDUNITES_STOCKAGES' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS" s WHERE wdparse_import.nombre(s."IDUNITES_STOCKAGES_1") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."UNITES_STOCKAGES" c WHERE wdparse_import.nombre(c."IDUNITES_STOCKAGES") = wdparse_import.nombre(s."IDUNITES_STOCKAGES_1"))) AS anomalies
UNION ALL
SELECT 'PRODUITS' AS table_hfsql, 'IDUNITES_STOCKAGES_2' AS colonne, 'lien orphelin vers UNITES_STOCKAGES.IDUNITES_STOCKAGES' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS" s WHERE wdparse_import.nombre(s."IDUNITES_STOCKAGES_2") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."UNITES_STOCKAGES" c WHERE wdparse_import.nombre(c."IDUNITES_STOCKAGES") = wdparse_import.nombre(s."IDUNITES_STOCKAGES_2"))) AS anomalies
UNION ALL
SELECT 'PRODUITS' AS table_hfsql, 'IDFAMILLES_PRODUITS' AS colonne, 'lien orphelin vers FAMILLES_PRODUITS.IDFAMILLES_PRODUITS' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS" s WHERE wdparse_import.nombre(s."IDFAMILLES_PRODUITS") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."FAMILLES_PRODUITS" c WHERE wdparse_import.nombre(c."IDFAMILLES_PRODUITS") = wdparse_import.nombre(s."IDFAMILLES_PRODUITS"))) AS anomalies
UNION ALL
SELECT 'PRODUITS' AS table_hfsql, 'IDPRODUITS_PAIEMENT' AS colonne, 'lien orphelin vers PRODUITS_PAIEMENT.IDPRODUITS_PAIEMENT' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS" s WHERE wdparse_import.nombre(s."IDPRODUITS_PAIEMENT") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."PRODUITS_PAIEMENT" c WHERE wdparse_import.nombre(c."IDPRODUITS_PAIEMENT") = wdparse_import.nombre(s."IDPRODUITS_PAIEMENT"))) AS anomalies
UNION ALL
SELECT 'PRODUITS' AS table_hfsql, 'IDNOMENCLATURE_CEE' AS colonne, 'lien orphelin vers NOMENCLATURE_CEE.IDNOMENCLATURE_CEE' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS" s WHERE wdparse_import.nombre(s."IDNOMENCLATURE_CEE") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."NOMENCLATURE_CEE" c WHERE wdparse_import.nombre(c."IDNOMENCLATURE_CEE") = wdparse_import.nombre(s."IDNOMENCLATURE_CEE"))) AS anomalies
UNION ALL
SELECT 'PRODUITS' AS table_hfsql, 'IDZONE_VITICOLE' AS colonne, 'lien orphelin vers ZONE_VITICOLE.IDZONE_VITICOLE' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS" s WHERE wdparse_import.nombre(s."IDZONE_VITICOLE") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."ZONE_VITICOLE" c WHERE wdparse_import.nombre(c."IDZONE_VITICOLE") = wdparse_import.nombre(s."IDZONE_VITICOLE"))) AS anomalies
UNION ALL
SELECT 'PRODUITS' AS table_hfsql, 'IDPRODUITS_STOCK' AS colonne, 'lien orphelin vers PRODUITS.IDPRODUITS' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS" s WHERE wdparse_import.nombre(s."IDPRODUITS_STOCK") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."PRODUITS" c WHERE wdparse_import.nombre(c."IDPRODUITS") = wdparse_import.nombre(s."IDPRODUITS_STOCK"))) AS anomalies
UNION ALL
SELECT 'COMPTEURS_ALCOOL' AS table_hfsql, 'IDSITES_DISTILLERIES' AS colonne, 'lien orphelin vers SITES_DISTILLERIES.IDSITES_DISTILLERIES' AS controle, (SELECT count(*) FROM wdparse_import."COMPTEURS_ALCOOL" s WHERE wdparse_import.nombre(s."IDSITES_DISTILLERIES") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."SITES_DISTILLERIES" c WHERE wdparse_import.nombre(c."IDSITES_DISTILLERIES") = wdparse_import.nombre(s."IDSITES_DISTILLERIES"))) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'IDSITES_DISTILLERIES' AS colonne, 'lien orphelin vers SITES_DISTILLERIES.IDSITES_DISTILLERIES' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE wdparse_import.nombre(s."IDSITES_DISTILLERIES") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."SITES_DISTILLERIES" c WHERE wdparse_import.nombre(c."IDSITES_DISTILLERIES") = wdparse_import.nombre(s."IDSITES_DISTILLERIES"))) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'IDSOUS_ENTREPOSITAIRES' AS colonne, 'lien orphelin vers SOUS_ENTREPOSITAIRES.IDSOUS_ENTREPOSITAIRES' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE wdparse_import.nombre(s."IDSOUS_ENTREPOSITAIRES") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."SOUS_ENTREPOSITAIRES" c WHERE wdparse_import.nombre(c."IDSOUS_ENTREPOSITAIRES") = wdparse_import.nombre(s."IDSOUS_ENTREPOSITAIRES"))) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'IDCOMPTEURS_ALCOOL' AS colonne, 'lien orphelin vers COMPTEURS_ALCOOL.IDCOMPTEURS_ALCOOL' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE wdparse_import.nombre(s."IDCOMPTEURS_ALCOOL") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."COMPTEURS_ALCOOL" c WHERE wdparse_import.nombre(c."IDCOMPTEURS_ALCOOL") = wdparse_import.nombre(s."IDCOMPTEURS_ALCOOL"))) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'IDFOURNISSEURS' AS colonne, 'lien orphelin vers FOURNISSEURS.IDFOURNISSEURS' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE wdparse_import.nombre(s."IDFOURNISSEURS") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."FOURNISSEURS" c WHERE wdparse_import.nombre(c."IDFOURNISSEURS") = wdparse_import.nombre(s."IDFOURNISSEURS"))) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'IDSITES_DISTILLERIES_EXTERNE' AS colonne, 'lien orphelin vers SITES_DISTILLERIES.IDSITES_DISTILLERIES' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE wdparse_import.nombre(s."IDSITES_DISTILLERIES_EXTERNE") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."SITES_DISTILLERIES" c WHERE wdparse_import.nombre(c."IDSITES_DISTILLERIES") = wdparse_import.nombre(s."IDSITES_DISTILLERIES_EXTERNE"))) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'IDSOUS_ENTREPOSITAIRES_EXTERNE' AS colonne, 'lien orphelin vers SOUS_ENTREPOSITAIRES.IDSOUS_ENTREPOSITAIRES' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE wdparse_import.nombre(s."IDSOUS_ENTREPOSITAIRES_EXTERNE") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."SOUS_ENTREPOSITAIRES" c WHERE wdparse_import.nombre(c."IDSOUS_ENTREPOSITAIRES") = wdparse_import.nombre(s."IDSOUS_ENTREPOSITAIRES_EXTERNE"))) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'IDCLIENTS' AS colonne, 'lien orphelin vers CLIENTS.IDCLIENTS' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE wdparse_import.nombre(s."IDCLIENTS") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."CLIENTS" c WHERE wdparse_import.nombre(c."IDCLIENTS") = wdparse_import.nombre(s."IDCLIENTS"))) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'IDTRANSPORTEURS' AS colonne, 'lien orphelin vers TRANSPORTEURS.IDTRANSPORTEURS' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES" s WHERE wdparse_import.nombre(s."IDTRANSPORTEURS") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."TRANSPORTEURS" c WHERE wdparse_import.nombre(c."IDTRANSPORTEURS") = wdparse_import.nombre(s."IDTRANSPORTEURS"))) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'IDSITES_DISTILLERIES' AS colonne, 'lien orphelin vers SITES_DISTILLERIES.IDSITES_DISTILLERIES' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE wdparse_import.nombre(s."IDSITES_DISTILLERIES") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."SITES_DISTILLERIES" c WHERE wdparse_import.nombre(c."IDSITES_DISTILLERIES") = wdparse_import.nombre(s."IDSITES_DISTILLERIES"))) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'IDDISTILLERIE_APPORTEUSE' AS colonne, 'lien orphelin vers DISTILLERIE_APPORTEUSE.IDDISTILLERIE_APPORTEUSE' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE wdparse_import.nombre(s."IDDISTILLERIE_APPORTEUSE") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."DISTILLERIE_APPORTEUSE" c WHERE wdparse_import.nombre(c."IDDISTILLERIE_APPORTEUSE") = wdparse_import.nombre(s."IDDISTILLERIE_APPORTEUSE"))) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'IDAPPORTEURS_GROUPEMENT' AS colonne, 'lien orphelin vers APPORTEURS.IDAPPORTEURS' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE wdparse_import.nombre(s."IDAPPORTEURS_GROUPEMENT") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."APPORTEURS" c WHERE wdparse_import.nombre(c."IDAPPORTEURS") = wdparse_import.nombre(s."IDAPPORTEURS_GROUPEMENT"))) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'IDTYPE_APPORTEUR' AS colonne, 'lien orphelin vers TYPE_APPORTEUR.IDTYPE_APPORTEUR' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE wdparse_import.nombre(s."IDTYPE_APPORTEUR") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."TYPE_APPORTEUR" c WHERE wdparse_import.nombre(c."IDTYPE_APPORTEUR") = wdparse_import.nombre(s."IDTYPE_APPORTEUR"))) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'IDVITI_COMMUNES' AS colonne, 'lien orphelin vers VITI_COMMUNES.IDVITI_COMMUNES' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE wdparse_import.nombre(s."IDVITI_COMMUNES") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."VITI_COMMUNES" c WHERE wdparse_import.nombre(c."IDVITI_COMMUNES") = wdparse_import.nombre(s."IDVITI_COMMUNES"))) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'IDSECTEUR' AS colonne, 'lien orphelin vers SECTEUR.IDSECTEUR' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE wdparse_import.nombre(s."IDSECTEUR") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."SECTEUR" c WHERE wdparse_import.nombre(c."IDSECTEUR") = wdparse_import.nombre(s."IDSECTEUR"))) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'IDRACINE_COMPTABLE' AS colonne, 'lien orphelin vers RACINE_COMPTABLE.IDRACINE_COMPTABLE' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE wdparse_import.nombre(s."IDRACINE_COMPTABLE") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."RACINE_COMPTABLE" c WHERE wdparse_import.nombre(c."IDRACINE_COMPTABLE") = wdparse_import.nombre(s."IDRACINE_COMPTABLE"))) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'IDTRANSPORTEURS' AS colonne, 'lien orphelin vers TRANSPORTEURS.IDTRANSPORTEURS' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE wdparse_import.nombre(s."IDTRANSPORTEURS") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."TRANSPORTEURS" c WHERE wdparse_import.nombre(c."IDTRANSPORTEURS") = wdparse_import.nombre(s."IDTRANSPORTEURS"))) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'IDMODE_REGLEMENT' AS colonne, 'lien orphelin vers MODE_REGLEMENT.IDMODE_REGLEMENT' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE wdparse_import.nombre(s."IDMODE_REGLEMENT") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."MODE_REGLEMENT" c WHERE wdparse_import.nombre(c."IDMODE_REGLEMENT") = wdparse_import.nombre(s."IDMODE_REGLEMENT"))) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'IDZONE_VITICOLE' AS colonne, 'lien orphelin vers ZONE_VITICOLE.IDZONE_VITICOLE' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE wdparse_import.nombre(s."IDZONE_VITICOLE") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."ZONE_VITICOLE" c WHERE wdparse_import.nombre(c."IDZONE_VITICOLE") = wdparse_import.nombre(s."IDZONE_VITICOLE"))) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'IDDEPOTS' AS colonne, 'lien orphelin vers DEPOTS.IDDEPOTS' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE wdparse_import.nombre(s."IDDEPOTS") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."DEPOTS" c WHERE wdparse_import.nombre(c."IDDEPOTS") = wdparse_import.nombre(s."IDDEPOTS"))) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'IDCOURTIERS' AS colonne, 'lien orphelin vers COURTIERS.IDCOURTIERS' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE wdparse_import.nombre(s."IDCOURTIERS") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."COURTIERS" c WHERE wdparse_import.nombre(c."IDCOURTIERS") = wdparse_import.nombre(s."IDCOURTIERS"))) AS anomalies
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'IDPAYS' AS colonne, 'lien orphelin vers PAYS.IDPAYS' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS" s WHERE wdparse_import.nombre(s."IDPAYS") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."PAYS" c WHERE wdparse_import.nombre(c."IDPAYS") = wdparse_import.nombre(s."IDPAYS"))) AS anomalies
UNION ALL
SELECT 'STOCKS_PRODUITS' AS table_hfsql, 'IDPRODUITS' AS colonne, 'lien orphelin vers PRODUITS.IDPRODUITS' AS controle, (SELECT count(*) FROM wdparse_import."STOCKS_PRODUITS" s WHERE wdparse_import.nombre(s."IDPRODUITS") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."PRODUITS" c WHERE wdparse_import.nombre(c."IDPRODUITS") = wdparse_import.nombre(s."IDPRODUITS"))) AS anomalies
UNION ALL
SELECT 'STOCKS_PRODUITS' AS table_hfsql, 'IDSITES_DISTILLERIES' AS colonne, 'lien orphelin vers SITES_DISTILLERIES.IDSITES_DISTILLERIES' AS controle, (SELECT count(*) FROM wdparse_import."STOCKS_PRODUITS" s WHERE wdparse_import.nombre(s."IDSITES_DISTILLERIES") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."SITES_DISTILLERIES" c WHERE wdparse_import.nombre(c."IDSITES_DISTILLERIES") = wdparse_import.nombre(s."IDSITES_DISTILLERIES"))) AS anomalies
UNION ALL
SELECT 'STOCKS_PRODUITS' AS table_hfsql, 'IDSOUS_ENTREPOSITAIRES' AS colonne, 'lien orphelin vers SOUS_ENTREPOSITAIRES.IDSOUS_ENTREPOSITAIRES' AS controle, (SELECT count(*) FROM wdparse_import."STOCKS_PRODUITS" s WHERE wdparse_import.nombre(s."IDSOUS_ENTREPOSITAIRES") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."SOUS_ENTREPOSITAIRES" c WHERE wdparse_import.nombre(c."IDSOUS_ENTREPOSITAIRES") = wdparse_import.nombre(s."IDSOUS_ENTREPOSITAIRES"))) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'IDAPPORT_TYPE' AS colonne, 'lien orphelin vers APPORT_TYPE.IDAPPORT_TYPE' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE wdparse_import.nombre(s."IDAPPORT_TYPE") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."APPORT_TYPE" c WHERE wdparse_import.nombre(c."IDAPPORT_TYPE") = wdparse_import.nombre(s."IDAPPORT_TYPE"))) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'IDAPPORTEURS' AS colonne, 'lien orphelin vers APPORTEURS.IDAPPORTEURS' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE wdparse_import.nombre(s."IDAPPORTEURS") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."APPORTEURS" c WHERE wdparse_import.nombre(c."IDAPPORTEURS") = wdparse_import.nombre(s."IDAPPORTEURS"))) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'IDCONTRAT' AS colonne, 'lien orphelin vers CONTRAT.IDCONTRAT' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE wdparse_import.nombre(s."IDCONTRAT") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."CONTRAT" c WHERE wdparse_import.nombre(c."IDCONTRAT") = wdparse_import.nombre(s."IDCONTRAT"))) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'IDPRODUITS' AS colonne, 'lien orphelin vers PRODUITS.IDPRODUITS' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE wdparse_import.nombre(s."IDPRODUITS") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."PRODUITS" c WHERE wdparse_import.nombre(c."IDPRODUITS") = wdparse_import.nombre(s."IDPRODUITS"))) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'IDSITES_DISTILLERIES' AS colonne, 'lien orphelin vers SITES_DISTILLERIES.IDSITES_DISTILLERIES' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE wdparse_import.nombre(s."IDSITES_DISTILLERIES") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."SITES_DISTILLERIES" c WHERE wdparse_import.nombre(c."IDSITES_DISTILLERIES") = wdparse_import.nombre(s."IDSITES_DISTILLERIES"))) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'IDSOUS_ENTREPOSITAIRES' AS colonne, 'lien orphelin vers SOUS_ENTREPOSITAIRES.IDSOUS_ENTREPOSITAIRES' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE wdparse_import.nombre(s."IDSOUS_ENTREPOSITAIRES") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."SOUS_ENTREPOSITAIRES" c WHERE wdparse_import.nombre(c."IDSOUS_ENTREPOSITAIRES") = wdparse_import.nombre(s."IDSOUS_ENTREPOSITAIRES"))) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'IDOPERATIONS_LIGNES' AS colonne, 'lien orphelin vers OPERATIONS_LIGNES.IDOPERATIONS_LIGNES' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE wdparse_import.nombre(s."IDOPERATIONS_LIGNES") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."OPERATIONS_LIGNES" c WHERE wdparse_import.nombre(c."IDOPERATIONS_LIGNES") = wdparse_import.nombre(s."IDOPERATIONS_LIGNES"))) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'IDTRANSPORTEURS' AS colonne, 'lien orphelin vers TRANSPORTEURS.IDTRANSPORTEURS' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE wdparse_import.nombre(s."IDTRANSPORTEURS") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."TRANSPORTEURS" c WHERE wdparse_import.nombre(c."IDTRANSPORTEURS") = wdparse_import.nombre(s."IDTRANSPORTEURS"))) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'IDZONE_VITICOLE' AS colonne, 'lien orphelin vers ZONE_VITICOLE.IDZONE_VITICOLE' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE wdparse_import.nombre(s."IDZONE_VITICOLE") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."ZONE_VITICOLE" c WHERE wdparse_import.nombre(c."IDZONE_VITICOLE") = wdparse_import.nombre(s."IDZONE_VITICOLE"))) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'IDTYPEVIN' AS colonne, 'lien orphelin vers TYPEVIN.IDTYPEVIN' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE wdparse_import.nombre(s."IDTYPEVIN") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."TYPEVIN" c WHERE wdparse_import.nombre(c."IDTYPEVIN") = wdparse_import.nombre(s."IDTYPEVIN"))) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'IDPRODUITS_PAIEMENT' AS colonne, 'lien orphelin vers PRODUITS_PAIEMENT.IDPRODUITS_PAIEMENT' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE wdparse_import.nombre(s."IDPRODUITS_PAIEMENT") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."PRODUITS_PAIEMENT" c WHERE wdparse_import.nombre(c."IDPRODUITS_PAIEMENT") = wdparse_import.nombre(s."IDPRODUITS_PAIEMENT"))) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'IDPREFACTURES_ENTETES' AS colonne, 'lien orphelin vers PREFACTURES_ENTETES.IDPREFACTURES_ENTETES' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE wdparse_import.nombre(s."IDPREFACTURES_ENTETES") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."PREFACTURES_ENTETES" c WHERE wdparse_import.nombre(c."IDPREFACTURES_ENTETES") = wdparse_import.nombre(s."IDPREFACTURES_ENTETES"))) AS anomalies
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'IDPREFACTURES_ENTETES_GROUPEMENT' AS colonne, 'lien orphelin vers PREFACTURES_ENTETES.IDPREFACTURES_ENTETES' AS controle, (SELECT count(*) FROM wdparse_import."APPORTS" s WHERE wdparse_import.nombre(s."IDPREFACTURES_ENTETES_GROUPEMENT") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."PREFACTURES_ENTETES" c WHERE wdparse_import.nombre(c."IDPREFACTURES_ENTETES") = wdparse_import.nombre(s."IDPREFACTURES_ENTETES_GROUPEMENT"))) AS anomalies
UNION ALL
SELECT 'PARTS_HISTORIQUE_MVT' AS table_hfsql, 'IDPARTS_CODEMVT' AS colonne, 'lien orphelin vers PARTS_CODEMVT.IDPARTS_CODEMVT' AS controle, (SELECT count(*) FROM wdparse_import."PARTS_HISTORIQUE_MVT" s WHERE wdparse_import.nombre(s."IDPARTS_CODEMVT") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."PARTS_CODEMVT" c WHERE wdparse_import.nombre(c."IDPARTS_CODEMVT") = wdparse_import.nombre(s."IDPARTS_CODEMVT"))) AS anomalies
UNION ALL
SELECT 'PARTS_HISTORIQUE_MVT' AS table_hfsql, 'IDPARTS_TYPE' AS colonne, 'lien orphelin vers PARTS_TYPES.IDPARTS_TYPE' AS controle, (SELECT count(*) FROM wdparse_import."PARTS_HISTORIQUE_MVT" s WHERE wdparse_import.nombre(s."IDPARTS_TYPE") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."PARTS_TYPES" c WHERE wdparse_import.nombre(c."IDPARTS_TYPE") = wdparse_import.nombre(s."IDPARTS_TYPE"))) AS anomalies
UNION ALL
SELECT 'PARTS_HISTORIQUE_MVT' AS table_hfsql, 'IDAPPORTEURS' AS colonne, 'lien orphelin vers APPORTEURS.IDAPPORTEURS' AS controle, (SELECT count(*) FROM wdparse_import."PARTS_HISTORIQUE_MVT" s WHERE wdparse_import.nombre(s."IDAPPORTEURS") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."APPORTEURS" c WHERE wdparse_import.nombre(c."IDAPPORTEURS") = wdparse_import.nombre(s."IDAPPORTEURS"))) AS anomalies
UNION ALL
SELECT 'PARTS_HISTORIQUE_MVT' AS table_hfsql, 'IDAPPORTEURS_CONTREPARTIE' AS colonne, 'lien orphelin vers APPORTEURS.IDAPPORTEURS' AS controle, (SELECT count(*) FROM wdparse_import."PARTS_HISTORIQUE_MVT" s WHERE wdparse_import.nombre(s."IDAPPORTEURS_CONTREPARTIE") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."APPORTEURS" c WHERE wdparse_import.nombre(c."IDAPPORTEURS") = wdparse_import.nombre(s."IDAPPORTEURS_CONTREPARTIE"))) AS anomalies
UNION ALL
SELECT 'VITI_COMMUNES' AS table_hfsql, 'IDVITI_RECETTES_DOUANES' AS colonne, 'lien orphelin vers VITI_RECETTES_DOUANES.IDVITI_RECETTES_DOUANES' AS controle, (SELECT count(*) FROM wdparse_import."VITI_COMMUNES" s WHERE wdparse_import.nombre(s."IDVITI_RECETTES_DOUANES") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."VITI_RECETTES_DOUANES" c WHERE wdparse_import.nombre(c."IDVITI_RECETTES_DOUANES") = wdparse_import.nombre(s."IDVITI_RECETTES_DOUANES"))) AS anomalies
UNION ALL
SELECT 'VITI_COMMUNES' AS table_hfsql, 'IDVITI_SERVICES' AS colonne, 'lien orphelin vers VITI_SERVICES.IDVITI_SERVICES' AS controle, (SELECT count(*) FROM wdparse_import."VITI_COMMUNES" s WHERE wdparse_import.nombre(s."IDVITI_SERVICES") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."VITI_SERVICES" c WHERE wdparse_import.nombre(c."IDVITI_SERVICES") = wdparse_import.nombre(s."IDVITI_SERVICES"))) AS anomalies
UNION ALL
SELECT 'CONTACTS' AS table_hfsql, 'IDCONTACT_FONCTION' AS colonne, 'lien orphelin vers CONTACT_FONCTION.IDCONTACT_FONCTION' AS controle, (SELECT count(*) FROM wdparse_import."CONTACTS" s WHERE wdparse_import.nombre(s."IDCONTACT_FONCTION") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."CONTACT_FONCTION" c WHERE wdparse_import.nombre(c."IDCONTACT_FONCTION") = wdparse_import.nombre(s."IDCONTACT_FONCTION"))) AS anomalies
UNION ALL
SELECT 'DECLARATION_RECOLTE' AS table_hfsql, 'IDAPPORTEURS' AS colonne, 'lien orphelin vers APPORTEURS.IDAPPORTEURS' AS controle, (SELECT count(*) FROM wdparse_import."DECLARATION_RECOLTE" s WHERE wdparse_import.nombre(s."IDAPPORTEURS") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."APPORTEURS" c WHERE wdparse_import.nombre(c."IDAPPORTEURS") = wdparse_import.nombre(s."IDAPPORTEURS"))) AS anomalies
UNION ALL
SELECT 'BASE_PAIEMENT_COLLECTE' AS table_hfsql, 'IDAPPORTEURS' AS colonne, 'lien orphelin vers APPORTEURS.IDAPPORTEURS' AS controle, (SELECT count(*) FROM wdparse_import."BASE_PAIEMENT_COLLECTE" s WHERE wdparse_import.nombre(s."IDAPPORTEURS") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."APPORTEURS" c WHERE wdparse_import.nombre(c."IDAPPORTEURS") = wdparse_import.nombre(s."IDAPPORTEURS"))) AS anomalies
UNION ALL
SELECT 'BASE_PAIEMENT_COLLECTE' AS table_hfsql, 'IDPREFACTURES_ENTETES' AS colonne, 'lien orphelin vers PREFACTURES_ENTETES.IDPREFACTURES_ENTETES' AS controle, (SELECT count(*) FROM wdparse_import."BASE_PAIEMENT_COLLECTE" s WHERE wdparse_import.nombre(s."IDPREFACTURES_ENTETES") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."PREFACTURES_ENTETES" c WHERE wdparse_import.nombre(c."IDPREFACTURES_ENTETES") = wdparse_import.nombre(s."IDPREFACTURES_ENTETES"))) AS anomalies
UNION ALL
SELECT 'APPORTEURS_CONTACTS' AS table_hfsql, 'IDCONTACTS' AS colonne, 'lien orphelin vers CONTACTS.IDCONTACTS' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS_CONTACTS" s WHERE wdparse_import.nombre(s."IDCONTACTS") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."CONTACTS" c WHERE wdparse_import.nombre(c."IDCONTACTS") = wdparse_import.nombre(s."IDCONTACTS"))) AS anomalies
UNION ALL
SELECT 'APPORTEURS_CONTACTS' AS table_hfsql, 'IDAPPORTEURS' AS colonne, 'lien orphelin vers APPORTEURS.IDAPPORTEURS' AS controle, (SELECT count(*) FROM wdparse_import."APPORTEURS_CONTACTS" s WHERE wdparse_import.nombre(s."IDAPPORTEURS") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."APPORTEURS" c WHERE wdparse_import.nombre(c."IDAPPORTEURS") = wdparse_import.nombre(s."IDAPPORTEURS"))) AS anomalies
UNION ALL
SELECT 'CCCAVET4' AS table_hfsql, 'IDAPPORTEURS' AS colonne, 'lien orphelin vers APPORTEURS.IDAPPORTEURS' AS controle, (SELECT count(*) FROM wdparse_import."CCCAVET4" s WHERE wdparse_import.nombre(s."IDAPPORTEURS") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."APPORTEURS" c WHERE wdparse_import.nombre(c."IDAPPORTEURS") = wdparse_import.nombre(s."IDAPPORTEURS"))) AS anomalies
UNION ALL
SELECT 'CCCAVET4' AS table_hfsql, 'IDPAYS' AS colonne, 'lien orphelin vers PAYS.IDPAYS' AS controle, (SELECT count(*) FROM wdparse_import."CCCAVET4" s WHERE wdparse_import.nombre(s."IDPAYS") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."PAYS" c WHERE wdparse_import.nombre(c."IDPAYS") = wdparse_import.nombre(s."IDPAYS"))) AS anomalies
UNION ALL
SELECT 'EMAILING_DETAIL' AS table_hfsql, 'IDEMAILING_ENTETE' AS colonne, 'lien orphelin vers EMAILING_ENTETE.IDEMAILING_ENTETE' AS controle, (SELECT count(*) FROM wdparse_import."EMAILING_DETAIL" s WHERE wdparse_import.nombre(s."IDEMAILING_ENTETE") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."EMAILING_ENTETE" c WHERE wdparse_import.nombre(c."IDEMAILING_ENTETE") = wdparse_import.nombre(s."IDEMAILING_ENTETE"))) AS anomalies
UNION ALL
SELECT 'EMAILING_DETAIL' AS table_hfsql, 'IDAPPORTEURS' AS colonne, 'lien orphelin vers APPORTEURS.IDAPPORTEURS' AS controle, (SELECT count(*) FROM wdparse_import."EMAILING_DETAIL" s WHERE wdparse_import.nombre(s."IDAPPORTEURS") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."APPORTEURS" c WHERE wdparse_import.nombre(c."IDAPPORTEURS") = wdparse_import.nombre(s."IDAPPORTEURS"))) AS anomalies
UNION ALL
SELECT 'EMAILING_DETAIL_CONTACTS' AS table_hfsql, 'IDCONTACTS' AS colonne, 'lien orphelin vers CONTACTS.IDCONTACTS' AS controle, (SELECT count(*) FROM wdparse_import."EMAILING_DETAIL_CONTACTS" s WHERE wdparse_import.nombre(s."IDCONTACTS") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."CONTACTS" c WHERE wdparse_import.nombre(c."IDCONTACTS") = wdparse_import.nombre(s."IDCONTACTS"))) AS anomalies
UNION ALL
SELECT 'EMAILING_DETAIL_CONTACTS' AS table_hfsql, 'IDEMAILING_DETAIL' AS colonne, 'lien orphelin vers EMAILING_DETAIL.IDEMAILING_DETAIL' AS controle, (SELECT count(*) FROM wdparse_import."EMAILING_DETAIL_CONTACTS" s WHERE wdparse_import.nombre(s."IDEMAILING_DETAIL") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."EMAILING_DETAIL" c WHERE wdparse_import.nombre(c."IDEMAILING_DETAIL") = wdparse_import.nombre(s."IDEMAILING_DETAIL"))) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES' AS table_hfsql, 'IDOPERATIONS_ENTETES' AS colonne, 'lien orphelin vers OPERATIONS_ENTETES.IDOPERATIONS_ENTETES' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES" s WHERE wdparse_import.nombre(s."IDOPERATIONS_ENTETES") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."OPERATIONS_ENTETES" c WHERE wdparse_import.nombre(c."IDOPERATIONS_ENTETES") = wdparse_import.nombre(s."IDOPERATIONS_ENTETES"))) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES' AS table_hfsql, 'IDPRODUITS' AS colonne, 'lien orphelin vers PRODUITS.IDPRODUITS' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES" s WHERE wdparse_import.nombre(s."IDPRODUITS") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."PRODUITS" c WHERE wdparse_import.nombre(c."IDPRODUITS") = wdparse_import.nombre(s."IDPRODUITS"))) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES' AS table_hfsql, 'IDPRODUITS_DOUANES' AS colonne, 'lien orphelin vers PRODUITS_DOUANES.IDPRODUITS_DOUANES' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES" s WHERE wdparse_import.nombre(s."IDPRODUITS_DOUANES") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."PRODUITS_DOUANES" c WHERE wdparse_import.nombre(c."IDPRODUITS_DOUANES") = wdparse_import.nombre(s."IDPRODUITS_DOUANES"))) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES' AS table_hfsql, 'IDTYPES_DROITS' AS colonne, 'lien orphelin vers TYPES_DROITS.IDTYPES_DROITS' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES" s WHERE wdparse_import.nombre(s."IDTYPES_DROITS") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."TYPES_DROITS" c WHERE wdparse_import.nombre(c."IDTYPES_DROITS") = wdparse_import.nombre(s."IDTYPES_DROITS"))) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES' AS table_hfsql, 'IDFAMILLES_PRODUITS_DOUANES' AS colonne, 'lien orphelin vers FAMILLES_PRODUITS_DOUANES.IDFAMILLES_PRODUITS_DOUANES' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES" s WHERE wdparse_import.nombre(s."IDFAMILLES_PRODUITS_DOUANES") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."FAMILLES_PRODUITS_DOUANES" c WHERE wdparse_import.nombre(c."IDFAMILLES_PRODUITS_DOUANES") = wdparse_import.nombre(s."IDFAMILLES_PRODUITS_DOUANES"))) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES' AS table_hfsql, 'IDUNITES_STOCKAGES_1' AS colonne, 'lien orphelin vers UNITES_STOCKAGES.IDUNITES_STOCKAGES' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES" s WHERE wdparse_import.nombre(s."IDUNITES_STOCKAGES_1") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."UNITES_STOCKAGES" c WHERE wdparse_import.nombre(c."IDUNITES_STOCKAGES") = wdparse_import.nombre(s."IDUNITES_STOCKAGES_1"))) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES' AS table_hfsql, 'IDUNITES_STOCKAGES_2' AS colonne, 'lien orphelin vers UNITES_STOCKAGES.IDUNITES_STOCKAGES' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES" s WHERE wdparse_import.nombre(s."IDUNITES_STOCKAGES_2") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."UNITES_STOCKAGES" c WHERE wdparse_import.nombre(c."IDUNITES_STOCKAGES") = wdparse_import.nombre(s."IDUNITES_STOCKAGES_2"))) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES' AS table_hfsql, 'IDFAMILLES_PRODUITS' AS colonne, 'lien orphelin vers FAMILLES_PRODUITS.IDFAMILLES_PRODUITS' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES" s WHERE wdparse_import.nombre(s."IDFAMILLES_PRODUITS") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."FAMILLES_PRODUITS" c WHERE wdparse_import.nombre(c."IDFAMILLES_PRODUITS") = wdparse_import.nombre(s."IDFAMILLES_PRODUITS"))) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES' AS table_hfsql, 'IDCUVES' AS colonne, 'lien orphelin vers CUVES.IDCUVES' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES" s WHERE wdparse_import.nombre(s."IDCUVES") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."CUVES" c WHERE wdparse_import.nombre(c."IDCUVES") = wdparse_import.nombre(s."IDCUVES"))) AS anomalies
UNION ALL
SELECT 'APPORT_TYPE' AS table_hfsql, 'IDAPPORT_FAMILLE' AS colonne, 'lien orphelin vers APPORT_FAMILLE.IDAPPORT_FAMILLE' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TYPE" s WHERE wdparse_import.nombre(s."IDAPPORT_FAMILLE") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."APPORT_FAMILLE" c WHERE wdparse_import.nombre(c."IDAPPORT_FAMILLE") = wdparse_import.nombre(s."IDAPPORT_FAMILLE"))) AS anomalies
UNION ALL
SELECT 'CONTRAT' AS table_hfsql, 'IDAPPORT_TYPE' AS colonne, 'lien orphelin vers APPORT_TYPE.IDAPPORT_TYPE' AS controle, (SELECT count(*) FROM wdparse_import."CONTRAT" s WHERE wdparse_import.nombre(s."IDAPPORT_TYPE") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."APPORT_TYPE" c WHERE wdparse_import.nombre(c."IDAPPORT_TYPE") = wdparse_import.nombre(s."IDAPPORT_TYPE"))) AS anomalies
UNION ALL
SELECT 'CONTRAT' AS table_hfsql, 'IDAPPORTEURS' AS colonne, 'lien orphelin vers APPORTEURS.IDAPPORTEURS' AS controle, (SELECT count(*) FROM wdparse_import."CONTRAT" s WHERE wdparse_import.nombre(s."IDAPPORTEURS") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."APPORTEURS" c WHERE wdparse_import.nombre(c."IDAPPORTEURS") = wdparse_import.nombre(s."IDAPPORTEURS"))) AS anomalies
UNION ALL
SELECT 'CONTRAT' AS table_hfsql, 'IDTYPEVIN' AS colonne, 'lien orphelin vers TYPEVIN.IDTYPEVIN' AS controle, (SELECT count(*) FROM wdparse_import."CONTRAT" s WHERE wdparse_import.nombre(s."IDTYPEVIN") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."TYPEVIN" c WHERE wdparse_import.nombre(c."IDTYPEVIN") = wdparse_import.nombre(s."IDTYPEVIN"))) AS anomalies
UNION ALL
SELECT 'CONTRAT' AS table_hfsql, 'IDZONE_VITICOLE' AS colonne, 'lien orphelin vers ZONE_VITICOLE.IDZONE_VITICOLE' AS controle, (SELECT count(*) FROM wdparse_import."CONTRAT" s WHERE wdparse_import.nombre(s."IDZONE_VITICOLE") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."ZONE_VITICOLE" c WHERE wdparse_import.nombre(c."IDZONE_VITICOLE") = wdparse_import.nombre(s."IDZONE_VITICOLE"))) AS anomalies
UNION ALL
SELECT 'CONTRAT' AS table_hfsql, 'IDSITES_DISTILLERIES' AS colonne, 'lien orphelin vers SITES_DISTILLERIES.IDSITES_DISTILLERIES' AS controle, (SELECT count(*) FROM wdparse_import."CONTRAT" s WHERE wdparse_import.nombre(s."IDSITES_DISTILLERIES") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."SITES_DISTILLERIES" c WHERE wdparse_import.nombre(c."IDSITES_DISTILLERIES") = wdparse_import.nombre(s."IDSITES_DISTILLERIES"))) AS anomalies
UNION ALL
SELECT 'SV8_ZONE_VITICOLE_PRODUIT' AS table_hfsql, 'IDSV8_PRODUIT' AS colonne, 'lien orphelin vers SV8_PRODUIT.IDSV8_PRODUIT' AS controle, (SELECT count(*) FROM wdparse_import."SV8_ZONE_VITICOLE_PRODUIT" s WHERE wdparse_import.nombre(s."IDSV8_PRODUIT") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."SV8_PRODUIT" c WHERE wdparse_import.nombre(c."IDSV8_PRODUIT") = wdparse_import.nombre(s."IDSV8_PRODUIT"))) AS anomalies
UNION ALL
SELECT 'SV8_ZONE_VITICOLE_PRODUIT' AS table_hfsql, 'IDZONE_VITICOLE' AS colonne, 'lien orphelin vers ZONE_VITICOLE.IDZONE_VITICOLE' AS controle, (SELECT count(*) FROM wdparse_import."SV8_ZONE_VITICOLE_PRODUIT" s WHERE wdparse_import.nombre(s."IDZONE_VITICOLE") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."ZONE_VITICOLE" c WHERE wdparse_import.nombre(c."IDZONE_VITICOLE") = wdparse_import.nombre(s."IDZONE_VITICOLE"))) AS anomalies
UNION ALL
SELECT 'SV8_VOLUME' AS table_hfsql, 'IDSV8_PRODUIT' AS colonne, 'lien orphelin vers SV8_PRODUIT.IDSV8_PRODUIT' AS controle, (SELECT count(*) FROM wdparse_import."SV8_VOLUME" s WHERE wdparse_import.nombre(s."IDSV8_PRODUIT") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."SV8_PRODUIT" c WHERE wdparse_import.nombre(c."IDSV8_PRODUIT") = wdparse_import.nombre(s."IDSV8_PRODUIT"))) AS anomalies
UNION ALL
SELECT 'SV8_VOLUME' AS table_hfsql, 'IDAPPORTEURS' AS colonne, 'lien orphelin vers APPORTEURS.IDAPPORTEURS' AS controle, (SELECT count(*) FROM wdparse_import."SV8_VOLUME" s WHERE wdparse_import.nombre(s."IDAPPORTEURS") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."APPORTEURS" c WHERE wdparse_import.nombre(c."IDAPPORTEURS") = wdparse_import.nombre(s."IDAPPORTEURS"))) AS anomalies
UNION ALL
SELECT 'SV8_VOLUME' AS table_hfsql, 'IDZONE_VITICOLE' AS colonne, 'lien orphelin vers ZONE_VITICOLE.IDZONE_VITICOLE' AS controle, (SELECT count(*) FROM wdparse_import."SV8_VOLUME" s WHERE wdparse_import.nombre(s."IDZONE_VITICOLE") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."ZONE_VITICOLE" c WHERE wdparse_import.nombre(c."IDZONE_VITICOLE") = wdparse_import.nombre(s."IDZONE_VITICOLE"))) AS anomalies
UNION ALL
SELECT 'APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN' AS table_hfsql, 'IDAPPORT_TYPE' AS colonne, 'lien orphelin vers APPORT_TYPE.IDAPPORT_TYPE' AS controle, (SELECT count(*) FROM wdparse_import."APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN" s WHERE wdparse_import.nombre(s."IDAPPORT_TYPE") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."APPORT_TYPE" c WHERE wdparse_import.nombre(c."IDAPPORT_TYPE") = wdparse_import.nombre(s."IDAPPORT_TYPE"))) AS anomalies
UNION ALL
SELECT 'APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN' AS table_hfsql, 'IDTYPEVIN' AS colonne, 'lien orphelin vers TYPEVIN.IDTYPEVIN' AS controle, (SELECT count(*) FROM wdparse_import."APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN" s WHERE wdparse_import.nombre(s."IDTYPEVIN") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."TYPEVIN" c WHERE wdparse_import.nombre(c."IDTYPEVIN") = wdparse_import.nombre(s."IDTYPEVIN"))) AS anomalies
UNION ALL
SELECT 'APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN' AS table_hfsql, 'IDPRODUITS' AS colonne, 'lien orphelin vers PRODUITS.IDPRODUITS' AS controle, (SELECT count(*) FROM wdparse_import."APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN" s WHERE wdparse_import.nombre(s."IDPRODUITS") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."PRODUITS" c WHERE wdparse_import.nombre(c."IDPRODUITS") = wdparse_import.nombre(s."IDPRODUITS"))) AS anomalies
UNION ALL
SELECT 'APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN' AS table_hfsql, 'IDZONE_VITICOLE' AS colonne, 'lien orphelin vers ZONE_VITICOLE.IDZONE_VITICOLE' AS controle, (SELECT count(*) FROM wdparse_import."APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN" s WHERE wdparse_import.nombre(s."IDZONE_VITICOLE") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."ZONE_VITICOLE" c WHERE wdparse_import.nombre(c."IDZONE_VITICOLE") = wdparse_import.nombre(s."IDZONE_VITICOLE"))) AS anomalies
UNION ALL
SELECT 'MODELE_IMPORTAPPORT_DETAIL' AS table_hfsql, 'IDMODELE_IMPORTAPPORT_ENTETE' AS colonne, 'lien orphelin vers MODELE_IMPORTAPPORT_ENTETE.IDMODELE_IMPORTAPPORT_ENTETE' AS controle, (SELECT count(*) FROM wdparse_import."MODELE_IMPORTAPPORT_DETAIL" s WHERE wdparse_import.nombre(s."IDMODELE_IMPORTAPPORT_ENTETE") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."MODELE_IMPORTAPPORT_ENTETE" c WHERE wdparse_import.nombre(c."IDMODELE_IMPORTAPPORT_ENTETE") = wdparse_import.nombre(s."IDMODELE_IMPORTAPPORT_ENTETE"))) AS anomalies
UNION ALL
SELECT 'APPORT_TRANSFERT' AS table_hfsql, 'IDAPPORT_TYPE' AS colonne, 'lien orphelin vers APPORT_TYPE.IDAPPORT_TYPE' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TRANSFERT" s WHERE wdparse_import.nombre(s."IDAPPORT_TYPE") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."APPORT_TYPE" c WHERE wdparse_import.nombre(c."IDAPPORT_TYPE") = wdparse_import.nombre(s."IDAPPORT_TYPE"))) AS anomalies
UNION ALL
SELECT 'APPORT_TRANSFERT' AS table_hfsql, 'IDSITES_DISTILLERIES_ORIGINE' AS colonne, 'lien orphelin vers SITES_DISTILLERIES.IDSITES_DISTILLERIES' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TRANSFERT" s WHERE wdparse_import.nombre(s."IDSITES_DISTILLERIES_ORIGINE") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."SITES_DISTILLERIES" c WHERE wdparse_import.nombre(c."IDSITES_DISTILLERIES") = wdparse_import.nombre(s."IDSITES_DISTILLERIES_ORIGINE"))) AS anomalies
UNION ALL
SELECT 'APPORT_TRANSFERT' AS table_hfsql, 'IDSITES_DISTILLERIES_DESTINATION' AS colonne, 'lien orphelin vers SITES_DISTILLERIES.IDSITES_DISTILLERIES' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TRANSFERT" s WHERE wdparse_import.nombre(s."IDSITES_DISTILLERIES_DESTINATION") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."SITES_DISTILLERIES" c WHERE wdparse_import.nombre(c."IDSITES_DISTILLERIES") = wdparse_import.nombre(s."IDSITES_DISTILLERIES_DESTINATION"))) AS anomalies
UNION ALL
SELECT 'APPORT_TRANSFERT' AS table_hfsql, 'IDPRODUITS' AS colonne, 'lien orphelin vers PRODUITS.IDPRODUITS' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TRANSFERT" s WHERE wdparse_import.nombre(s."IDPRODUITS") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."PRODUITS" c WHERE wdparse_import.nombre(c."IDPRODUITS") = wdparse_import.nombre(s."IDPRODUITS"))) AS anomalies
UNION ALL
SELECT 'APPORT_TRANSFERT' AS table_hfsql, 'IDTRANSPORTEURS' AS colonne, 'lien orphelin vers TRANSPORTEURS.IDTRANSPORTEURS' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TRANSFERT" s WHERE wdparse_import.nombre(s."IDTRANSPORTEURS") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."TRANSPORTEURS" c WHERE wdparse_import.nombre(c."IDTRANSPORTEURS") = wdparse_import.nombre(s."IDTRANSPORTEURS"))) AS anomalies
UNION ALL
SELECT 'APPORT_TRANSFERT' AS table_hfsql, 'IDVITI_RECETTES_DOUANES' AS colonne, 'lien orphelin vers VITI_RECETTES_DOUANES.IDVITI_RECETTES_DOUANES' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TRANSFERT" s WHERE wdparse_import.nombre(s."IDVITI_RECETTES_DOUANES") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."VITI_RECETTES_DOUANES" c WHERE wdparse_import.nombre(c."IDVITI_RECETTES_DOUANES") = wdparse_import.nombre(s."IDVITI_RECETTES_DOUANES"))) AS anomalies
UNION ALL
SELECT 'APPORT_TRANSFERT' AS table_hfsql, 'IDOPERATIONS_ENTETES_SORTIE' AS colonne, 'lien orphelin vers OPERATIONS_ENTETES.IDOPERATIONS_ENTETES' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TRANSFERT" s WHERE wdparse_import.nombre(s."IDOPERATIONS_ENTETES_SORTIE") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."OPERATIONS_ENTETES" c WHERE wdparse_import.nombre(c."IDOPERATIONS_ENTETES") = wdparse_import.nombre(s."IDOPERATIONS_ENTETES_SORTIE"))) AS anomalies
UNION ALL
SELECT 'APPORT_TRANSFERT' AS table_hfsql, 'IDOPERATIONS_ENTETES_ENTREE' AS colonne, 'lien orphelin vers OPERATIONS_ENTETES.IDOPERATIONS_ENTETES' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TRANSFERT" s WHERE wdparse_import.nombre(s."IDOPERATIONS_ENTETES_ENTREE") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."OPERATIONS_ENTETES" c WHERE wdparse_import.nombre(c."IDOPERATIONS_ENTETES") = wdparse_import.nombre(s."IDOPERATIONS_ENTETES_ENTREE"))) AS anomalies
UNION ALL
SELECT 'BANQUES' AS table_hfsql, 'IDPAYS' AS colonne, 'lien orphelin vers PAYS.IDPAYS' AS controle, (SELECT count(*) FROM wdparse_import."BANQUES" s WHERE wdparse_import.nombre(s."IDPAYS") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."PAYS" c WHERE wdparse_import.nombre(c."IDPAYS") = wdparse_import.nombre(s."IDPAYS"))) AS anomalies
UNION ALL
SELECT 'PRODUITS_PAIEMENT' AS table_hfsql, 'IDFAMILLES_PRODUITS_PAIEMENT' AS colonne, 'lien orphelin vers FAMILLES_PRODUITS_PAIEMENT.IDFAMILLES_PRODUITS_PAIEMENT' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS_PAIEMENT" s WHERE wdparse_import.nombre(s."IDFAMILLES_PRODUITS_PAIEMENT") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."FAMILLES_PRODUITS_PAIEMENT" c WHERE wdparse_import.nombre(c."IDFAMILLES_PRODUITS_PAIEMENT") = wdparse_import.nombre(s."IDFAMILLES_PRODUITS_PAIEMENT"))) AS anomalies
UNION ALL
SELECT 'PRODUITS_PAIEMENT' AS table_hfsql, 'IDTVA_TAUX' AS colonne, 'lien orphelin vers TVA_TAUX.IDTVA_TAUX' AS controle, (SELECT count(*) FROM wdparse_import."PRODUITS_PAIEMENT" s WHERE wdparse_import.nombre(s."IDTVA_TAUX") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."TVA_TAUX" c WHERE wdparse_import.nombre(c."IDTVA_TAUX") = wdparse_import.nombre(s."IDTVA_TAUX"))) AS anomalies
UNION ALL
SELECT 'PREFACTURES_ENTETES' AS table_hfsql, 'IDAPPORTEURS' AS colonne, 'lien orphelin vers APPORTEURS.IDAPPORTEURS' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_ENTETES" s WHERE wdparse_import.nombre(s."IDAPPORTEURS") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."APPORTEURS" c WHERE wdparse_import.nombre(c."IDAPPORTEURS") = wdparse_import.nombre(s."IDAPPORTEURS"))) AS anomalies
UNION ALL
SELECT 'PREFACTURES_ENTETES' AS table_hfsql, 'IDCONTRAT' AS colonne, 'lien orphelin vers CONTRAT.IDCONTRAT' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_ENTETES" s WHERE wdparse_import.nombre(s."IDCONTRAT") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."CONTRAT" c WHERE wdparse_import.nombre(c."IDCONTRAT") = wdparse_import.nombre(s."IDCONTRAT"))) AS anomalies
UNION ALL
SELECT 'PREFACTURES_ENTETES' AS table_hfsql, 'IDMODE_REGLEMENT' AS colonne, 'lien orphelin vers MODE_REGLEMENT.IDMODE_REGLEMENT' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_ENTETES" s WHERE wdparse_import.nombre(s."IDMODE_REGLEMENT") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."MODE_REGLEMENT" c WHERE wdparse_import.nombre(c."IDMODE_REGLEMENT") = wdparse_import.nombre(s."IDMODE_REGLEMENT"))) AS anomalies
UNION ALL
SELECT 'PREFACTURES_ENTETES' AS table_hfsql, 'IDSITES_DISTILLERIES' AS colonne, 'lien orphelin vers SITES_DISTILLERIES.IDSITES_DISTILLERIES' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_ENTETES" s WHERE wdparse_import.nombre(s."IDSITES_DISTILLERIES") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."SITES_DISTILLERIES" c WHERE wdparse_import.nombre(c."IDSITES_DISTILLERIES") = wdparse_import.nombre(s."IDSITES_DISTILLERIES"))) AS anomalies
UNION ALL
SELECT 'PREFACTURES_LIGNES' AS table_hfsql, 'IDPREFACTURES_ENTETES' AS colonne, 'lien orphelin vers PREFACTURES_ENTETES.IDPREFACTURES_ENTETES' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_LIGNES" s WHERE wdparse_import.nombre(s."IDPREFACTURES_ENTETES") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."PREFACTURES_ENTETES" c WHERE wdparse_import.nombre(c."IDPREFACTURES_ENTETES") = wdparse_import.nombre(s."IDPREFACTURES_ENTETES"))) AS anomalies
UNION ALL
SELECT 'PREFACTURES_LIGNES' AS table_hfsql, 'IDPRODUITS_PAIEMENT' AS colonne, 'lien orphelin vers PRODUITS_PAIEMENT.IDPRODUITS_PAIEMENT' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_LIGNES" s WHERE wdparse_import.nombre(s."IDPRODUITS_PAIEMENT") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."PRODUITS_PAIEMENT" c WHERE wdparse_import.nombre(c."IDPRODUITS_PAIEMENT") = wdparse_import.nombre(s."IDPRODUITS_PAIEMENT"))) AS anomalies
UNION ALL
SELECT 'PREFACTURES_LIGNES' AS table_hfsql, 'IDTVA_TAUX' AS colonne, 'lien orphelin vers TVA_TAUX.IDTVA_TAUX' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_LIGNES" s WHERE wdparse_import.nombre(s."IDTVA_TAUX") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."TVA_TAUX" c WHERE wdparse_import.nombre(c."IDTVA_TAUX") = wdparse_import.nombre(s."IDTVA_TAUX"))) AS anomalies
UNION ALL
SELECT 'PREFACTURES_LIGNES' AS table_hfsql, 'IDFAMILLES_PRODUITS_PAIEMENT' AS colonne, 'lien orphelin vers FAMILLES_PRODUITS_PAIEMENT.IDFAMILLES_PRODUITS_PAIEMENT' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_LIGNES" s WHERE wdparse_import.nombre(s."IDFAMILLES_PRODUITS_PAIEMENT") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."FAMILLES_PRODUITS_PAIEMENT" c WHERE wdparse_import.nombre(c."IDFAMILLES_PRODUITS_PAIEMENT") = wdparse_import.nombre(s."IDFAMILLES_PRODUITS_PAIEMENT"))) AS anomalies
UNION ALL
SELECT 'FACTURES_ENTETES' AS table_hfsql, 'IDPREFACTURES_ENTETES' AS colonne, 'lien orphelin vers PREFACTURES_ENTETES.IDPREFACTURES_ENTETES' AS controle, (SELECT count(*) FROM wdparse_import."FACTURES_ENTETES" s WHERE wdparse_import.nombre(s."IDPREFACTURES_ENTETES") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."PREFACTURES_ENTETES" c WHERE wdparse_import.nombre(c."IDPREFACTURES_ENTETES") = wdparse_import.nombre(s."IDPREFACTURES_ENTETES"))) AS anomalies
UNION ALL
SELECT 'FACTURES_ENTETES' AS table_hfsql, 'IDCCCAVET4' AS colonne, 'lien orphelin vers CCCAVET4.IDCCCAVET4' AS controle, (SELECT count(*) FROM wdparse_import."FACTURES_ENTETES" s WHERE wdparse_import.nombre(s."IDCCCAVET4") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."CCCAVET4" c WHERE wdparse_import.nombre(c."IDCCCAVET4") = wdparse_import.nombre(s."IDCCCAVET4"))) AS anomalies
UNION ALL
SELECT 'FACTURES_ENTETES' AS table_hfsql, 'IDVIREMENTS' AS colonne, 'lien orphelin vers VIREMENTS.IDVIREMENTS' AS controle, (SELECT count(*) FROM wdparse_import."FACTURES_ENTETES" s WHERE wdparse_import.nombre(s."IDVIREMENTS") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."VIREMENTS" c WHERE wdparse_import.nombre(c."IDVIREMENTS") = wdparse_import.nombre(s."IDVIREMENTS"))) AS anomalies
UNION ALL
SELECT 'FACTURES_ENTETES' AS table_hfsql, 'IDEXPORTS_COMPTABLES_FACTURE' AS colonne, 'lien orphelin vers EXPORTS_COMPTABLES.IDEXPORTS_COMPTABLES' AS controle, (SELECT count(*) FROM wdparse_import."FACTURES_ENTETES" s WHERE wdparse_import.nombre(s."IDEXPORTS_COMPTABLES_FACTURE") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."EXPORTS_COMPTABLES" c WHERE wdparse_import.nombre(c."IDEXPORTS_COMPTABLES") = wdparse_import.nombre(s."IDEXPORTS_COMPTABLES_FACTURE"))) AS anomalies
UNION ALL
SELECT 'FACTURES_ENTETES' AS table_hfsql, 'IDEXPORTS_COMPTABLES_REGLEMENT' AS colonne, 'lien orphelin vers EXPORTS_COMPTABLES.IDEXPORTS_COMPTABLES' AS controle, (SELECT count(*) FROM wdparse_import."FACTURES_ENTETES" s WHERE wdparse_import.nombre(s."IDEXPORTS_COMPTABLES_REGLEMENT") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."EXPORTS_COMPTABLES" c WHERE wdparse_import.nombre(c."IDEXPORTS_COMPTABLES") = wdparse_import.nombre(s."IDEXPORTS_COMPTABLES_REGLEMENT"))) AS anomalies
UNION ALL
SELECT 'PREFACTURES_TVA_DETAIL' AS table_hfsql, 'IDPREFACTURES_ENTETES' AS colonne, 'lien orphelin vers PREFACTURES_ENTETES.IDPREFACTURES_ENTETES' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_TVA_DETAIL" s WHERE wdparse_import.nombre(s."IDPREFACTURES_ENTETES") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."PREFACTURES_ENTETES" c WHERE wdparse_import.nombre(c."IDPREFACTURES_ENTETES") = wdparse_import.nombre(s."IDPREFACTURES_ENTETES"))) AS anomalies
UNION ALL
SELECT 'PREFACTURES_TVA_DETAIL' AS table_hfsql, 'IDTVA_TAUX' AS colonne, 'lien orphelin vers TVA_TAUX.IDTVA_TAUX' AS controle, (SELECT count(*) FROM wdparse_import."PREFACTURES_TVA_DETAIL" s WHERE wdparse_import.nombre(s."IDTVA_TAUX") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."TVA_TAUX" c WHERE wdparse_import.nombre(c."IDTVA_TAUX") = wdparse_import.nombre(s."IDTVA_TAUX"))) AS anomalies
UNION ALL
SELECT 'VIREMENTS' AS table_hfsql, 'IDBANQUES' AS colonne, 'lien orphelin vers BANQUES.IDBANQUES' AS controle, (SELECT count(*) FROM wdparse_import."VIREMENTS" s WHERE wdparse_import.nombre(s."IDBANQUES") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."BANQUES" c WHERE wdparse_import.nombre(c."IDBANQUES") = wdparse_import.nombre(s."IDBANQUES"))) AS anomalies
UNION ALL
SELECT 'VIREMENTS' AS table_hfsql, 'IDMODE_REGLEMENT' AS colonne, 'lien orphelin vers MODE_REGLEMENT.IDMODE_REGLEMENT' AS controle, (SELECT count(*) FROM wdparse_import."VIREMENTS" s WHERE wdparse_import.nombre(s."IDMODE_REGLEMENT") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."MODE_REGLEMENT" c WHERE wdparse_import.nombre(c."IDMODE_REGLEMENT") = wdparse_import.nombre(s."IDMODE_REGLEMENT"))) AS anomalies
UNION ALL
SELECT 'VIREMENTS' AS table_hfsql, 'IDSITES_DISTILLERIES' AS colonne, 'lien orphelin vers SITES_DISTILLERIES.IDSITES_DISTILLERIES' AS controle, (SELECT count(*) FROM wdparse_import."VIREMENTS" s WHERE wdparse_import.nombre(s."IDSITES_DISTILLERIES") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."SITES_DISTILLERIES" c WHERE wdparse_import.nombre(c."IDSITES_DISTILLERIES") = wdparse_import.nombre(s."IDSITES_DISTILLERIES"))) AS anomalies
UNION ALL
SELECT 'ALCOOL_OBTENU' AS table_hfsql, 'IDSITES_DISTILLERIES' AS colonne, 'lien orphelin vers SITES_DISTILLERIES.IDSITES_DISTILLERIES' AS controle, (SELECT count(*) FROM wdparse_import."ALCOOL_OBTENU" s WHERE wdparse_import.nombre(s."IDSITES_DISTILLERIES") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."SITES_DISTILLERIES" c WHERE wdparse_import.nombre(c."IDSITES_DISTILLERIES") = wdparse_import.nombre(s."IDSITES_DISTILLERIES"))) AS anomalies
UNION ALL
SELECT 'APPORT_TRANSFERT_REPARTITION' AS table_hfsql, 'IDAPPORT_TRANSFERT' AS colonne, 'lien orphelin vers APPORT_TRANSFERT.IDAPPORT_TRANSFERT' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TRANSFERT_REPARTITION" s WHERE wdparse_import.nombre(s."IDAPPORT_TRANSFERT") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."APPORT_TRANSFERT" c WHERE wdparse_import.nombre(c."IDAPPORT_TRANSFERT") = wdparse_import.nombre(s."IDAPPORT_TRANSFERT"))) AS anomalies
UNION ALL
SELECT 'APPORT_TRANSFERT_REPARTITION' AS table_hfsql, 'IDAPPORTS' AS colonne, 'lien orphelin vers APPORTS.IDAPPORTS' AS controle, (SELECT count(*) FROM wdparse_import."APPORT_TRANSFERT_REPARTITION" s WHERE wdparse_import.nombre(s."IDAPPORTS") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."APPORTS" c WHERE wdparse_import.nombre(c."IDAPPORTS") = wdparse_import.nombre(s."IDAPPORTS"))) AS anomalies
UNION ALL
SELECT 'CUVES' AS table_hfsql, 'IDSITES_DISTILLERIES' AS colonne, 'lien orphelin vers SITES_DISTILLERIES.IDSITES_DISTILLERIES' AS controle, (SELECT count(*) FROM wdparse_import."CUVES" s WHERE wdparse_import.nombre(s."IDSITES_DISTILLERIES") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."SITES_DISTILLERIES" c WHERE wdparse_import.nombre(c."IDSITES_DISTILLERIES") = wdparse_import.nombre(s."IDSITES_DISTILLERIES"))) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_ENTETE' AS table_hfsql, 'IDAPPORT_TYPE' AS colonne, 'lien orphelin vers APPORT_TYPE.IDAPPORT_TYPE' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_ENTETE" s WHERE wdparse_import.nombre(s."IDAPPORT_TYPE") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."APPORT_TYPE" c WHERE wdparse_import.nombre(c."IDAPPORT_TYPE") = wdparse_import.nombre(s."IDAPPORT_TYPE"))) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_ENTETE' AS table_hfsql, 'IDSITES_DISTILLERIES_Apport' AS colonne, 'lien orphelin vers SITES_DISTILLERIES.IDSITES_DISTILLERIES' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_ENTETE" s WHERE wdparse_import.nombre(s."IDSITES_DISTILLERIES_Apport") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."SITES_DISTILLERIES" c WHERE wdparse_import.nombre(c."IDSITES_DISTILLERIES") = wdparse_import.nombre(s."IDSITES_DISTILLERIES_Apport"))) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_ENTETE' AS table_hfsql, 'IDSITES_DISTILLERIES_Annexe' AS colonne, 'lien orphelin vers SITES_DISTILLERIES.IDSITES_DISTILLERIES' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_ENTETE" s WHERE wdparse_import.nombre(s."IDSITES_DISTILLERIES_Annexe") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."SITES_DISTILLERIES" c WHERE wdparse_import.nombre(c."IDSITES_DISTILLERIES") = wdparse_import.nombre(s."IDSITES_DISTILLERIES_Annexe"))) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_ENTETE' AS table_hfsql, 'IDTYPE_ALCOOL' AS colonne, 'lien orphelin vers TYPE_ALCOOL.IDTYPE_ALCOOL' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_ENTETE" s WHERE wdparse_import.nombre(s."IDTYPE_ALCOOL") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."TYPE_ALCOOL" c WHERE wdparse_import.nombre(c."IDTYPE_ALCOOL") = wdparse_import.nombre(s."IDTYPE_ALCOOL"))) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_DETAIL' AS table_hfsql, 'IDETAT_FRAGRIMER_ENTETE' AS colonne, 'lien orphelin vers ETAT_FRAGRIMER_ENTETE.IDETAT_FRAGRIMER_ENTETE' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_DETAIL" s WHERE wdparse_import.nombre(s."IDETAT_FRAGRIMER_ENTETE") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."ETAT_FRAGRIMER_ENTETE" c WHERE wdparse_import.nombre(c."IDETAT_FRAGRIMER_ENTETE") = wdparse_import.nombre(s."IDETAT_FRAGRIMER_ENTETE"))) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_DETAIL' AS table_hfsql, 'IDAPPORTS' AS colonne, 'lien orphelin vers APPORTS.IDAPPORTS' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_DETAIL" s WHERE wdparse_import.nombre(s."IDAPPORTS") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."APPORTS" c WHERE wdparse_import.nombre(c."IDAPPORTS") = wdparse_import.nombre(s."IDAPPORTS"))) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_PRODUITS' AS table_hfsql, 'IDETAT_FRAGRIMER_ENTETE' AS colonne, 'lien orphelin vers ETAT_FRAGRIMER_ENTETE.IDETAT_FRAGRIMER_ENTETE' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_PRODUITS" s WHERE wdparse_import.nombre(s."IDETAT_FRAGRIMER_ENTETE") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."ETAT_FRAGRIMER_ENTETE" c WHERE wdparse_import.nombre(c."IDETAT_FRAGRIMER_ENTETE") = wdparse_import.nombre(s."IDETAT_FRAGRIMER_ENTETE"))) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_PRODUITS' AS table_hfsql, 'IDPRODUITS' AS colonne, 'lien orphelin vers PRODUITS.IDPRODUITS' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_PRODUITS" s WHERE wdparse_import.nombre(s."IDPRODUITS") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."PRODUITS" c WHERE wdparse_import.nombre(c."IDPRODUITS") = wdparse_import.nombre(s."IDPRODUITS"))) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_APPORTEURS' AS table_hfsql, 'IDETAT_FRAGRIMER_ENTETE' AS colonne, 'lien orphelin vers ETAT_FRAGRIMER_ENTETE.IDETAT_FRAGRIMER_ENTETE' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_APPORTEURS" s WHERE wdparse_import.nombre(s."IDETAT_FRAGRIMER_ENTETE") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."ETAT_FRAGRIMER_ENTETE" c WHERE wdparse_import.nombre(c."IDETAT_FRAGRIMER_ENTETE") = wdparse_import.nombre(s."IDETAT_FRAGRIMER_ENTETE"))) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_APPORTEURS' AS table_hfsql, 'IDAPPORTEURS' AS colonne, 'lien orphelin vers APPORTEURS.IDAPPORTEURS' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_APPORTEURS" s WHERE wdparse_import.nombre(s."IDAPPORTEURS") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."APPORTEURS" c WHERE wdparse_import.nombre(c."IDAPPORTEURS") = wdparse_import.nombre(s."IDAPPORTEURS"))) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_APPORTS' AS table_hfsql, 'IDETAT_FRAGRIMER_ENTETE' AS colonne, 'lien orphelin vers ETAT_FRAGRIMER_ENTETE.IDETAT_FRAGRIMER_ENTETE' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_APPORTS" s WHERE wdparse_import.nombre(s."IDETAT_FRAGRIMER_ENTETE") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."ETAT_FRAGRIMER_ENTETE" c WHERE wdparse_import.nombre(c."IDETAT_FRAGRIMER_ENTETE") = wdparse_import.nombre(s."IDETAT_FRAGRIMER_ENTETE"))) AS anomalies
UNION ALL
SELECT 'ETAT_FRAGRIMER_APPORTS' AS table_hfsql, 'IDAPPORTS' AS colonne, 'lien orphelin vers APPORTS.IDAPPORTS' AS controle, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_APPORTS" s WHERE wdparse_import.nombre(s."IDAPPORTS") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."APPORTS" c WHERE wdparse_import.nombre(c."IDAPPORTS") = wdparse_import.nombre(s."IDAPPORTS"))) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'IDSITES_DISTILLERIES' AS colonne, 'lien orphelin vers SITES_DISTILLERIES.IDSITES_DISTILLERIES' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE wdparse_import.nombre(s."IDSITES_DISTILLERIES") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."SITES_DISTILLERIES" c WHERE wdparse_import.nombre(c."IDSITES_DISTILLERIES") = wdparse_import.nombre(s."IDSITES_DISTILLERIES"))) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'IDSOUS_ENTREPOSITAIRES' AS colonne, 'lien orphelin vers SOUS_ENTREPOSITAIRES.IDSOUS_ENTREPOSITAIRES' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE wdparse_import.nombre(s."IDSOUS_ENTREPOSITAIRES") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."SOUS_ENTREPOSITAIRES" c WHERE wdparse_import.nombre(c."IDSOUS_ENTREPOSITAIRES") = wdparse_import.nombre(s."IDSOUS_ENTREPOSITAIRES"))) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'IDCOMPTEURS_ALCOOL' AS colonne, 'lien orphelin vers COMPTEURS_ALCOOL.IDCOMPTEURS_ALCOOL' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE wdparse_import.nombre(s."IDCOMPTEURS_ALCOOL") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."COMPTEURS_ALCOOL" c WHERE wdparse_import.nombre(c."IDCOMPTEURS_ALCOOL") = wdparse_import.nombre(s."IDCOMPTEURS_ALCOOL"))) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'IDFOURNISSEURS' AS colonne, 'lien orphelin vers FOURNISSEURS.IDFOURNISSEURS' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE wdparse_import.nombre(s."IDFOURNISSEURS") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."FOURNISSEURS" c WHERE wdparse_import.nombre(c."IDFOURNISSEURS") = wdparse_import.nombre(s."IDFOURNISSEURS"))) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'IDSITES_DISTILLERIES_EXTERNE' AS colonne, 'lien orphelin vers SITES_DISTILLERIES.IDSITES_DISTILLERIES' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE wdparse_import.nombre(s."IDSITES_DISTILLERIES_EXTERNE") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."SITES_DISTILLERIES" c WHERE wdparse_import.nombre(c."IDSITES_DISTILLERIES") = wdparse_import.nombre(s."IDSITES_DISTILLERIES_EXTERNE"))) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'IDSOUS_ENTREPOSITAIRES_EXTERNE' AS colonne, 'lien orphelin vers SOUS_ENTREPOSITAIRES.IDSOUS_ENTREPOSITAIRES' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE wdparse_import.nombre(s."IDSOUS_ENTREPOSITAIRES_EXTERNE") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."SOUS_ENTREPOSITAIRES" c WHERE wdparse_import.nombre(c."IDSOUS_ENTREPOSITAIRES") = wdparse_import.nombre(s."IDSOUS_ENTREPOSITAIRES_EXTERNE"))) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'IDCLIENTS' AS colonne, 'lien orphelin vers CLIENTS.IDCLIENTS' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE wdparse_import.nombre(s."IDCLIENTS") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."CLIENTS" c WHERE wdparse_import.nombre(c."IDCLIENTS") = wdparse_import.nombre(s."IDCLIENTS"))) AS anomalies
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'IDTRANSPORTEURS' AS colonne, 'lien orphelin vers TRANSPORTEURS.IDTRANSPORTEURS' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s WHERE wdparse_import.nombre(s."IDTRANSPORTEURS") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."TRANSPORTEURS" c WHERE wdparse_import.nombre(c."IDTRANSPORTEURS") = wdparse_import.nombre(s."IDTRANSPORTEURS"))) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES' AS table_hfsql, 'IDOPERATIONS_ENTETES' AS colonne, 'lien orphelin vers OPERATIONS_ENTETES_SUPPRIMEES.IDOPERATIONS_ENTETES' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s WHERE wdparse_import.nombre(s."IDOPERATIONS_ENTETES") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" c WHERE wdparse_import.nombre(c."IDOPERATIONS_ENTETES") = wdparse_import.nombre(s."IDOPERATIONS_ENTETES"))) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES' AS table_hfsql, 'IDPRODUITS' AS colonne, 'lien orphelin vers PRODUITS.IDPRODUITS' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s WHERE wdparse_import.nombre(s."IDPRODUITS") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."PRODUITS" c WHERE wdparse_import.nombre(c."IDPRODUITS") = wdparse_import.nombre(s."IDPRODUITS"))) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES' AS table_hfsql, 'IDPRODUITS_DOUANES' AS colonne, 'lien orphelin vers PRODUITS_DOUANES.IDPRODUITS_DOUANES' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s WHERE wdparse_import.nombre(s."IDPRODUITS_DOUANES") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."PRODUITS_DOUANES" c WHERE wdparse_import.nombre(c."IDPRODUITS_DOUANES") = wdparse_import.nombre(s."IDPRODUITS_DOUANES"))) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES' AS table_hfsql, 'IDTYPES_DROITS' AS colonne, 'lien orphelin vers TYPES_DROITS.IDTYPES_DROITS' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s WHERE wdparse_import.nombre(s."IDTYPES_DROITS") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."TYPES_DROITS" c WHERE wdparse_import.nombre(c."IDTYPES_DROITS") = wdparse_import.nombre(s."IDTYPES_DROITS"))) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES' AS table_hfsql, 'IDFAMILLES_PRODUITS_DOUANES' AS colonne, 'lien orphelin vers FAMILLES_PRODUITS_DOUANES.IDFAMILLES_PRODUITS_DOUANES' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s WHERE wdparse_import.nombre(s."IDFAMILLES_PRODUITS_DOUANES") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."FAMILLES_PRODUITS_DOUANES" c WHERE wdparse_import.nombre(c."IDFAMILLES_PRODUITS_DOUANES") = wdparse_import.nombre(s."IDFAMILLES_PRODUITS_DOUANES"))) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES' AS table_hfsql, 'IDUNITES_STOCKAGES_1' AS colonne, 'lien orphelin vers UNITES_STOCKAGES.IDUNITES_STOCKAGES' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s WHERE wdparse_import.nombre(s."IDUNITES_STOCKAGES_1") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."UNITES_STOCKAGES" c WHERE wdparse_import.nombre(c."IDUNITES_STOCKAGES") = wdparse_import.nombre(s."IDUNITES_STOCKAGES_1"))) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES' AS table_hfsql, 'IDUNITES_STOCKAGES_2' AS colonne, 'lien orphelin vers UNITES_STOCKAGES.IDUNITES_STOCKAGES' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s WHERE wdparse_import.nombre(s."IDUNITES_STOCKAGES_2") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."UNITES_STOCKAGES" c WHERE wdparse_import.nombre(c."IDUNITES_STOCKAGES") = wdparse_import.nombre(s."IDUNITES_STOCKAGES_2"))) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES' AS table_hfsql, 'IDFAMILLES_PRODUITS' AS colonne, 'lien orphelin vers FAMILLES_PRODUITS.IDFAMILLES_PRODUITS' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s WHERE wdparse_import.nombre(s."IDFAMILLES_PRODUITS") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."FAMILLES_PRODUITS" c WHERE wdparse_import.nombre(c."IDFAMILLES_PRODUITS") = wdparse_import.nombre(s."IDFAMILLES_PRODUITS"))) AS anomalies
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES' AS table_hfsql, 'IDCUVES' AS colonne, 'lien orphelin vers CUVES.IDCUVES' AS controle, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s WHERE wdparse_import.nombre(s."IDCUVES") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."CUVES" c WHERE wdparse_import.nombre(c."IDCUVES") = wdparse_import.nombre(s."IDCUVES"))) AS anomalies
UNION ALL
SELECT 'DRM_COMPTEURS_ALCOOL_MENSUEL' AS table_hfsql, 'IDSITES_DISTILLERIES' AS colonne, 'lien orphelin vers SITES_DISTILLERIES.IDSITES_DISTILLERIES' AS controle, (SELECT count(*) FROM wdparse_import."DRM_COMPTEURS_ALCOOL_MENSUEL" s WHERE wdparse_import.nombre(s."IDSITES_DISTILLERIES") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."SITES_DISTILLERIES" c WHERE wdparse_import.nombre(c."IDSITES_DISTILLERIES") = wdparse_import.nombre(s."IDSITES_DISTILLERIES"))) AS anomalies
UNION ALL
SELECT 'DRM_COMPTEURS_ALCOOL_MENSUEL' AS table_hfsql, 'IDCOMPTEURS_ALCOOL' AS colonne, 'lien orphelin vers COMPTEURS_ALCOOL.IDCOMPTEURS_ALCOOL' AS controle, (SELECT count(*) FROM wdparse_import."DRM_COMPTEURS_ALCOOL_MENSUEL" s WHERE wdparse_import.nombre(s."IDCOMPTEURS_ALCOOL") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."COMPTEURS_ALCOOL" c WHERE wdparse_import.nombre(c."IDCOMPTEURS_ALCOOL") = wdparse_import.nombre(s."IDCOMPTEURS_ALCOOL"))) AS anomalies
UNION ALL
SELECT 'HISTO_BONIFICATION' AS table_hfsql, 'IDAPPORTS' AS colonne, 'lien orphelin vers APPORTS.IDAPPORTS' AS controle, (SELECT count(*) FROM wdparse_import."HISTO_BONIFICATION" s WHERE wdparse_import.nombre(s."IDAPPORTS") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."APPORTS" c WHERE wdparse_import.nombre(c."IDAPPORTS") = wdparse_import.nombre(s."IDAPPORTS"))) AS anomalies
UNION ALL
SELECT 'HISTO_BONIFICATION' AS table_hfsql, 'IDHISTO_BONIFICATION_PRECEDENTE' AS colonne, 'lien orphelin vers HISTO_BONIFICATION.IDHISTO_BONIFICATION' AS controle, (SELECT count(*) FROM wdparse_import."HISTO_BONIFICATION" s WHERE wdparse_import.nombre(s."IDHISTO_BONIFICATION_PRECEDENTE") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."HISTO_BONIFICATION" c WHERE wdparse_import.nombre(c."IDHISTO_BONIFICATION") = wdparse_import.nombre(s."IDHISTO_BONIFICATION_PRECEDENTE"))) AS anomalies
UNION ALL
SELECT 'HISTO_BONIFICATION' AS table_hfsql, 'IDHISTO_BONIFICATION_SUIVANTE' AS colonne, 'lien orphelin vers HISTO_BONIFICATION.IDHISTO_BONIFICATION' AS controle, (SELECT count(*) FROM wdparse_import."HISTO_BONIFICATION" s WHERE wdparse_import.nombre(s."IDHISTO_BONIFICATION_SUIVANTE") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."HISTO_BONIFICATION" c WHERE wdparse_import.nombre(c."IDHISTO_BONIFICATION") = wdparse_import.nombre(s."IDHISTO_BONIFICATION_SUIVANTE"))) AS anomalies
UNION ALL
SELECT 'BON_LIVRAISON' AS table_hfsql, 'IDAPPORTEURS' AS colonne, 'lien orphelin vers APPORTEURS.IDAPPORTEURS' AS controle, (SELECT count(*) FROM wdparse_import."BON_LIVRAISON" s WHERE wdparse_import.nombre(s."IDAPPORTEURS") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."APPORTEURS" c WHERE wdparse_import.nombre(c."IDAPPORTEURS") = wdparse_import.nombre(s."IDAPPORTEURS"))) AS anomalies
UNION ALL
SELECT 'BON_LIVRAISON' AS table_hfsql, 'IDTRANSPORTEURS' AS colonne, 'lien orphelin vers TRANSPORTEURS.IDTRANSPORTEURS' AS controle, (SELECT count(*) FROM wdparse_import."BON_LIVRAISON" s WHERE wdparse_import.nombre(s."IDTRANSPORTEURS") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."TRANSPORTEURS" c WHERE wdparse_import.nombre(c."IDTRANSPORTEURS") = wdparse_import.nombre(s."IDTRANSPORTEURS"))) AS anomalies
UNION ALL
SELECT 'BON_LIVRAISON' AS table_hfsql, 'IDPRODUITS' AS colonne, 'lien orphelin vers PRODUITS.IDPRODUITS' AS controle, (SELECT count(*) FROM wdparse_import."BON_LIVRAISON" s WHERE wdparse_import.nombre(s."IDPRODUITS") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."PRODUITS" c WHERE wdparse_import.nombre(c."IDPRODUITS") = wdparse_import.nombre(s."IDPRODUITS"))) AS anomalies
UNION ALL
SELECT 'BON_LIVRAISON' AS table_hfsql, 'IDSITES_DISTILLERIES' AS colonne, 'lien orphelin vers SITES_DISTILLERIES.IDSITES_DISTILLERIES' AS controle, (SELECT count(*) FROM wdparse_import."BON_LIVRAISON" s WHERE wdparse_import.nombre(s."IDSITES_DISTILLERIES") <> 0 AND NOT EXISTS (SELECT 1 FROM wdparse_import."SITES_DISTILLERIES" c WHERE wdparse_import.nombre(c."IDSITES_DISTILLERIES") = wdparse_import.nombre(s."IDSITES_DISTILLERIES"))) AS anomalies
) v
WHERE anomalies > 0
ORDER BY table_hfsql, colonne, controle;

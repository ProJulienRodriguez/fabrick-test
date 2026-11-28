-- Généré par wdparse : reprise des données HFSQL dans PostgreSQL (à relire par un expert).
\set ON_ERROR_STOP on
-- Contrôles après transfert : lignes et sommes des montants, source (CSV) contre cible.
-- Un montant vide d'une rubrique obligatoire compte pour sa valeur par défaut, comme au transfert.
-- Toute ligne « ÉCART » est à expliquer avant de valider la reprise.

SELECT table_hfsql, mesure, source, cible,
       CASE WHEN source IS NOT DISTINCT FROM cible THEN 'ok' ELSE 'ÉCART' END AS statut
FROM (
SELECT 'SYS_CompteurJDB' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."SYS_CompteurJDB")::numeric AS source, (SELECT count(*) FROM "SYS_CompteurJDB")::numeric AS cible
UNION ALL
SELECT 'JOURNAL_DE_BORD' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."JOURNAL_DE_BORD")::numeric AS source, (SELECT count(*) FROM "JOURNAL_DE_BORD")::numeric AS cible
UNION ALL
SELECT 'JOURNAL_DE_BORD', 'somme NumAction', (SELECT sum(wdparse_import.nombre(s."NumAction")) FROM wdparse_import."JOURNAL_DE_BORD" s), (SELECT sum("NumAction")::numeric FROM "JOURNAL_DE_BORD")
UNION ALL
SELECT 'SYS_PARAMS_VALEURS' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."SYS_PARAMS_VALEURS")::numeric AS source, (SELECT count(*) FROM "SYS_PARAMS_VALEURS")::numeric AS cible
UNION ALL
SELECT 'SYS_PARAMS_DEFINITIONS' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."SYS_PARAMS_DEFINITIONS")::numeric AS source, (SELECT count(*) FROM "SYS_PARAMS_DEFINITIONS")::numeric AS cible
UNION ALL
SELECT 'SYS_CHAMPS_COMPLEMENTS_DEFINITION' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."SYS_CHAMPS_COMPLEMENTS_DEFINITION")::numeric AS source, (SELECT count(*) FROM "SYS_CHAMPS_COMPLEMENTS_DEFINITION")::numeric AS cible
UNION ALL
SELECT 'SYS_CHAMPS_COMPLEMENTS_VALEURS' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."SYS_CHAMPS_COMPLEMENTS_VALEURS")::numeric AS source, (SELECT count(*) FROM "SYS_CHAMPS_COMPLEMENTS_VALEURS")::numeric AS cible
UNION ALL
SELECT 'SYS_Parametres_Affichages' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."SYS_Parametres_Affichages")::numeric AS source, (SELECT count(*) FROM "SYS_Parametres_Affichages")::numeric AS cible
UNION ALL
SELECT 'SYS_PARAMETRES_AFFICHAGES_PRE_FILTRES' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."SYS_PARAMETRES_AFFICHAGES_PRE_FILTRES")::numeric AS source, (SELECT count(*) FROM "SYS_PARAMETRES_AFFICHAGES_PRE_FILTRES")::numeric AS cible
UNION ALL
SELECT 'SYS_Parametres_Affichages_Defaut' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."SYS_Parametres_Affichages_Defaut")::numeric AS source, (SELECT count(*) FROM "SYS_Parametres_Affichages_Defaut")::numeric AS cible
UNION ALL
SELECT 'Pieces_Jointes' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."Pieces_Jointes")::numeric AS source, (SELECT count(*) FROM "Pieces_Jointes")::numeric AS cible
UNION ALL
SELECT 'SYS_Parametres_Version' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."SYS_Parametres_Version")::numeric AS source, (SELECT count(*) FROM "SYS_Parametres_Version")::numeric AS cible
UNION ALL
SELECT 'GESTION_GROUPES_UTILISATEURS' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."GESTION_GROUPES_UTILISATEURS")::numeric AS source, (SELECT count(*) FROM "GESTION_GROUPES_UTILISATEURS")::numeric AS cible
UNION ALL
SELECT 'SOCIETE' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."SOCIETE")::numeric AS source, (SELECT count(*) FROM "SOCIETE")::numeric AS cible
UNION ALL
SELECT 'ZCODESPOSTAUX' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."ZCODESPOSTAUX")::numeric AS source, (SELECT count(*) FROM "ZCODESPOSTAUX")::numeric AS cible
UNION ALL
SELECT 'LIEN_INTERNET' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."LIEN_INTERNET")::numeric AS source, (SELECT count(*) FROM "LIEN_INTERNET")::numeric AS cible
UNION ALL
SELECT 'SITES_DISTILLERIES' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."SITES_DISTILLERIES")::numeric AS source, (SELECT count(*) FROM "SITES_DISTILLERIES")::numeric AS cible
UNION ALL
SELECT 'SOUS_ENTREPOSITAIRES' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."SOUS_ENTREPOSITAIRES")::numeric AS source, (SELECT count(*) FROM "SOUS_ENTREPOSITAIRES")::numeric AS cible
UNION ALL
SELECT 'TYPES_DROITS' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."TYPES_DROITS")::numeric AS source, (SELECT count(*) FROM "TYPES_DROITS")::numeric AS cible
UNION ALL
SELECT 'TYPES_DROITS', 'somme DROIT_CIRCULATION', (SELECT sum(wdparse_import.nombre(s."DROIT_CIRCULATION")) FROM wdparse_import."TYPES_DROITS" s), (SELECT sum("DROIT_CIRCULATION")::numeric FROM "TYPES_DROITS")
UNION ALL
SELECT 'TYPES_DROITS', 'somme DROIT_SECU', (SELECT sum(wdparse_import.nombre(s."DROIT_SECU")) FROM wdparse_import."TYPES_DROITS" s), (SELECT sum("DROIT_SECU")::numeric FROM "TYPES_DROITS")
UNION ALL
SELECT 'PRODUITS_DOUANES' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."PRODUITS_DOUANES")::numeric AS source, (SELECT count(*) FROM "PRODUITS_DOUANES")::numeric AS cible
UNION ALL
SELECT 'PRODUITS_DOUANES', 'somme DEGRE', (SELECT sum(wdparse_import.nombre(s."DEGRE")) FROM wdparse_import."PRODUITS_DOUANES" s), (SELECT sum("DEGRE")::numeric FROM "PRODUITS_DOUANES")
UNION ALL
SELECT 'FAMILLES_PRODUITS' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."FAMILLES_PRODUITS")::numeric AS source, (SELECT count(*) FROM "FAMILLES_PRODUITS")::numeric AS cible
UNION ALL
SELECT 'UNITES_STOCKAGES' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."UNITES_STOCKAGES")::numeric AS source, (SELECT count(*) FROM "UNITES_STOCKAGES")::numeric AS cible
UNION ALL
SELECT 'PRODUITS' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."PRODUITS")::numeric AS source, (SELECT count(*) FROM "PRODUITS")::numeric AS cible
UNION ALL
SELECT 'PRODUITS', 'somme CAPACITE_BOUTEILLE', (SELECT sum(wdparse_import.nombre(s."CAPACITE_BOUTEILLE")) FROM wdparse_import."PRODUITS" s), (SELECT sum("CAPACITE_BOUTEILLE")::numeric FROM "PRODUITS")
UNION ALL
SELECT 'PRODUITS', 'somme DEGRE_MIN', (SELECT sum(wdparse_import.nombre(s."DEGRE_MIN")) FROM wdparse_import."PRODUITS" s), (SELECT sum("DEGRE_MIN")::numeric FROM "PRODUITS")
UNION ALL
SELECT 'PRODUITS', 'somme DEGRE_MAX', (SELECT sum(wdparse_import.nombre(s."DEGRE_MAX")) FROM wdparse_import."PRODUITS" s), (SELECT sum("DEGRE_MAX")::numeric FROM "PRODUITS")
UNION ALL
SELECT 'PRODUITS', 'somme DEGRE_BOUTEILLE', (SELECT sum(wdparse_import.nombre(s."DEGRE_BOUTEILLE")) FROM wdparse_import."PRODUITS" s), (SELECT sum("DEGRE_BOUTEILLE")::numeric FROM "PRODUITS")
UNION ALL
SELECT 'PRODUITS', 'somme POIDSBRUT', (SELECT sum(wdparse_import.nombre(s."POIDSBRUT")) FROM wdparse_import."PRODUITS" s), (SELECT sum("POIDSBRUT")::numeric FROM "PRODUITS")
UNION ALL
SELECT 'PRODUITS', 'somme POIDSNET', (SELECT sum(wdparse_import.nombre(s."POIDSNET")) FROM wdparse_import."PRODUITS" s), (SELECT sum("POIDSNET")::numeric FROM "PRODUITS")
UNION ALL
SELECT 'COMPTEURS_ALCOOL' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."COMPTEURS_ALCOOL")::numeric AS source, (SELECT count(*) FROM "COMPTEURS_ALCOOL")::numeric AS cible
UNION ALL
SELECT 'COMPTEURS_ALCOOL', 'somme INDEX_VOLUME', (SELECT sum(wdparse_import.nombre(s."INDEX_VOLUME")) FROM wdparse_import."COMPTEURS_ALCOOL" s), (SELECT sum("INDEX_VOLUME")::numeric FROM "COMPTEURS_ALCOOL")
UNION ALL
SELECT 'COMPTEURS_ALCOOL', 'somme INDEX_ALCOOL', (SELECT sum(wdparse_import.nombre(s."INDEX_ALCOOL")) FROM wdparse_import."COMPTEURS_ALCOOL" s), (SELECT sum("INDEX_ALCOOL")::numeric FROM "COMPTEURS_ALCOOL")
UNION ALL
SELECT 'COMPTEURS_ALCOOL', 'somme PRCT_FREINTE', (SELECT sum(wdparse_import.nombre(s."PRCT_FREINTE")) FROM wdparse_import."COMPTEURS_ALCOOL" s), (SELECT sum("PRCT_FREINTE")::numeric FROM "COMPTEURS_ALCOOL")
UNION ALL
SELECT 'OPERATIONS_ENTETES' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES")::numeric AS source, (SELECT count(*) FROM "OPERATIONS_ENTETES")::numeric AS cible
UNION ALL
SELECT 'OPERATIONS_ENTETES', 'somme INDEX_VOLUME_AVANT', (SELECT sum(wdparse_import.nombre(s."INDEX_VOLUME_AVANT")) FROM wdparse_import."OPERATIONS_ENTETES" s), (SELECT sum("INDEX_VOLUME_AVANT")::numeric FROM "OPERATIONS_ENTETES")
UNION ALL
SELECT 'OPERATIONS_ENTETES', 'somme INDEX_VOLUME_APRES', (SELECT sum(wdparse_import.nombre(s."INDEX_VOLUME_APRES")) FROM wdparse_import."OPERATIONS_ENTETES" s), (SELECT sum("INDEX_VOLUME_APRES")::numeric FROM "OPERATIONS_ENTETES")
UNION ALL
SELECT 'OPERATIONS_ENTETES', 'somme INDEX_ALCOOL_AVANT', (SELECT sum(wdparse_import.nombre(s."INDEX_ALCOOL_AVANT")) FROM wdparse_import."OPERATIONS_ENTETES" s), (SELECT sum("INDEX_ALCOOL_AVANT")::numeric FROM "OPERATIONS_ENTETES")
UNION ALL
SELECT 'OPERATIONS_ENTETES', 'somme INDEX_ALCOOL_APRES', (SELECT sum(wdparse_import.nombre(s."INDEX_ALCOOL_APRES")) FROM wdparse_import."OPERATIONS_ENTETES" s), (SELECT sum("INDEX_ALCOOL_APRES")::numeric FROM "OPERATIONS_ENTETES")
UNION ALL
SELECT 'APPORTEURS' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."APPORTEURS")::numeric AS source, (SELECT count(*) FROM "APPORTEURS")::numeric AS cible
UNION ALL
SELECT 'FOURNISSEURS' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."FOURNISSEURS")::numeric AS source, (SELECT count(*) FROM "FOURNISSEURS")::numeric AS cible
UNION ALL
SELECT 'STOCKS_PRODUITS' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."STOCKS_PRODUITS")::numeric AS source, (SELECT count(*) FROM "STOCKS_PRODUITS")::numeric AS cible
UNION ALL
SELECT 'STOCKS_PRODUITS', 'somme QTE', (SELECT sum(wdparse_import.nombre(s."QTE")) FROM wdparse_import."STOCKS_PRODUITS" s), (SELECT sum("QTE")::numeric FROM "STOCKS_PRODUITS")
UNION ALL
SELECT 'STOCKS_PRODUITS', 'somme QTE_PIQUETTE', (SELECT sum(wdparse_import.nombre(s."QTE_PIQUETTE")) FROM wdparse_import."STOCKS_PRODUITS" s), (SELECT sum("QTE_PIQUETTE")::numeric FROM "STOCKS_PRODUITS")
UNION ALL
SELECT 'STOCKS_PRODUITS', 'somme QTE_ALCOOL', (SELECT sum(wdparse_import.nombre(s."QTE_ALCOOL")) FROM wdparse_import."STOCKS_PRODUITS" s), (SELECT sum("QTE_ALCOOL")::numeric FROM "STOCKS_PRODUITS")
UNION ALL
SELECT 'APPORTS' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."APPORTS")::numeric AS source, (SELECT count(*) FROM "APPORTS")::numeric AS cible
UNION ALL
SELECT 'APPORTS', 'somme VOLUME', (SELECT sum(wdparse_import.nombre(s."VOLUME")) FROM wdparse_import."APPORTS" s), (SELECT sum("VOLUME")::numeric FROM "APPORTS")
UNION ALL
SELECT 'APPORTS', 'somme DEGRE', (SELECT sum(wdparse_import.nombre(s."DEGRE")) FROM wdparse_import."APPORTS" s), (SELECT sum("DEGRE")::numeric FROM "APPORTS")
UNION ALL
SELECT 'APPORTS', 'somme DEGREB', (SELECT sum(wdparse_import.nombre(s."DEGREB")) FROM wdparse_import."APPORTS" s), (SELECT sum("DEGREB")::numeric FROM "APPORTS")
UNION ALL
SELECT 'APPORTS', 'somme DEGREA', (SELECT sum(wdparse_import.nombre(s."DEGREA")) FROM wdparse_import."APPORTS" s), (SELECT sum("DEGREA")::numeric FROM "APPORTS")
UNION ALL
SELECT 'APPORTS', 'somme ALCP', (SELECT sum(wdparse_import.nombre(s."ALCP")) FROM wdparse_import."APPORTS" s), (SELECT sum("ALCP")::numeric FROM "APPORTS")
UNION ALL
SELECT 'APPORTS', 'somme ALCPB', (SELECT sum(wdparse_import.nombre(s."ALCPB")) FROM wdparse_import."APPORTS" s), (SELECT sum("ALCPB")::numeric FROM "APPORTS")
UNION ALL
SELECT 'APPORTS', 'somme ALCRAF', (SELECT sum(wdparse_import.nombre(s."ALCRAF")) FROM wdparse_import."APPORTS" s), (SELECT sum("ALCRAF")::numeric FROM "APPORTS")
UNION ALL
SELECT 'APPORTS', 'somme ALCLAF', (SELECT sum(wdparse_import.nombre(s."ALCLAF")) FROM wdparse_import."APPORTS" s), (SELECT sum("ALCLAF")::numeric FROM "APPORTS")
UNION ALL
SELECT 'APPORTS', 'somme VOLUMEL', (SELECT sum(wdparse_import.nombre(s."VOLUMEL")) FROM wdparse_import."APPORTS" s), (SELECT sum("VOLUMEL")::numeric FROM "APPORTS")
UNION ALL
SELECT 'APPORTS', 'somme VOLUMEV', (SELECT sum(wdparse_import.nombre(s."VOLUMEV")) FROM wdparse_import."APPORTS" s), (SELECT sum("VOLUMEV")::numeric FROM "APPORTS")
UNION ALL
SELECT 'APPORTS', 'somme VOLUMEF', (SELECT sum(wdparse_import.nombre(s."VOLUMEF")) FROM wdparse_import."APPORTS" s), (SELECT sum("VOLUMEF")::numeric FROM "APPORTS")
UNION ALL
SELECT 'APPORTS', 'somme ALCPM', (SELECT sum(wdparse_import.nombre(s."ALCPM")) FROM wdparse_import."APPORTS" s), (SELECT sum("ALCPM")::numeric FROM "APPORTS")
UNION ALL
SELECT 'APPORTS', 'somme ALCPL', (SELECT sum(wdparse_import.nombre(s."ALCPL")) FROM wdparse_import."APPORTS" s), (SELECT sum("ALCPL")::numeric FROM "APPORTS")
UNION ALL
SELECT 'APPORTS', 'somme ALCPV', (SELECT sum(wdparse_import.nombre(s."ALCPV")) FROM wdparse_import."APPORTS" s), (SELECT sum("ALCPV")::numeric FROM "APPORTS")
UNION ALL
SELECT 'APPORTS', 'somme ALCPF', (SELECT sum(wdparse_import.nombre(s."ALCPF")) FROM wdparse_import."APPORTS" s), (SELECT sum("ALCPF")::numeric FROM "APPORTS")
UNION ALL
SELECT 'APPORTS', 'somme ALCPS', (SELECT sum(wdparse_import.nombre(s."ALCPS")) FROM wdparse_import."APPORTS" s), (SELECT sum("ALCPS")::numeric FROM "APPORTS")
UNION ALL
SELECT 'APPORTS', 'somme ALCOOLOBTENU', (SELECT sum(wdparse_import.nombre(s."ALCOOLOBTENU")) FROM wdparse_import."APPORTS" s), (SELECT sum("ALCOOLOBTENU")::numeric FROM "APPORTS")
UNION ALL
SELECT 'APPORTS', 'somme ALCOOLOBTENUHorsTransport', (SELECT sum(wdparse_import.nombre(s."ALCOOLOBTENUHorsTransport")) FROM wdparse_import."APPORTS" s), (SELECT sum("ALCOOLOBTENUHorsTransport")::numeric FROM "APPORTS")
UNION ALL
SELECT 'APPORTS', 'somme DEGREALCOOL_OBTENU', (SELECT sum(wdparse_import.nombre(s."DEGREALCOOL_OBTENU")) FROM wdparse_import."APPORTS" s), (SELECT sum("DEGREALCOOL_OBTENU")::numeric FROM "APPORTS")
UNION ALL
SELECT 'PARTS_TYPES' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."PARTS_TYPES")::numeric AS source, (SELECT count(*) FROM "PARTS_TYPES")::numeric AS cible
UNION ALL
SELECT 'PARTS_TYPES', 'somme PU', (SELECT sum(wdparse_import.nombre(s."PU")) FROM wdparse_import."PARTS_TYPES" s), (SELECT sum("PU")::numeric FROM "PARTS_TYPES")
UNION ALL
SELECT 'PARTS_CODEMVT' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."PARTS_CODEMVT")::numeric AS source, (SELECT count(*) FROM "PARTS_CODEMVT")::numeric AS cible
UNION ALL
SELECT 'PARTS_HISTORIQUE_MVT' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."PARTS_HISTORIQUE_MVT")::numeric AS source, (SELECT count(*) FROM "PARTS_HISTORIQUE_MVT")::numeric AS cible
UNION ALL
SELECT 'PARTS_LIBELLE_MVT' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."PARTS_LIBELLE_MVT")::numeric AS source, (SELECT count(*) FROM "PARTS_LIBELLE_MVT")::numeric AS cible
UNION ALL
SELECT 'VITI_COMMUNES' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."VITI_COMMUNES")::numeric AS source, (SELECT count(*) FROM "VITI_COMMUNES")::numeric AS cible
UNION ALL
SELECT 'VITI_SERVICES' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."VITI_SERVICES")::numeric AS source, (SELECT count(*) FROM "VITI_SERVICES")::numeric AS cible
UNION ALL
SELECT 'VITI_RECETTES_DOUANES' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."VITI_RECETTES_DOUANES")::numeric AS source, (SELECT count(*) FROM "VITI_RECETTES_DOUANES")::numeric AS cible
UNION ALL
SELECT 'TRANSPORTEURS' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."TRANSPORTEURS")::numeric AS source, (SELECT count(*) FROM "TRANSPORTEURS")::numeric AS cible
UNION ALL
SELECT 'MODE_REGLEMENT' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."MODE_REGLEMENT")::numeric AS source, (SELECT count(*) FROM "MODE_REGLEMENT")::numeric AS cible
UNION ALL
SELECT 'SECTEUR' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."SECTEUR")::numeric AS source, (SELECT count(*) FROM "SECTEUR")::numeric AS cible
UNION ALL
SELECT 'CONTACTS' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."CONTACTS")::numeric AS source, (SELECT count(*) FROM "CONTACTS")::numeric AS cible
UNION ALL
SELECT 'CONTACT_FONCTION' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."CONTACT_FONCTION")::numeric AS source, (SELECT count(*) FROM "CONTACT_FONCTION")::numeric AS cible
UNION ALL
SELECT 'DECLARATION_RECOLTE' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."DECLARATION_RECOLTE")::numeric AS source, (SELECT count(*) FROM "DECLARATION_RECOLTE")::numeric AS cible
UNION ALL
SELECT 'DECLARATION_RECOLTE', 'somme VOLUME', (SELECT sum(wdparse_import.nombre(s."VOLUME")) FROM wdparse_import."DECLARATION_RECOLTE" s), (SELECT sum("VOLUME")::numeric FROM "DECLARATION_RECOLTE")
UNION ALL
SELECT 'DECLARATION_RECOLTE', 'somme SURFACE', (SELECT sum(wdparse_import.nombre(s."SURFACE")) FROM wdparse_import."DECLARATION_RECOLTE" s), (SELECT sum("SURFACE")::numeric FROM "DECLARATION_RECOLTE")
UNION ALL
SELECT 'DECLARATION_RECOLTE', 'somme ALCOOL_EN_FRANCHISE', (SELECT sum(wdparse_import.nombre(s."ALCOOL_EN_FRANCHISE")) FROM wdparse_import."DECLARATION_RECOLTE" s), (SELECT sum("ALCOOL_EN_FRANCHISE")::numeric FROM "DECLARATION_RECOLTE")
UNION ALL
SELECT 'DECLARATION_RECOLTE', 'somme RENDEMENT_KG_HL', (SELECT sum(wdparse_import.nombre(s."RENDEMENT_KG_HL")) FROM wdparse_import."DECLARATION_RECOLTE" s), (SELECT sum("RENDEMENT_KG_HL")::numeric FROM "DECLARATION_RECOLTE")
UNION ALL
SELECT 'DECLARATION_RECOLTE', 'somme VOLUME_LIES', (SELECT sum(wdparse_import.nombre(s."VOLUME_LIES")) FROM wdparse_import."DECLARATION_RECOLTE" s), (SELECT sum("VOLUME_LIES")::numeric FROM "DECLARATION_RECOLTE")
UNION ALL
SELECT 'DECLARATION_RECOLTE', 'somme ALCOOL_APPORTE_AILLEURS', (SELECT sum(wdparse_import.nombre(s."ALCOOL_APPORTE_AILLEURS")) FROM wdparse_import."DECLARATION_RECOLTE" s), (SELECT sum("ALCOOL_APPORTE_AILLEURS")::numeric FROM "DECLARATION_RECOLTE")
UNION ALL
SELECT 'DECLARATION_RECOLTE', 'somme DEGRE', (SELECT sum(wdparse_import.nombre(s."DEGRE")) FROM wdparse_import."DECLARATION_RECOLTE" s), (SELECT sum("DEGRE")::numeric FROM "DECLARATION_RECOLTE")
UNION ALL
SELECT 'BASE_PAIEMENT_COLLECTE' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."BASE_PAIEMENT_COLLECTE")::numeric AS source, (SELECT count(*) FROM "BASE_PAIEMENT_COLLECTE")::numeric AS cible
UNION ALL
SELECT 'BASE_PAIEMENT_COLLECTE', 'somme ALCOOL', (SELECT sum(wdparse_import.nombre(s."ALCOOL")) FROM wdparse_import."BASE_PAIEMENT_COLLECTE" s), (SELECT sum("ALCOOL")::numeric FROM "BASE_PAIEMENT_COLLECTE")
UNION ALL
SELECT 'BASE_PAIEMENT_COLLECTE', 'somme TARIF', (SELECT sum(wdparse_import.nombre(s."TARIF")) FROM wdparse_import."BASE_PAIEMENT_COLLECTE" s), (SELECT sum("TARIF")::numeric FROM "BASE_PAIEMENT_COLLECTE")
UNION ALL
SELECT 'BASE_PAIEMENT_COLLECTE', 'somme MONTANT', (SELECT sum(wdparse_import.nombre(s."MONTANT")) FROM wdparse_import."BASE_PAIEMENT_COLLECTE" s), (SELECT sum("MONTANT")::numeric FROM "BASE_PAIEMENT_COLLECTE")
UNION ALL
SELECT 'APPORTEURS_CONTACTS' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."APPORTEURS_CONTACTS")::numeric AS source, (SELECT count(*) FROM "APPORTEURS_CONTACTS")::numeric AS cible
UNION ALL
SELECT 'CCCAVET4' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."CCCAVET4")::numeric AS source, (SELECT count(*) FROM "CCCAVET4")::numeric AS cible
UNION ALL
SELECT 'EMAILING_DETAIL' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."EMAILING_DETAIL")::numeric AS source, (SELECT count(*) FROM "EMAILING_DETAIL")::numeric AS cible
UNION ALL
SELECT 'EMAILING_ENTETE' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."EMAILING_ENTETE")::numeric AS source, (SELECT count(*) FROM "EMAILING_ENTETE")::numeric AS cible
UNION ALL
SELECT 'EMAILING_DETAIL_CONTACTS' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."EMAILING_DETAIL_CONTACTS")::numeric AS source, (SELECT count(*) FROM "EMAILING_DETAIL_CONTACTS")::numeric AS cible
UNION ALL
SELECT 'TYPE_APPORTEUR' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."TYPE_APPORTEUR")::numeric AS source, (SELECT count(*) FROM "TYPE_APPORTEUR")::numeric AS cible
UNION ALL
SELECT 'RACINE_COMPTABLE' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."RACINE_COMPTABLE")::numeric AS source, (SELECT count(*) FROM "RACINE_COMPTABLE")::numeric AS cible
UNION ALL
SELECT 'DISTILLERIE_APPORTEUSE' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."DISTILLERIE_APPORTEUSE")::numeric AS source, (SELECT count(*) FROM "DISTILLERIE_APPORTEUSE")::numeric AS cible
UNION ALL
SELECT 'OPERATIONS_LIGNES' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES")::numeric AS source, (SELECT count(*) FROM "OPERATIONS_LIGNES")::numeric AS cible
UNION ALL
SELECT 'OPERATIONS_LIGNES', 'somme DROIT_CIRCULATION', (SELECT sum(wdparse_import.nombre(s."DROIT_CIRCULATION")) FROM wdparse_import."OPERATIONS_LIGNES" s), (SELECT sum("DROIT_CIRCULATION")::numeric FROM "OPERATIONS_LIGNES")
UNION ALL
SELECT 'OPERATIONS_LIGNES', 'somme DROIT_SECU', (SELECT sum(wdparse_import.nombre(s."DROIT_SECU")) FROM wdparse_import."OPERATIONS_LIGNES" s), (SELECT sum("DROIT_SECU")::numeric FROM "OPERATIONS_LIGNES")
UNION ALL
SELECT 'OPERATIONS_LIGNES', 'somme DEGRE', (SELECT sum(wdparse_import.nombre(s."DEGRE")) FROM wdparse_import."OPERATIONS_LIGNES" s), (SELECT sum("DEGRE")::numeric FROM "OPERATIONS_LIGNES")
UNION ALL
SELECT 'OPERATIONS_LIGNES', 'somme CAPACITE_BOUTEILLE', (SELECT sum(wdparse_import.nombre(s."CAPACITE_BOUTEILLE")) FROM wdparse_import."OPERATIONS_LIGNES" s), (SELECT sum("CAPACITE_BOUTEILLE")::numeric FROM "OPERATIONS_LIGNES")
UNION ALL
SELECT 'OPERATIONS_LIGNES', 'somme QTE_ENTREE', (SELECT sum(wdparse_import.nombre(s."QTE_ENTREE")) FROM wdparse_import."OPERATIONS_LIGNES" s), (SELECT sum("QTE_ENTREE")::numeric FROM "OPERATIONS_LIGNES")
UNION ALL
SELECT 'OPERATIONS_LIGNES', 'somme QTE_PIQUETTE_ENTREE', (SELECT sum(wdparse_import.nombre(s."QTE_PIQUETTE_ENTREE")) FROM wdparse_import."OPERATIONS_LIGNES" s), (SELECT sum("QTE_PIQUETTE_ENTREE")::numeric FROM "OPERATIONS_LIGNES")
UNION ALL
SELECT 'OPERATIONS_LIGNES', 'somme QTE_SORTIE', (SELECT sum(wdparse_import.nombre(s."QTE_SORTIE")) FROM wdparse_import."OPERATIONS_LIGNES" s), (SELECT sum("QTE_SORTIE")::numeric FROM "OPERATIONS_LIGNES")
UNION ALL
SELECT 'OPERATIONS_LIGNES', 'somme QTE_PIQUETTE_SORTIE', (SELECT sum(wdparse_import.nombre(s."QTE_PIQUETTE_SORTIE")) FROM wdparse_import."OPERATIONS_LIGNES" s), (SELECT sum("QTE_PIQUETTE_SORTIE")::numeric FROM "OPERATIONS_LIGNES")
UNION ALL
SELECT 'OPERATIONS_LIGNES', 'somme QTE_CONSTATEE', (SELECT sum(wdparse_import.nombre(s."QTE_CONSTATEE")) FROM wdparse_import."OPERATIONS_LIGNES" s), (SELECT sum("QTE_CONSTATEE")::numeric FROM "OPERATIONS_LIGNES")
UNION ALL
SELECT 'OPERATIONS_LIGNES', 'somme QTE_PIQUETTE_CONSTATEE', (SELECT sum(wdparse_import.nombre(s."QTE_PIQUETTE_CONSTATEE")) FROM wdparse_import."OPERATIONS_LIGNES" s), (SELECT sum("QTE_PIQUETTE_CONSTATEE")::numeric FROM "OPERATIONS_LIGNES")
UNION ALL
SELECT 'OPERATIONS_LIGNES', 'somme QTE_ALCOOL_ENTREE', (SELECT sum(wdparse_import.nombre(s."QTE_ALCOOL_ENTREE")) FROM wdparse_import."OPERATIONS_LIGNES" s), (SELECT sum("QTE_ALCOOL_ENTREE")::numeric FROM "OPERATIONS_LIGNES")
UNION ALL
SELECT 'OPERATIONS_LIGNES', 'somme QTE_ALCOOL_SORTIE', (SELECT sum(wdparse_import.nombre(s."QTE_ALCOOL_SORTIE")) FROM wdparse_import."OPERATIONS_LIGNES" s), (SELECT sum("QTE_ALCOOL_SORTIE")::numeric FROM "OPERATIONS_LIGNES")
UNION ALL
SELECT 'OPERATIONS_LIGNES', 'somme QTE_ALCOOL_CONSTATEE', (SELECT sum(wdparse_import.nombre(s."QTE_ALCOOL_CONSTATEE")) FROM wdparse_import."OPERATIONS_LIGNES" s), (SELECT sum("QTE_ALCOOL_CONSTATEE")::numeric FROM "OPERATIONS_LIGNES")
UNION ALL
SELECT 'OPERATIONS_LIGNES', 'somme VOLUME_ALCOOL', (SELECT sum(wdparse_import.nombre(s."VOLUME_ALCOOL")) FROM wdparse_import."OPERATIONS_LIGNES" s), (SELECT sum("VOLUME_ALCOOL")::numeric FROM "OPERATIONS_LIGNES")
UNION ALL
SELECT 'OPERATIONS_LIGNES', 'somme VOLUME', (SELECT sum(wdparse_import.nombre(s."VOLUME")) FROM wdparse_import."OPERATIONS_LIGNES" s), (SELECT sum("VOLUME")::numeric FROM "OPERATIONS_LIGNES")
UNION ALL
SELECT 'CAMPAGNES' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."CAMPAGNES")::numeric AS source, (SELECT count(*) FROM "CAMPAGNES")::numeric AS cible
UNION ALL
SELECT 'COMPTEURS' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."COMPTEURS")::numeric AS source, (SELECT count(*) FROM "COMPTEURS")::numeric AS cible
UNION ALL
SELECT 'COMPTEURS', 'somme COMPTEUR_OPERATION', (SELECT sum(wdparse_import.nombre(s."COMPTEUR_OPERATION")) FROM wdparse_import."COMPTEURS" s), (SELECT sum("COMPTEUR_OPERATION")::numeric FROM "COMPTEURS")
UNION ALL
SELECT 'COMPTEURS', 'somme COMPTEUR_REPARTITIONS_APPORTS', (SELECT sum(wdparse_import.nombre(s."COMPTEUR_REPARTITIONS_APPORTS")) FROM wdparse_import."COMPTEURS" s), (SELECT sum("COMPTEUR_REPARTITIONS_APPORTS")::numeric FROM "COMPTEURS")
UNION ALL
SELECT 'COMPTEURS', 'somme COMPTEUR_PREFACTURES_COLLECTES', (SELECT sum(wdparse_import.nombre(s."COMPTEUR_PREFACTURES_COLLECTES")) FROM wdparse_import."COMPTEURS" s), (SELECT sum("COMPTEUR_PREFACTURES_COLLECTES")::numeric FROM "COMPTEURS")
UNION ALL
SELECT 'COMPTEURS', 'somme COMPTEUR_PREFACTURES_APPORTS', (SELECT sum(wdparse_import.nombre(s."COMPTEUR_PREFACTURES_APPORTS")) FROM wdparse_import."COMPTEURS" s), (SELECT sum("COMPTEUR_PREFACTURES_APPORTS")::numeric FROM "COMPTEURS")
UNION ALL
SELECT 'COMPTEURS', 'somme COMPTEUR_PREFACTURES_MANUELS', (SELECT sum(wdparse_import.nombre(s."COMPTEUR_PREFACTURES_MANUELS")) FROM wdparse_import."COMPTEURS" s), (SELECT sum("COMPTEUR_PREFACTURES_MANUELS")::numeric FROM "COMPTEURS")
UNION ALL
SELECT 'COMPTEURS', 'somme COMPTEUR_FACTURES', (SELECT sum(wdparse_import.nombre(s."COMPTEUR_FACTURES")) FROM wdparse_import."COMPTEURS" s), (SELECT sum("COMPTEUR_FACTURES")::numeric FROM "COMPTEURS")
UNION ALL
SELECT 'COMPTEURS', 'somme COMPTEUR_CPT', (SELECT sum(wdparse_import.nombre(s."COMPTEUR_CPT")) FROM wdparse_import."COMPTEURS" s), (SELECT sum("COMPTEUR_CPT")::numeric FROM "COMPTEURS")
UNION ALL
SELECT 'COMPTEURS', 'somme COMPTEUR_DAE', (SELECT sum(wdparse_import.nombre(s."COMPTEUR_DAE")) FROM wdparse_import."COMPTEURS" s), (SELECT sum("COMPTEUR_DAE")::numeric FROM "COMPTEURS")
UNION ALL
SELECT 'COMPTEURS', 'somme COMPTEUR_DSAE', (SELECT sum(wdparse_import.nombre(s."COMPTEUR_DSAE")) FROM wdparse_import."COMPTEURS" s), (SELECT sum("COMPTEUR_DSAE")::numeric FROM "COMPTEURS")
UNION ALL
SELECT 'COMPTEURS', 'somme COMPTEUR_PREFACTURES_GROUPEMENTS', (SELECT sum(wdparse_import.nombre(s."COMPTEUR_PREFACTURES_GROUPEMENTS")) FROM wdparse_import."COMPTEURS" s), (SELECT sum("COMPTEUR_PREFACTURES_GROUPEMENTS")::numeric FROM "COMPTEURS")
UNION ALL
SELECT 'TYPEVIN' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."TYPEVIN")::numeric AS source, (SELECT count(*) FROM "TYPEVIN")::numeric AS cible
UNION ALL
SELECT 'APPORT_FAMILLE' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."APPORT_FAMILLE")::numeric AS source, (SELECT count(*) FROM "APPORT_FAMILLE")::numeric AS cible
UNION ALL
SELECT 'APPORT_TYPE' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."APPORT_TYPE")::numeric AS source, (SELECT count(*) FROM "APPORT_TYPE")::numeric AS cible
UNION ALL
SELECT 'APPORT_TYPE', 'somme TVP', (SELECT sum(wdparse_import.nombre(s."TVP")) FROM wdparse_import."APPORT_TYPE" s), (SELECT sum("TVP")::numeric FROM "APPORT_TYPE")
UNION ALL
SELECT 'APPORT_TYPE', 'somme TVM', (SELECT sum(wdparse_import.nombre(s."TVM")) FROM wdparse_import."APPORT_TYPE" s), (SELECT sum("TVM")::numeric FROM "APPORT_TYPE")
UNION ALL
SELECT 'APPORT_TYPE', 'somme TDP', (SELECT sum(wdparse_import.nombre(s."TDP")) FROM wdparse_import."APPORT_TYPE" s), (SELECT sum("TDP")::numeric FROM "APPORT_TYPE")
UNION ALL
SELECT 'APPORT_TYPE', 'somme TCLIENTX', (SELECT sum(wdparse_import.nombre(s."TCLIENTX")) FROM wdparse_import."APPORT_TYPE" s), (SELECT sum("TCLIENTX")::numeric FROM "APPORT_TYPE")
UNION ALL
SELECT 'APPORT_TYPE', 'somme TAP', (SELECT sum(wdparse_import.nombre(s."TAP")) FROM wdparse_import."APPORT_TYPE" s), (SELECT sum("TAP")::numeric FROM "APPORT_TYPE")
UNION ALL
SELECT 'APPORT_TYPE', 'somme TAM', (SELECT sum(wdparse_import.nombre(s."TAM")) FROM wdparse_import."APPORT_TYPE" s), (SELECT sum("TAM")::numeric FROM "APPORT_TYPE")
UNION ALL
SELECT 'APPORT_TYPE', 'somme TAUXR', (SELECT sum(wdparse_import.nombre(s."TAUXR")) FROM wdparse_import."APPORT_TYPE" s), (SELECT sum("TAUXR")::numeric FROM "APPORT_TYPE")
UNION ALL
SELECT 'APPORT_TYPE', 'somme TAUXP', (SELECT sum(wdparse_import.nombre(s."TAUXP")) FROM wdparse_import."APPORT_TYPE" s), (SELECT sum("TAUXP")::numeric FROM "APPORT_TYPE")
UNION ALL
SELECT 'CLIENTS' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."CLIENTS")::numeric AS source, (SELECT count(*) FROM "CLIENTS")::numeric AS cible
UNION ALL
SELECT 'TEXTE_COURRIER' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."TEXTE_COURRIER")::numeric AS source, (SELECT count(*) FROM "TEXTE_COURRIER")::numeric AS cible
UNION ALL
SELECT 'FAMILLES_PRODUITS_DOUANES' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."FAMILLES_PRODUITS_DOUANES")::numeric AS source, (SELECT count(*) FROM "FAMILLES_PRODUITS_DOUANES")::numeric AS cible
UNION ALL
SELECT 'CONTRAT' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."CONTRAT")::numeric AS source, (SELECT count(*) FROM "CONTRAT")::numeric AS cible
UNION ALL
SELECT 'CONTRAT', 'somme VOLS', (SELECT sum(CASE WHEN wdparse_import.vide(s."VOLS") THEN 0 ELSE wdparse_import.nombre(s."VOLS") END) FROM wdparse_import."CONTRAT" s), (SELECT sum("VOLS")::numeric FROM "CONTRAT")
UNION ALL
SELECT 'CONTRAT', 'somme DEGS', (SELECT sum(CASE WHEN wdparse_import.vide(s."DEGS") THEN 0 ELSE wdparse_import.nombre(s."DEGS") END) FROM wdparse_import."CONTRAT" s), (SELECT sum("DEGS")::numeric FROM "CONTRAT")
UNION ALL
SELECT 'CONTRAT', 'somme APS', (SELECT sum(CASE WHEN wdparse_import.vide(s."APS") THEN 0 ELSE wdparse_import.nombre(s."APS") END) FROM wdparse_import."CONTRAT" s), (SELECT sum("APS")::numeric FROM "CONTRAT")
UNION ALL
SELECT 'CONTRAT', 'somme VOLE', (SELECT sum(CASE WHEN wdparse_import.vide(s."VOLE") THEN 0 ELSE wdparse_import.nombre(s."VOLE") END) FROM wdparse_import."CONTRAT" s), (SELECT sum("VOLE")::numeric FROM "CONTRAT")
UNION ALL
SELECT 'CONTRAT', 'somme VOLSI', (SELECT sum(CASE WHEN wdparse_import.vide(s."VOLSI") THEN 0 ELSE wdparse_import.nombre(s."VOLSI") END) FROM wdparse_import."CONTRAT" s), (SELECT sum("VOLSI")::numeric FROM "CONTRAT")
UNION ALL
SELECT 'CONTRAT', 'somme DEGSI', (SELECT sum(CASE WHEN wdparse_import.vide(s."DEGSI") THEN 0 ELSE wdparse_import.nombre(s."DEGSI") END) FROM wdparse_import."CONTRAT" s), (SELECT sum("DEGSI")::numeric FROM "CONTRAT")
UNION ALL
SELECT 'CONTRAT', 'somme APSI', (SELECT sum(CASE WHEN wdparse_import.vide(s."APSI") THEN 0 ELSE wdparse_import.nombre(s."APSI") END) FROM wdparse_import."CONTRAT" s), (SELECT sum("APSI")::numeric FROM "CONTRAT")
UNION ALL
SELECT 'ZONE_VITICOLE' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."ZONE_VITICOLE")::numeric AS source, (SELECT count(*) FROM "ZONE_VITICOLE")::numeric AS cible
UNION ALL
SELECT 'SV8_PRODUIT' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."SV8_PRODUIT")::numeric AS source, (SELECT count(*) FROM "SV8_PRODUIT")::numeric AS cible
UNION ALL
SELECT 'SV8_ZONE_VITICOLE_PRODUIT' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."SV8_ZONE_VITICOLE_PRODUIT")::numeric AS source, (SELECT count(*) FROM "SV8_ZONE_VITICOLE_PRODUIT")::numeric AS cible
UNION ALL
SELECT 'SV8_ZONE_VITICOLE_PRODUIT', 'somme TAUX', (SELECT sum(CASE WHEN wdparse_import.vide(s."TAUX") THEN 0 ELSE wdparse_import.nombre(s."TAUX") END) FROM wdparse_import."SV8_ZONE_VITICOLE_PRODUIT" s), (SELECT sum("TAUX")::numeric FROM "SV8_ZONE_VITICOLE_PRODUIT")
UNION ALL
SELECT 'SV8_VOLUME' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."SV8_VOLUME")::numeric AS source, (SELECT count(*) FROM "SV8_VOLUME")::numeric AS cible
UNION ALL
SELECT 'SV8_VOLUME', 'somme HLPRO', (SELECT sum(CASE WHEN wdparse_import.vide(s."HLPRO") THEN 0 ELSE wdparse_import.nombre(s."HLPRO") END) FROM wdparse_import."SV8_VOLUME" s), (SELECT sum("HLPRO")::numeric FROM "SV8_VOLUME")
UNION ALL
SELECT 'SV8_VOLUME', 'somme TAUX', (SELECT sum(CASE WHEN wdparse_import.vide(s."TAUX") THEN 0 ELSE wdparse_import.nombre(s."TAUX") END) FROM wdparse_import."SV8_VOLUME" s), (SELECT sum("TAUX")::numeric FROM "SV8_VOLUME")
UNION ALL
SELECT 'SV8_VOLUME', 'somme ALCLIV', (SELECT sum(CASE WHEN wdparse_import.vide(s."ALCLIV") THEN 0 ELSE wdparse_import.nombre(s."ALCLIV") END) FROM wdparse_import."SV8_VOLUME" s), (SELECT sum("ALCLIV")::numeric FROM "SV8_VOLUME")
UNION ALL
SELECT 'SV8_VOLUME', 'somme HLTOTAUX', (SELECT sum(CASE WHEN wdparse_import.vide(s."HLTOTAUX") THEN 0 ELSE wdparse_import.nombre(s."HLTOTAUX") END) FROM wdparse_import."SV8_VOLUME" s), (SELECT sum("HLTOTAUX")::numeric FROM "SV8_VOLUME")
UNION ALL
SELECT 'APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN")::numeric AS source, (SELECT count(*) FROM "APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN")::numeric AS cible
UNION ALL
SELECT 'APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN', 'somme DEGMAXI', (SELECT sum(wdparse_import.nombre(s."DEGMAXI")) FROM wdparse_import."APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN" s), (SELECT sum("DEGMAXI")::numeric FROM "APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN")
UNION ALL
SELECT 'APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN', 'somme DEGMINI', (SELECT sum(wdparse_import.nombre(s."DEGMINI")) FROM wdparse_import."APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN" s), (SELECT sum("DEGMINI")::numeric FROM "APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN")
UNION ALL
SELECT 'EMAIL_EDITON' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."EMAIL_EDITON")::numeric AS source, (SELECT count(*) FROM "EMAIL_EDITON")::numeric AS cible
UNION ALL
SELECT 'MESSAGESEDITIONS' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."MESSAGESEDITIONS")::numeric AS source, (SELECT count(*) FROM "MESSAGESEDITIONS")::numeric AS cible
UNION ALL
SELECT 'MODELE_IMPORTAPPORT_ENTETE' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."MODELE_IMPORTAPPORT_ENTETE")::numeric AS source, (SELECT count(*) FROM "MODELE_IMPORTAPPORT_ENTETE")::numeric AS cible
UNION ALL
SELECT 'MODELE_IMPORTAPPORT_ENTETE', 'somme CoefPoids', (SELECT sum(wdparse_import.nombre(s."CoefPoids")) FROM wdparse_import."MODELE_IMPORTAPPORT_ENTETE" s), (SELECT sum("CoefPoids")::numeric FROM "MODELE_IMPORTAPPORT_ENTETE")
UNION ALL
SELECT 'MODELE_IMPORTAPPORT_ENTETE', 'somme CoefVolume', (SELECT sum(wdparse_import.nombre(s."CoefVolume")) FROM wdparse_import."MODELE_IMPORTAPPORT_ENTETE" s), (SELECT sum("CoefVolume")::numeric FROM "MODELE_IMPORTAPPORT_ENTETE")
UNION ALL
SELECT 'MODELE_IMPORTAPPORT_DETAIL' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."MODELE_IMPORTAPPORT_DETAIL")::numeric AS source, (SELECT count(*) FROM "MODELE_IMPORTAPPORT_DETAIL")::numeric AS cible
UNION ALL
SELECT 'DEPOTS' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."DEPOTS")::numeric AS source, (SELECT count(*) FROM "DEPOTS")::numeric AS cible
UNION ALL
SELECT 'APPORT_TRANSFERT' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."APPORT_TRANSFERT")::numeric AS source, (SELECT count(*) FROM "APPORT_TRANSFERT")::numeric AS cible
UNION ALL
SELECT 'APPORT_TRANSFERT', 'somme VOLUME', (SELECT sum(wdparse_import.nombre(s."VOLUME")) FROM wdparse_import."APPORT_TRANSFERT" s), (SELECT sum("VOLUME")::numeric FROM "APPORT_TRANSFERT")
UNION ALL
SELECT 'APPORT_TRANSFERT', 'somme DEGRE', (SELECT sum(wdparse_import.nombre(s."DEGRE")) FROM wdparse_import."APPORT_TRANSFERT" s), (SELECT sum("DEGRE")::numeric FROM "APPORT_TRANSFERT")
UNION ALL
SELECT 'APPORT_TRANSFERT', 'somme ALCP', (SELECT sum(wdparse_import.nombre(s."ALCP")) FROM wdparse_import."APPORT_TRANSFERT" s), (SELECT sum("ALCP")::numeric FROM "APPORT_TRANSFERT")
UNION ALL
SELECT 'COURTIERS' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."COURTIERS")::numeric AS source, (SELECT count(*) FROM "COURTIERS")::numeric AS cible
UNION ALL
SELECT 'TVA_TAUX' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."TVA_TAUX")::numeric AS source, (SELECT count(*) FROM "TVA_TAUX")::numeric AS cible
UNION ALL
SELECT 'TVA_TAUX', 'somme TAUX', (SELECT sum(wdparse_import.nombre(s."TAUX")) FROM wdparse_import."TVA_TAUX" s), (SELECT sum("TAUX")::numeric FROM "TVA_TAUX")
UNION ALL
SELECT 'BANQUES' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."BANQUES")::numeric AS source, (SELECT count(*) FROM "BANQUES")::numeric AS cible
UNION ALL
SELECT 'BANQUES', 'somme COMPTEUR_CPT', (SELECT sum(CASE WHEN wdparse_import.vide(s."COMPTEUR_CPT") THEN 0 ELSE wdparse_import.nombre(s."COMPTEUR_CPT") END) FROM wdparse_import."BANQUES" s), (SELECT sum("COMPTEUR_CPT")::numeric FROM "BANQUES")
UNION ALL
SELECT 'FAMILLES_PRODUITS_PAIEMENT' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."FAMILLES_PRODUITS_PAIEMENT")::numeric AS source, (SELECT count(*) FROM "FAMILLES_PRODUITS_PAIEMENT")::numeric AS cible
UNION ALL
SELECT 'PRODUITS_PAIEMENT' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."PRODUITS_PAIEMENT")::numeric AS source, (SELECT count(*) FROM "PRODUITS_PAIEMENT")::numeric AS cible
UNION ALL
SELECT 'PRODUITS_PAIEMENT', 'somme PU', (SELECT sum(wdparse_import.nombre(s."PU")) FROM wdparse_import."PRODUITS_PAIEMENT" s), (SELECT sum("PU")::numeric FROM "PRODUITS_PAIEMENT")
UNION ALL
SELECT 'PREFACTURES_ENTETES' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."PREFACTURES_ENTETES")::numeric AS source, (SELECT count(*) FROM "PREFACTURES_ENTETES")::numeric AS cible
UNION ALL
SELECT 'PREFACTURES_ENTETES', 'somme MONTANT_HT', (SELECT sum(wdparse_import.nombre(s."MONTANT_HT")) FROM wdparse_import."PREFACTURES_ENTETES" s), (SELECT sum("MONTANT_HT")::numeric FROM "PREFACTURES_ENTETES")
UNION ALL
SELECT 'PREFACTURES_ENTETES', 'somme MONTANT_TVA', (SELECT sum(wdparse_import.nombre(s."MONTANT_TVA")) FROM wdparse_import."PREFACTURES_ENTETES" s), (SELECT sum("MONTANT_TVA")::numeric FROM "PREFACTURES_ENTETES")
UNION ALL
SELECT 'PREFACTURES_ENTETES', 'somme MONTANT_TTC', (SELECT sum(wdparse_import.nombre(s."MONTANT_TTC")) FROM wdparse_import."PREFACTURES_ENTETES" s), (SELECT sum("MONTANT_TTC")::numeric FROM "PREFACTURES_ENTETES")
UNION ALL
SELECT 'PREFACTURES_LIGNES' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."PREFACTURES_LIGNES")::numeric AS source, (SELECT count(*) FROM "PREFACTURES_LIGNES")::numeric AS cible
UNION ALL
SELECT 'PREFACTURES_LIGNES', 'somme QTE', (SELECT sum(wdparse_import.nombre(s."QTE")) FROM wdparse_import."PREFACTURES_LIGNES" s), (SELECT sum("QTE")::numeric FROM "PREFACTURES_LIGNES")
UNION ALL
SELECT 'PREFACTURES_LIGNES', 'somme DEGRE', (SELECT sum(wdparse_import.nombre(s."DEGRE")) FROM wdparse_import."PREFACTURES_LIGNES" s), (SELECT sum("DEGRE")::numeric FROM "PREFACTURES_LIGNES")
UNION ALL
SELECT 'PREFACTURES_LIGNES', 'somme ALCP', (SELECT sum(wdparse_import.nombre(s."ALCP")) FROM wdparse_import."PREFACTURES_LIGNES" s), (SELECT sum("ALCP")::numeric FROM "PREFACTURES_LIGNES")
UNION ALL
SELECT 'PREFACTURES_LIGNES', 'somme PU', (SELECT sum(wdparse_import.nombre(s."PU")) FROM wdparse_import."PREFACTURES_LIGNES" s), (SELECT sum("PU")::numeric FROM "PREFACTURES_LIGNES")
UNION ALL
SELECT 'PREFACTURES_LIGNES', 'somme PN', (SELECT sum(wdparse_import.nombre(s."PN")) FROM wdparse_import."PREFACTURES_LIGNES" s), (SELECT sum("PN")::numeric FROM "PREFACTURES_LIGNES")
UNION ALL
SELECT 'PREFACTURES_LIGNES', 'somme TVA_TAUX', (SELECT sum(wdparse_import.nombre(s."TVA_TAUX")) FROM wdparse_import."PREFACTURES_LIGNES" s), (SELECT sum("TVA_TAUX")::numeric FROM "PREFACTURES_LIGNES")
UNION ALL
SELECT 'FACTURES_ENTETES' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."FACTURES_ENTETES")::numeric AS source, (SELECT count(*) FROM "FACTURES_ENTETES")::numeric AS cible
UNION ALL
SELECT 'PREFACTURES_TVA_DETAIL' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."PREFACTURES_TVA_DETAIL")::numeric AS source, (SELECT count(*) FROM "PREFACTURES_TVA_DETAIL")::numeric AS cible
UNION ALL
SELECT 'PREFACTURES_TVA_DETAIL', 'somme MONTANT_HT', (SELECT sum(wdparse_import.nombre(s."MONTANT_HT")) FROM wdparse_import."PREFACTURES_TVA_DETAIL" s), (SELECT sum("MONTANT_HT")::numeric FROM "PREFACTURES_TVA_DETAIL")
UNION ALL
SELECT 'PREFACTURES_TVA_DETAIL', 'somme TVA_TAUX', (SELECT sum(wdparse_import.nombre(s."TVA_TAUX")) FROM wdparse_import."PREFACTURES_TVA_DETAIL" s), (SELECT sum("TVA_TAUX")::numeric FROM "PREFACTURES_TVA_DETAIL")
UNION ALL
SELECT 'PREFACTURES_TVA_DETAIL', 'somme MONTANT_TVA', (SELECT sum(wdparse_import.nombre(s."MONTANT_TVA")) FROM wdparse_import."PREFACTURES_TVA_DETAIL" s), (SELECT sum("MONTANT_TVA")::numeric FROM "PREFACTURES_TVA_DETAIL")
UNION ALL
SELECT 'PREFACTURES_TVA_DETAIL', 'somme MONTANT_TTC', (SELECT sum(wdparse_import.nombre(s."MONTANT_TTC")) FROM wdparse_import."PREFACTURES_TVA_DETAIL" s), (SELECT sum("MONTANT_TTC")::numeric FROM "PREFACTURES_TVA_DETAIL")
UNION ALL
SELECT 'VIREMENTS' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."VIREMENTS")::numeric AS source, (SELECT count(*) FROM "VIREMENTS")::numeric AS cible
UNION ALL
SELECT 'EXPORTS_COMPTABLES' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."EXPORTS_COMPTABLES")::numeric AS source, (SELECT count(*) FROM "EXPORTS_COMPTABLES")::numeric AS cible
UNION ALL
SELECT 'ALCOOL_OBTENU' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."ALCOOL_OBTENU")::numeric AS source, (SELECT count(*) FROM "ALCOOL_OBTENU")::numeric AS cible
UNION ALL
SELECT 'ALCOOL_OBTENU', 'somme HLAlcoolObtenu', (SELECT sum(wdparse_import.nombre(s."HLAlcoolObtenu")) FROM wdparse_import."ALCOOL_OBTENU" s), (SELECT sum("HLAlcoolObtenu")::numeric FROM "ALCOOL_OBTENU")
UNION ALL
SELECT 'ALCOOL_OBTENU', 'somme DegreObtenu', (SELECT sum(wdparse_import.nombre(s."DegreObtenu")) FROM wdparse_import."ALCOOL_OBTENU" s), (SELECT sum("DegreObtenu")::numeric FROM "ALCOOL_OBTENU")
UNION ALL
SELECT 'ALCOOL_OBTENU', 'somme DegréObtenuNonarrondi', (SELECT sum(wdparse_import.nombre(s."DegréObtenuNonarrondi")) FROM wdparse_import."ALCOOL_OBTENU" s), (SELECT sum("DegréObtenuNonarrondi")::numeric FROM "ALCOOL_OBTENU")
UNION ALL
SELECT 'APPORT_TRANSFERT_REPARTITION' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."APPORT_TRANSFERT_REPARTITION")::numeric AS source, (SELECT count(*) FROM "APPORT_TRANSFERT_REPARTITION")::numeric AS cible
UNION ALL
SELECT 'APPORT_TRANSFERT_REPARTITION', 'somme VOLUME', (SELECT sum(wdparse_import.nombre(s."VOLUME")) FROM wdparse_import."APPORT_TRANSFERT_REPARTITION" s), (SELECT sum("VOLUME")::numeric FROM "APPORT_TRANSFERT_REPARTITION")
UNION ALL
SELECT 'APPORT_TRANSFERT_REPARTITION', 'somme ALCP', (SELECT sum(wdparse_import.nombre(s."ALCP")) FROM wdparse_import."APPORT_TRANSFERT_REPARTITION" s), (SELECT sum("ALCP")::numeric FROM "APPORT_TRANSFERT_REPARTITION")
UNION ALL
SELECT 'APPORT_TRANSFERT_REPARTITION', 'somme ALCOOLOBTENU', (SELECT sum(wdparse_import.nombre(s."ALCOOLOBTENU")) FROM wdparse_import."APPORT_TRANSFERT_REPARTITION" s), (SELECT sum("ALCOOLOBTENU")::numeric FROM "APPORT_TRANSFERT_REPARTITION")
UNION ALL
SELECT 'CUVES' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."CUVES")::numeric AS source, (SELECT count(*) FROM "CUVES")::numeric AS cible
UNION ALL
SELECT 'TYPE_ALCOOL' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."TYPE_ALCOOL")::numeric AS source, (SELECT count(*) FROM "TYPE_ALCOOL")::numeric AS cible
UNION ALL
SELECT 'ETAT_FRAGRIMER_ENTETE' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_ENTETE")::numeric AS source, (SELECT count(*) FROM "ETAT_FRAGRIMER_ENTETE")::numeric AS cible
UNION ALL
SELECT 'ETAT_FRAGRIMER_ENTETE', 'somme ALCPAAffecter', (SELECT sum(wdparse_import.nombre(s."ALCPAAffecter")) FROM wdparse_import."ETAT_FRAGRIMER_ENTETE" s), (SELECT sum("ALCPAAffecter")::numeric FROM "ETAT_FRAGRIMER_ENTETE")
UNION ALL
SELECT 'ETAT_FRAGRIMER_ENTETE', 'somme VOLUMEAAffecter', (SELECT sum(wdparse_import.nombre(s."VOLUMEAAffecter")) FROM wdparse_import."ETAT_FRAGRIMER_ENTETE" s), (SELECT sum("VOLUMEAAffecter")::numeric FROM "ETAT_FRAGRIMER_ENTETE")
UNION ALL
SELECT 'ETAT_FRAGRIMER_ENTETE', 'somme CoefObtentionAlcool', (SELECT sum(wdparse_import.nombre(s."CoefObtentionAlcool")) FROM wdparse_import."ETAT_FRAGRIMER_ENTETE" s), (SELECT sum("CoefObtentionAlcool")::numeric FROM "ETAT_FRAGRIMER_ENTETE")
UNION ALL
SELECT 'ETAT_FRAGRIMER_ENTETE', 'somme AlcoolAObtenir', (SELECT sum(wdparse_import.nombre(s."AlcoolAObtenir")) FROM wdparse_import."ETAT_FRAGRIMER_ENTETE" s), (SELECT sum("AlcoolAObtenir")::numeric FROM "ETAT_FRAGRIMER_ENTETE")
UNION ALL
SELECT 'ETAT_FRAGRIMER_ENTETE', 'somme AlcoolLivre', (SELECT sum(wdparse_import.nombre(s."AlcoolLivre")) FROM wdparse_import."ETAT_FRAGRIMER_ENTETE" s), (SELECT sum("AlcoolLivre")::numeric FROM "ETAT_FRAGRIMER_ENTETE")
UNION ALL
SELECT 'ETAT_FRAGRIMER_DETAIL' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_DETAIL")::numeric AS source, (SELECT count(*) FROM "ETAT_FRAGRIMER_DETAIL")::numeric AS cible
UNION ALL
SELECT 'ETAT_FRAGRIMER_DETAIL', 'somme VOLAffecte', (SELECT sum(wdparse_import.nombre(s."VOLAffecte")) FROM wdparse_import."ETAT_FRAGRIMER_DETAIL" s), (SELECT sum("VOLAffecte")::numeric FROM "ETAT_FRAGRIMER_DETAIL")
UNION ALL
SELECT 'ETAT_FRAGRIMER_DETAIL', 'somme ALCPAffecte', (SELECT sum(wdparse_import.nombre(s."ALCPAffecte")) FROM wdparse_import."ETAT_FRAGRIMER_DETAIL" s), (SELECT sum("ALCPAffecte")::numeric FROM "ETAT_FRAGRIMER_DETAIL")
UNION ALL
SELECT 'ETAT_FRAGRIMER_DETAIL', 'somme AlcObtenuAffecte', (SELECT sum(wdparse_import.nombre(s."AlcObtenuAffecte")) FROM wdparse_import."ETAT_FRAGRIMER_DETAIL" s), (SELECT sum("AlcObtenuAffecte")::numeric FROM "ETAT_FRAGRIMER_DETAIL")
UNION ALL
SELECT 'ETAT_FRAGRIMER_DETAIL', 'somme AlcLivre', (SELECT sum(wdparse_import.nombre(s."AlcLivre")) FROM wdparse_import."ETAT_FRAGRIMER_DETAIL" s), (SELECT sum("AlcLivre")::numeric FROM "ETAT_FRAGRIMER_DETAIL")
UNION ALL
SELECT 'ETAT_FRAGRIMER_PRODUITS' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_PRODUITS")::numeric AS source, (SELECT count(*) FROM "ETAT_FRAGRIMER_PRODUITS")::numeric AS cible
UNION ALL
SELECT 'ETAT_FRAGRIMER_APPORTEURS' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_APPORTEURS")::numeric AS source, (SELECT count(*) FROM "ETAT_FRAGRIMER_APPORTEURS")::numeric AS cible
UNION ALL
SELECT 'ETAT_FRAGRIMER_APPORTS' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."ETAT_FRAGRIMER_APPORTS")::numeric AS source, (SELECT count(*) FROM "ETAT_FRAGRIMER_APPORTS")::numeric AS cible
UNION ALL
SELECT 'NOMENCLATURE_CEE' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."NOMENCLATURE_CEE")::numeric AS source, (SELECT count(*) FROM "NOMENCLATURE_CEE")::numeric AS cible
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES")::numeric AS source, (SELECT count(*) FROM "OPERATIONS_ENTETES_SUPPRIMEES")::numeric AS cible
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES', 'somme INDEX_VOLUME_AVANT', (SELECT sum(wdparse_import.nombre(s."INDEX_VOLUME_AVANT")) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s), (SELECT sum("INDEX_VOLUME_AVANT")::numeric FROM "OPERATIONS_ENTETES_SUPPRIMEES")
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES', 'somme INDEX_VOLUME_APRES', (SELECT sum(wdparse_import.nombre(s."INDEX_VOLUME_APRES")) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s), (SELECT sum("INDEX_VOLUME_APRES")::numeric FROM "OPERATIONS_ENTETES_SUPPRIMEES")
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES', 'somme INDEX_ALCOOL_AVANT', (SELECT sum(wdparse_import.nombre(s."INDEX_ALCOOL_AVANT")) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s), (SELECT sum("INDEX_ALCOOL_AVANT")::numeric FROM "OPERATIONS_ENTETES_SUPPRIMEES")
UNION ALL
SELECT 'OPERATIONS_ENTETES_SUPPRIMEES', 'somme INDEX_ALCOOL_APRES', (SELECT sum(wdparse_import.nombre(s."INDEX_ALCOOL_APRES")) FROM wdparse_import."OPERATIONS_ENTETES_SUPPRIMEES" s), (SELECT sum("INDEX_ALCOOL_APRES")::numeric FROM "OPERATIONS_ENTETES_SUPPRIMEES")
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES")::numeric AS source, (SELECT count(*) FROM "OPERATIONS_LIGNES_SUPPRIMEES")::numeric AS cible
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES', 'somme DROIT_CIRCULATION', (SELECT sum(wdparse_import.nombre(s."DROIT_CIRCULATION")) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s), (SELECT sum("DROIT_CIRCULATION")::numeric FROM "OPERATIONS_LIGNES_SUPPRIMEES")
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES', 'somme DROIT_SECU', (SELECT sum(wdparse_import.nombre(s."DROIT_SECU")) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s), (SELECT sum("DROIT_SECU")::numeric FROM "OPERATIONS_LIGNES_SUPPRIMEES")
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES', 'somme DEGRE', (SELECT sum(wdparse_import.nombre(s."DEGRE")) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s), (SELECT sum("DEGRE")::numeric FROM "OPERATIONS_LIGNES_SUPPRIMEES")
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES', 'somme CAPACITE_BOUTEILLE', (SELECT sum(wdparse_import.nombre(s."CAPACITE_BOUTEILLE")) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s), (SELECT sum("CAPACITE_BOUTEILLE")::numeric FROM "OPERATIONS_LIGNES_SUPPRIMEES")
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES', 'somme QTE_ENTREE', (SELECT sum(wdparse_import.nombre(s."QTE_ENTREE")) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s), (SELECT sum("QTE_ENTREE")::numeric FROM "OPERATIONS_LIGNES_SUPPRIMEES")
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES', 'somme QTE_PIQUETTE_ENTREE', (SELECT sum(wdparse_import.nombre(s."QTE_PIQUETTE_ENTREE")) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s), (SELECT sum("QTE_PIQUETTE_ENTREE")::numeric FROM "OPERATIONS_LIGNES_SUPPRIMEES")
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES', 'somme QTE_SORTIE', (SELECT sum(wdparse_import.nombre(s."QTE_SORTIE")) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s), (SELECT sum("QTE_SORTIE")::numeric FROM "OPERATIONS_LIGNES_SUPPRIMEES")
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES', 'somme QTE_PIQUETTE_SORTIE', (SELECT sum(wdparse_import.nombre(s."QTE_PIQUETTE_SORTIE")) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s), (SELECT sum("QTE_PIQUETTE_SORTIE")::numeric FROM "OPERATIONS_LIGNES_SUPPRIMEES")
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES', 'somme QTE_CONSTATEE', (SELECT sum(wdparse_import.nombre(s."QTE_CONSTATEE")) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s), (SELECT sum("QTE_CONSTATEE")::numeric FROM "OPERATIONS_LIGNES_SUPPRIMEES")
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES', 'somme QTE_PIQUETTE_CONSTATEE', (SELECT sum(wdparse_import.nombre(s."QTE_PIQUETTE_CONSTATEE")) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s), (SELECT sum("QTE_PIQUETTE_CONSTATEE")::numeric FROM "OPERATIONS_LIGNES_SUPPRIMEES")
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES', 'somme QTE_ALCOOL_ENTREE', (SELECT sum(wdparse_import.nombre(s."QTE_ALCOOL_ENTREE")) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s), (SELECT sum("QTE_ALCOOL_ENTREE")::numeric FROM "OPERATIONS_LIGNES_SUPPRIMEES")
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES', 'somme QTE_ALCOOL_SORTIE', (SELECT sum(wdparse_import.nombre(s."QTE_ALCOOL_SORTIE")) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s), (SELECT sum("QTE_ALCOOL_SORTIE")::numeric FROM "OPERATIONS_LIGNES_SUPPRIMEES")
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES', 'somme QTE_ALCOOL_CONSTATEE', (SELECT sum(wdparse_import.nombre(s."QTE_ALCOOL_CONSTATEE")) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s), (SELECT sum("QTE_ALCOOL_CONSTATEE")::numeric FROM "OPERATIONS_LIGNES_SUPPRIMEES")
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES', 'somme VOLUME_ALCOOL', (SELECT sum(wdparse_import.nombre(s."VOLUME_ALCOOL")) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s), (SELECT sum("VOLUME_ALCOOL")::numeric FROM "OPERATIONS_LIGNES_SUPPRIMEES")
UNION ALL
SELECT 'OPERATIONS_LIGNES_SUPPRIMEES', 'somme VOLUME', (SELECT sum(wdparse_import.nombre(s."VOLUME")) FROM wdparse_import."OPERATIONS_LIGNES_SUPPRIMEES" s), (SELECT sum("VOLUME")::numeric FROM "OPERATIONS_LIGNES_SUPPRIMEES")
UNION ALL
SELECT 'DRM_COMPTEURS_ALCOOL_MENSUEL' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."DRM_COMPTEURS_ALCOOL_MENSUEL")::numeric AS source, (SELECT count(*) FROM "DRM_COMPTEURS_ALCOOL_MENSUEL")::numeric AS cible
UNION ALL
SELECT 'DRM_COMPTEURS_ALCOOL_MENSUEL', 'somme INDEX_VOLUME', (SELECT sum(wdparse_import.nombre(s."INDEX_VOLUME")) FROM wdparse_import."DRM_COMPTEURS_ALCOOL_MENSUEL" s), (SELECT sum("INDEX_VOLUME")::numeric FROM "DRM_COMPTEURS_ALCOOL_MENSUEL")
UNION ALL
SELECT 'DRM_COMPTEURS_ALCOOL_MENSUEL', 'somme INDEX_ALCOOL', (SELECT sum(wdparse_import.nombre(s."INDEX_ALCOOL")) FROM wdparse_import."DRM_COMPTEURS_ALCOOL_MENSUEL" s), (SELECT sum("INDEX_ALCOOL")::numeric FROM "DRM_COMPTEURS_ALCOOL_MENSUEL")
UNION ALL
SELECT 'HISTO_BONIFICATION' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."HISTO_BONIFICATION")::numeric AS source, (SELECT count(*) FROM "HISTO_BONIFICATION")::numeric AS cible
UNION ALL
SELECT 'HISTO_BONIFICATION', 'somme DegreAvant', (SELECT sum(wdparse_import.nombre(s."DegreAvant")) FROM wdparse_import."HISTO_BONIFICATION" s), (SELECT sum("DegreAvant")::numeric FROM "HISTO_BONIFICATION")
UNION ALL
SELECT 'HISTO_BONIFICATION', 'somme DegreApres', (SELECT sum(wdparse_import.nombre(s."DegreApres")) FROM wdparse_import."HISTO_BONIFICATION" s), (SELECT sum("DegreApres")::numeric FROM "HISTO_BONIFICATION")
UNION ALL
SELECT 'HISTO_BONIFICATION', 'somme ALCPAvant', (SELECT sum(wdparse_import.nombre(s."ALCPAvant")) FROM wdparse_import."HISTO_BONIFICATION" s), (SELECT sum("ALCPAvant")::numeric FROM "HISTO_BONIFICATION")
UNION ALL
SELECT 'HISTO_BONIFICATION', 'somme ALCPApres', (SELECT sum(wdparse_import.nombre(s."ALCPApres")) FROM wdparse_import."HISTO_BONIFICATION" s), (SELECT sum("ALCPApres")::numeric FROM "HISTO_BONIFICATION")
UNION ALL
SELECT 'BON_LIVRAISON' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."BON_LIVRAISON")::numeric AS source, (SELECT count(*) FROM "BON_LIVRAISON")::numeric AS cible
UNION ALL
SELECT 'BON_LIVRAISON', 'somme QUANTITE', (SELECT sum(wdparse_import.nombre(s."QUANTITE")) FROM wdparse_import."BON_LIVRAISON" s), (SELECT sum("QUANTITE")::numeric FROM "BON_LIVRAISON")
UNION ALL
SELECT 'GPU_HistoMdp' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."GPU_HistoMdp")::numeric AS source, (SELECT count(*) FROM "GPU_HistoMdp")::numeric AS cible
UNION ALL
SELECT 'PAYS' AS table_hfsql, 'lignes' AS mesure, (SELECT count(*) FROM wdparse_import."PAYS")::numeric AS source, (SELECT count(*) FROM "PAYS")::numeric AS cible
) v
ORDER BY statut DESC, table_hfsql, mesure;

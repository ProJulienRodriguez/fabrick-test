# Squelette de l'application cible — ClientX

> Squelette généré par wdparse à partir de l'analyse : point de départ de la réécriture, à compléter et à faire relire par un expert. Les règles de gestion de l'application d'origine sont reprises en commentaire, pas traduites.

Application d'origine : application WinDev. Pile retenue (architecture-cible.md) : interface React + TypeScript, services Node.js NestJS (TypeScript), base PostgreSQL, authentification SSO OpenID Connect, hébergement Conteneurs.

## Démarrer

### Avec Docker : base, API et interface

```sh
docker compose up --build   # interface sur http://127.0.0.1:8080 (WEB_PORT pour un autre port), API sous /api
```

La base PostgreSQL 16 est créée au premier démarrage avec `api/database/schema.sql` (tables vides). Elle est gardée dans un volume : `docker compose down -v` l'efface, et le schéma est rechargé au démarrage suivant (à faire après une régénération qui change le schéma).

Le mot de passe de la base (`DB_PASSWORD`, valeur par défaut dans `docker-compose.yml`) est **factice, pour la démonstration** : le changer (fichier `.env` non versionné, ou variable d'environnement) avant tout usage partagé. La base n'est pas exposée hors des conteneurs ; l'interface n'écoute que sur 127.0.0.1.

### Sans Docker

```sh
pnpm install
pnpm --filter api start:dev   # API sur http://127.0.0.1:3000/api (PORT pour un autre port)
pnpm --filter web dev         # interface sur http://127.0.0.1:5173 (API_URL si l'API n'est pas sur le port 3000)
```

Sans `DATABASE_URL`, l'API garde les données en mémoire (perdues à l'arrêt) : le squelette démarre toujours sans base. Sur une base PostgreSQL où `api/database/schema.sql` est chargé :

```sh
DATABASE_URL=postgres://<utilisateur>:<mot de passe>@127.0.0.1:5432/cible pnpm --filter api start:dev
```

## Contenu

- `api/` : NestJS en **architecture hexagonale** (AGENTS.md). Un module par lot de la feuille de route ; dans chacun, une ressource par table : entité du domaine (`domain/`), port de dépôt et service (`application/`), adaptateurs (`infrastructure/persistence/` : `PgXxxRepository` lit et écrit la table PostgreSQL de `api/database/schema.sql` avec les noms d'origine, `InMemoryXxxRepository` garde les lignes en mémoire ; le module choisit selon `DATABASE_URL`), contrôleur mince et schéma Zod (`presentation/`) sur les chemins de `openapi.json`. Une table sans clé primaire se lit et reçoit des lignes, mais ne se modifie ni ne se supprime par l'API (réponse 501). Les règles de gestion relevées sur les écrans qui écrivent une table sont en commentaire dans son service, à traduire en règles pures de `domain/rules/` ; elles lèvent une `BusinessError`, traduite en statut HTTP par le socle (`src/core/`).
- `web/` : React (Vite), en Feature-Sliced Design et hexagonal : `app/` branche les adaptateurs, `pages/<lot>/` porte les écrans, `entities/<table>/` le modèle, le port et l'adaptateur HTTP. Un écran par fenêtre, rangé par lot, avec ses champs, ses actions et sa navigation ; chaque action appelle l'API quand l'écran d'origine écrit une table, et porte en commentaire les règles et effets à reprendre.
- **Harnais anti-dérive** : `harnais/regles.json` (règles, gérées depuis Studio), lint des couches et des frontières, cliquet (`scripts/cliquet.mjs`), hooks des agents (`.claude/`), consignes (`AGENTS.md`, `CLAUDE.md`). `pnpm dod` est la porte unique : rouge = pas d'intégration.
- `chantier/lots.json` : plan de construction (un lot de la feuille de route par module, ses dossiers, ses écrans, ses dépendances), lu par Studio pour enchaîner les agents lot par lot.
- `docker-compose.yml`, `api/Dockerfile`, `web/Dockerfile` : base, API (Node 22) et interface servie par nginx, qui relaie `/api` vers l'API.
- `database/reprise/` : scripts de reprise des données (copie de `../migration/`).

## Reprise des données

> Travailler sur une copie des données, dans un environnement validé par le client. Les exports contiennent des données réelles : `database/exports/` n'est pas versionné.

Les scripts de `database/reprise/` (détail et conversions : `database/reprise/LISEZMOI.md`) se déroulent dans la base du compose, sur des tables vides (`docker compose down -v` puis `docker compose up -d db` pour repartir de zéro) :

1. **Exporter** chaque table en CSV dans `database/exports/` : un fichier `<Table>.csv` par table, UTF-8, ligne d'en-tête avec les noms des colonnes, séparateur `;`.
2. **Préparer et charger** (le dossier `database/` est monté dans le conteneur de la base, en lecture seule) :

```sh
docker compose exec -T -w /database/reprise db psql -U postgres -d cible -f 01-preparation.sql
docker compose exec -T -w /database/reprise db psql -U postgres -d cible -v dossier=/database/exports -f 02-chargement.sql
```

3. **Vérifier** : `docker compose exec -T -w /database/reprise db psql -U postgres -d cible -f 03-verification.sql` liste les anomalies (valeurs illisibles, obligatoires vides, textes trop longs, clés en double, doublons sur les contraintes uniques, liens orphelins) ; corriger l'export puis reprendre à l'étape 2.
4. **Transférer** : `docker compose exec -T -w /database/reprise db psql -U postgres -d cible -f 04-transfert.sql` (une transaction ; les identifiants gardent leur valeur).
5. **Contrôler** : `docker compose exec -T -w /database/reprise db psql -U postgres -d cible -f 05-controles.sql` ; toute ligne « ÉCART » est à expliquer.
6. **Horodatages (facultatif)** : `docker compose exec -T -w /database/reprise db psql -U postgres -d cible -f 06-declencheurs.sql` crée les déclencheurs des rubriques horodatées à chaque modification.

Pour essayer sans données réelles, des CSV fictifs au format attendu : `python3 -I scripts/migration/donnees-fictives.py <sortie>/model.json <sortie>/cible/database/exports` (script du dépôt wdparse).

## Modules

| Module | Ressources (tables) | Écrans |
|---|---|---|
| L0 — Socle (`socle`) | SYS_Parametres_Affichages, SYS_Parametres_Affichages_Defaut, SOCIETE, PREFACTURES_ENTETES, PAYS | FEN_Information, FEN_Reindexe, FEN_jauge, Fen_DetailFeux, Fen_Entree, Fen_Patience, Fen_Principale, Fen_Saisie_Texte, RestaureAffich, WinDevDialogBox, WinDevMessageBox, 1MDP_T0, MAJ, MAJ_ICS, Param_Notif_Windows, Befor_MAJ.WinDevDialogBox, Befor_MAJ.WinDevMessageBox, FI_APropos, Fen_A_Propos, Composant_Champs_Complementaires.WinDevDialogBox, Composant_Champs_Complementaires.WinDevMessageBox, FEN_menu, Composant_DematFacture.fen_jauge, Composant_Jauge.FEN_jauge, FEN_jauge_Libre, Composant_Jauge.WinDevDialogBox, Composant_Jauge.WinDevMessageBox, Composant_JournalDeBord.WinDevDialogBox, Composant_JournalDeBord.WinDevMessageBox, Composant_MAJ_Rapide.WinDevDialogBox, Composant_MAJ_Rapide.WinDevMessageBox, Fen_Progression, Fen_Terminaison, Composant_MAJBASE.WinDevDialogBox, Composant_MAJBASE.WinDevMessageBox, FEN_AfficherMessage, Composant_Modification_Directe.WinDevDialogBox, Composant_Modification_Directe.WinDevMessageBox, Composant_Parametres.WinDevDialogBox, Composant_Parametres.WinDevMessageBox, Composant_Pieces_Jointes.WinDevDialogBox, Composant_Pieces_Jointes.WinDevMessageBox, Fen_Processus, Fen_Parametrage_Export_Edition, Fen_Validation_Admin, Fen_SauvegardeRestauration, Composant_SauvegardeRestauration.WinDevMessageBox, test, Secu_Wait, Secu_SaisieCode, Secu_parametres, Secu_Licence, Composant_Securite.WinDevDialogBox, Composant_Securite.WinDevMessageBox, Injection_XLS, Injection_XLS_2, CodeActivation, Premiere_old, Fen_Sel_Client, Composant_Selection.WinDevDialogBox, Composant_Selection.WinDevMessageBox, FEN_infos, Fen_Diagramme, Fen_EditeurHTML, Fen_EditeurHTML_MAIL, Fen_EditeurImage, Fen_PDF, Fen_Tableur, Fen_TraitementTexte, Fen_Affichage, Fen_Affichage_Champs, Fen_Affichage_Couleurs, Fen_Affichage_Filtres, Fen_Affichage_Hauteurs, Fen_Affichage_Regroupements, Fen_Affichage_Tries, Fen_Table, Fen_Table_Libre, Fen_Table_SQL, Fen_Table_SQL_Libre, Composant_Table.WinDevDialogBox, Composant_Table.WinDevMessageBox, Fen_Connexion, ComposantConnexionMySQL.WinDevDialogBox, ComposantConnexionMySQL.WinDevMessageBox, ComposantDTI.WinDevDialogBox, ComposantDTI.WinDevMessageBox, FEN_EnvoieRapport, FEN_Erreur, FenModif, ComposantUtilisateur.WinDevDialogBox, ComposantUtilisateur.WinDevMessageBox, CIRCUIT_fic, FEN_Corbeille_Numerique, FEN_Explorer, FEN_Liste_doc, FEN_PARAM_UTILISATEURS, FEN_Rechercher, FEN_Scan, FI_TAB_CIRCUIT_DOC, FenCalendrier, Agate.WinDevDialogBox, Agate.WinDevMessageBox, FEN_TraceComposant, select_base |
| L19 — Connexion (`connexion`) | GPU_HistoMdp | FEN_GPU_WD_Login, Fen_Generation_MDP_Utilisateur, Fen_Modif_MDP_DPO, Secu_Connexion, Fen_FicheConnexion, FEN_LogIn |
| L20 — Dialogues communs (`dialogues-communs`) | Pieces_Jointes, APPORTEURS, DECLARATION_RECOLTE, BASE_PAIEMENT_COLLECTE, SV8_VOLUME | FEN_HISTOVERSION, Fen_Selection_AAAAMM, PopupFenMDI, PopupFenModeMDI, Wgt_Bouton, ZI_APPORTEURS_CONTACT, ZI_COLLECTE, ZI_DR_SV8, Composant_Champs_Complementaires.Fen_Calendrier, Composant_Champs_Complementaires.Fen_Choix_Param, Fen_Complements_Saisie, Fen_Complements_Saisie_Selection, FENACHAT_Liste_Fournisseurs, FENACHAT_Popup_CDV_Bannette, FENACHAT_Popup_CDV_Facture, FENANNU_Liste_Adress, FEN_Popup_Combo_Selection_Multiple_jeton, Fen_ResultatSelect, Composant_Parametres.Fen_Calendrier, Fen_Choix_Imprimante, Composant_Parametres.Fen_Choix_Param, Fen_Detail_Param, Fen_Interne_Gestion_Pieces_Jointes, FEN_selection, FI_Selection, Fen_Selection_Tables_Lies, Composant_Selection.Fen_Calendrier, FenCedex, Fen_Popup, Fen_Popup_MultiSel |
| L12 — Utilisateurs et droits (`utilisateurs-et-droits`) | SYS_CompteurJDB, JOURNAL_DE_BORD | FEN_Verrouiller_MDP, FEN_GestionGroupes, FEN_GestionUtilisateurs, FEN_Superviseur, FEN_Utilisateur |
| L13 — Factures d'achat (`factures-d-achat`) | — | FENACHAT_Traitement_Facture, FENBEEFACT_Compte_Tab, FENBEEFACT_Compte_fic |
| L1 — Transferts et livraisons (`transferts-et-livraisons`) | APPORT_TRANSFERT, BON_LIVRAISON | Fen_test, Fiche_BON_LIVRAISON, Fiche_CONTRAT, Fiche_apport_transfert, Table_APPORT_TRANSFERT, Table_BON_LIVRAISON, Table_CONTRAT |
| L2 — Opérations de cave (`operations-de-cave`) | COMPTEURS_ALCOOL, OPERATIONS_ENTETES, STOCKS_PRODUITS, OPERATIONS_LIGNES | Fen_Generation_Operation_Apport_sur_Apport, Fen_Operation_Achat, Fen_Operation_Apport, Fen_Operation_Dilution_Alcoolique, Fen_Operation_Distillation, Fen_Operation_Embouteillage, Fen_Operation_Inventaire, Fen_Operation_Regularisation, Fen_Operation_Relogement_Entree, Fen_Operation_Relogement_Sortie, Fen_Operation_Repasse, Fen_Operation_Vente, Table_OPERATIONS_LIGNES, Table_OPERATIONS_LIGNES_SUPPRIMEES |
| L3 — Déclarations réglementaires (`declarations-reglementaires`) | ETAT_FRAGRIMER_ENTETE, ETAT_FRAGRIMER_DETAIL, ETAT_FRAGRIMER_PRODUITS, ETAT_FRAGRIMER_APPORTEURS, ETAT_FRAGRIMER_APPORTS, DRM_COMPTEURS_ALCOOL_MENSUEL | FEN_DRM_Edition, Fen_DRMDepot, Fen_Export_Sorties, Fiche_ETAT_FRAGRIMER_ENTETE, Table_ETAT_FRAGRIMER_ENTETE, ComposantDTI.Fen_Principale |
| L4 — Paramétrage (`parametrage`) | SYS_CHAMPS_COMPLEMENTS_DEFINITION, CAMPAGNES | Fen_SMTPMDP, Fiche_CAMPAGNES, Fiche_SOCIETE, Table_CAMPAGNES, Fen_Complements, Fen_Liste_Complements, Fen_Liste_Complements_Libre, FEN_ListeJournalDeBord, Fiche_JournalDeBord, Fen_Parametrage |
| L5 — Apporteurs (`apporteurs`) | SOUS_ENTREPOSITAIRES, APPORTEURS_CONTACTS, CCCAVET4 | Fen_SR_Apporteurs, Fiche_APPORTEURS, Fiche_CCCAVET4, Fiche_CONTACTS, Fiche_CONTACT_FONCTION, Fiche_DISTILLERIE_APPORTEUSE, Fiche_SECTEUR, Fiche_SITES_DISTILLERIES, Fiche_TYPE_APPORTEUR, Fiche_VITI_COMMUNES, Fiche_VITI_SERVICES, Fiche_ZONE_VITICOLE, Table_APPORTEURS, Table_CCCAVET4, Table_CONTACTS, Table_CONTACT_FONCTION, Table_DISTILLERIE_APPORTEUSE, Table_SECTEUR, Table_SITES_DISTILLERIES, Table_TYPE_APPORTEUR, Table_VITI_COMMUNES, Table_VITI_SERVICES, Table_ZONE_VITICOLE |
| L6 — Nomenclatures douanières (`nomenclatures-douanieres`) | ZCODESPOSTAUX | Fiche_FAMILLES_PRODUITS_DOUANES, Fiche_NOMENCLATURE_CEE, Fiche_PRODUITS_DOUANES, Fiche_SOUS_ENTREPOSITAIRES, Fiche_Types_Droits, Fiche_VITI_RECETTES_DOUANES, Table_FAMILLES_PRODUITS_DOUANES, Table_NOMENCLATURE_CEE, Table_PRODUITS_DOUANES, Table_SOUS_ENTREPOSITAIRES, Table_TYPES_DROITS, Table_VITI_RECETTES_DOUANES |
| L7 — Tiers et pays (`tiers-et-pays`) | — | Fiche_CLIENTS, Fiche_COURTIERS, Fiche_FOURNISSEURS, Fiche_PAYS, Fiche_TRANSPORTEURS, TABLE_PAYS, Table_CLIENTS, Table_COURTIERS, Table_FOURNISSEURS, Table_TRANSPORTEURS |
| L8 — Facturation et règlements (`facturation-et-reglements`) | BANQUES, FACTURES_ENTETES | Fen_Generation_Prefactures, Fiche_BANQUES, Fiche_BASE_PAIEMENT_COLLECTE, Fiche_EXPORTS_COMPTABLES, Fiche_MODE_REGLEMENT, Fiche_PREFACTURES_ENTETES, Fiche_RACINE_COMPTABLE, Fiche_TVA_TAUX, Fiche_VIREMENTS, TABLE_BASE_PAIEMENT_COLLECTE_SAISIE_MASSE, Table_BANQUES, Table_BASE_PAIEMENT_COLLECTE, Table_EXPORTS_COMPTABLES, Table_MODE_REGLEMENT, Table_PREFACTURES_ENTETES, Table_RACINE_COMPTABLE, Table_TVA_TAUX, Table_VIREMENTS |
| L9 — Courriers et liens (`courriers-et-liens`) | EMAILING_DETAIL, EMAILING_ENTETE, EMAIL_EDITON | FEN_RedactionEMail, FEN_lien_internet, Fiche_EMAILING_ENTETE, Fiche_LIEN_INTERNET, Fiche_TEXTE_COURRIER, Table_EMAILING_ENTETE, Table_LIEN_INTERNET, Table_TEXTE_COURRIER |
| L10 — Déclarations de récolte et SV8 (`declarations-de-recolte-et-sv8`) | ALCOOL_OBTENU, APPORT_TRANSFERT_REPARTITION | FEN_AjustementObtenu_SV8, FEN_ApurSV8_ModifTransfert, Fen_ApurementSV8, Fiche_DECLARATION_RECOLTE, Fiche_SV8_PRODUIT, Fiche_SV8_VOLUME, TABLE_DECLARATION_RECOLTE_SV8_SAISIE_MASSE, Table_DECLARATION_RECOLTE, Table_SV8_PRODUIT, Table_SV8_VOLUME |
| L11 — Parts sociales (`parts-sociales`) | PARTS_HISTORIQUE_MVT | Fen_Parts_Controle_Sur_DR, Fen_Parts_Export_AG, Fiche_PARTS_CODEMVT, Fiche_PARTS_HISTORIQUE_MVT, Fiche_PARTS_LIBELLE_MVT, Fiche_PARTS_TYPES, Table_PARTS_CODEMVT, Table_PARTS_HISTORIQUE_MVT, Table_PARTS_LIBELLE_MVT, Table_PARTS_TYPES |
| L14 — Produits (`produits`) | APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN | Fiche_APPORT_FAMILLE, Fiche_APPORT_TYPE, Fiche_FAMILLES_PRODUITS, Fiche_FAMILLES_PRODUITS_PAIEMENT, Fiche_PRODUITS, Fiche_PRODUITS_PAIEMENT, Fiche_TYPEVIN, Fiche_TYPE_ALCOOL, Table_APPORT_FAMILLE, Table_APPORT_TYPE, Table_FAMILLES_PRODUITS, Table_FAMILLES_PRODUITS_PAIEMENT, Table_PRODUITS, Table_PRODUITS_PAIEMENT, Table_TYPEVIN, Table_TYPE_ALCOOL |
| L15 — Apports (`apports`) | APPORTS, HISTO_BONIFICATION | FENPopup_FiltreApports, FEN_APPLIQUER_BONIF_DEGRE, FEN_CreationApports, FEN_MAJ_ZONEVITICOLE_APPORTS, FEN_RecapApports, Fen_AFFECTATION_DEGRE, Fen_RepartitionCaveGroupement, Fen_SR_Apports, Fiche_APPORTS, Table_APPORTS |
| L16 — Stocks et cuverie (`stocks-et-cuverie`) | SYS_PARAMS_VALEURS | Fen_Recalcul_Stocks, Fiche_COMPTEURS_ALCOOL, Fiche_CUVES, Fiche_DEPOTS, Fiche_UNITES_STOCKAGES, Table_COMPTEURS_ALCOOL, Table_CUVES, Table_DEPOTS, Table_STOCKS_PRODUITS, Table_UNITES_STOCKAGES |
| L17 — Maintenance des données (`maintenance-des-donnees`) | SYS_CHAMPS_COMPLEMENTS_VALEURS | Fen_TransfertBase, Fen_MAJ, Fen_Modification_Directe |
| L18 — Imports de données (`imports-de-donnees`) | SITES_DISTILLERIES, PARTS_TYPES, PARTS_CODEMVT, PARTS_LIBELLE_MVT, VITI_COMMUNES, VITI_SERVICES, VITI_RECETTES_DOUANES, TRANSPORTEURS, MODE_REGLEMENT, SECTEUR, CONTACTS, TYPE_APPORTEUR, RACINE_COMPTABLE, DISTILLERIE_APPORTEUSE, ZONE_VITICOLE, MODELE_IMPORTAPPORT_DETAIL, DEPOTS, COURTIERS | Fen_Import_Apport, Fen_Import_Apporteurs, Fen_Import_Collecte, Fen_Import_Contacts, Fen_Import_DOUENCE, Fen_Import_MultiVin, Fen_Import_UCVA, Fen_Import_VIOLES, Fiche_MODELE_IMPORTAPPORT_ENTETE, Table_MODELE_IMPORTAPPORT_ENTETE |
| Référentiel (tables qu'aucun écran n'écrit) (`referentiel`) | SYS_PARAMS_DEFINITIONS, SYS_PARAMETRES_AFFICHAGES_PRE_FILTRES, SYS_Parametres_Version, GESTION_GROUPES_UTILISATEURS, LIEN_INTERNET, TYPES_DROITS, PRODUITS_DOUANES, FAMILLES_PRODUITS, UNITES_STOCKAGES, PRODUITS, FOURNISSEURS, CONTACT_FONCTION, EMAILING_DETAIL_CONTACTS, COMPTEURS, TYPEVIN, APPORT_FAMILLE, APPORT_TYPE, CLIENTS, TEXTE_COURRIER, FAMILLES_PRODUITS_DOUANES, CONTRAT, SV8_PRODUIT, SV8_ZONE_VITICOLE_PRODUIT, MESSAGESEDITIONS, MODELE_IMPORTAPPORT_ENTETE, TVA_TAUX, FAMILLES_PRODUITS_PAIEMENT, PRODUITS_PAIEMENT, PREFACTURES_LIGNES, PREFACTURES_TVA_DETAIL, VIREMENTS, EXPORTS_COMPTABLES, CUVES, TYPE_ALCOOL, NOMENCLATURE_CEE, OPERATIONS_ENTETES_SUPPRIMEES, OPERATIONS_LIGNES_SUPPRIMEES | — |

## À faire

- Validation des entrées, transactions qui touchent plusieurs tables, gestion des types (montants exacts, dates) au-delà des conversions par défaut du pilote.
- Règles de gestion (commentaires `Règle d'origine`), authentification et droits (socle).
- Tests de non-régression : `../tests-cible/` (avec observations) et `../scenarios.json`.

Régénéré à chaque analyse ou `wdparse regenerer` : copier le dossier avant de le modifier.

# Reprise des données — ClientX

> À revoir par un expert avant mise en production. Travailler sur une copie de la base de production, dans un environnement validé par le client ; rien n'est déchiffré ni lu dans les fichiers HFSQL par wdparse.

## Étapes

1. **Exporter** chaque fichier HFSQL en CSV avec les outils de l'éditeur (outil de visualisation des données ou centre de contrôle HFSQL, ou un traitement d'export dans l'application) : un fichier `<Table>.csv` par table, UTF-8, ligne d'en-tête avec les noms des rubriques, séparateur `;` (pour un autre séparateur, adapter `DELIMITER` dans `02-chargement.sql`).
2. **Créer la base cible** : `psql -d cible -f ../../api/database/schema.sql`.
3. **Préparer et charger** :

```
psql -d cible -f 01-preparation.sql
psql -d cible -v dossier=/chemin/des/exports -f 02-chargement.sql
```

4. **Vérifier** : `psql -d cible -f 03-verification.sql` liste les valeurs illisibles, les obligatoires vides, les textes trop longs, les clés en double, les doublons sur les contraintes et index uniques (valeurs comparées après conversion, NULL ignorés comme dans PostgreSQL) et les liens orphelins. Les valeurs vides converties par le transfert (voir ci-dessous) n'y figurent pas. Corriger l'export ou adapter `schema.sql`, puis recommencer à l'étape 2.
5. **Transférer** : `psql -d cible -f 04-transfert.sql` (une transaction ; les identifiants gardent leur valeur et les séquences repartent après le maximum).
6. **Contrôler** : `psql -d cible -f 05-controles.sql` compare, table par table, le nombre de lignes et la somme des montants entre les CSV et la base cible.
7. **Horodatages (facultatif)** : `psql -d cible -f 06-declencheurs.sql` crée, après le transfert, les déclencheurs `BEFORE UPDATE` qui tiennent à jour les rubriques horodatées « à chaque modification » (HFSQL le faisait seul) ; inutile si l'application pose la valeur elle-même.

Les tables d'accueil (schéma `wdparse_import`) se suppriment ensuite : `DROP SCHEMA wdparse_import CASCADE;`.

## Conversions

| Type cible | Valeurs acceptées |
|---|---|
| nombres | `1234.5`, `1234,5`, espaces de milliers |
| date | `20261026`, `26/10/2026`, `2026-10-26` ; date vide HFSQL (vide, `00000000`, `0000-00-00`) : NULL |
| heure | `143000`, `14300025` (centièmes gardés), `14:30`, `14:30:00` |
| date et heure | `AAAAMMJJHHMMSS[mmm]` (date puis heure, accolées ; millisecondes gardées), `26/10/2026 14:30:00[.mmm]`, `2026-10-26 14:30:00` ; zéros : NULL |
| booléen | `1`/`0`, `Vrai`/`Faux`, `Oui`/`Non`, `true`/`false` |
| liaison (clé étrangère) | `0` ou vide (lien vide HFSQL) : NULL, sauf dans une clé primaire (signalé par `03-verification.sql`) |

**Valeurs vides HFSQL.** En HFSQL une rubrique n'est jamais NULL : elle est vide. Pour une rubrique obligatoire, le transfert range :

- texte vide → `''` (chaîne vide, pas NULL) ;
- nombre vide → valeur par défaut de l'analyse, sinon `0` (hors identifiants et clés primaires, où un vide est signalé) ;
- booléen vide → valeur par défaut, sinon faux ;
- date, heure ou date-heure vide → valeur par défaut de l'analyse quand elle existe (`19800101` → `DATE '1980-01-01'`, aussi en `DEFAULT` dans `schema.sql`) ; sinon la colonne accepte NULL dans `schema.sql` (commentaire « date vide HFSQL → NULL ») et la date vide y devient NULL.

Les formats réels dépendent de l'outil d'export : les vérifier sur un premier export avant de tout reprendre. Les mémos binaires (images, documents) ne passent pas par CSV : à reprendre à part.

## Tables (99)

- `SYS_CompteurJDB.csv` → `SYS_CompteurJDB` (2 rubriques)
- `JOURNAL_DE_BORD.csv` → `JOURNAL_DE_BORD` (13 rubriques)
- `SYS_PARAMS_VALEURS.csv` → `SYS_PARAMS_VALEURS` (6 rubriques)
- `SYS_PARAMS_DEFINITIONS.csv` → `SYS_PARAMS_DEFINITIONS` (17 rubriques)
- `SYS_CHAMPS_COMPLEMENTS_DEFINITION.csv` → `SYS_CHAMPS_COMPLEMENTS_DEFINITION` (18 rubriques)
- `SYS_CHAMPS_COMPLEMENTS_VALEURS.csv` → `SYS_CHAMPS_COMPLEMENTS_VALEURS` (7 rubriques)
- `SYS_Parametres_Affichages.csv` → `SYS_Parametres_Affichages` (10 rubriques)
- `SYS_PARAMETRES_AFFICHAGES_PRE_FILTRES.csv` → `SYS_PARAMETRES_AFFICHAGES_PRE_FILTRES` (3 rubriques)
- `SYS_Parametres_Affichages_Defaut.csv` → `SYS_Parametres_Affichages_Defaut` (3 rubriques)
- `Pieces_Jointes.csv` → `Pieces_Jointes` (7 rubriques)
- `SYS_Parametres_Version.csv` → `SYS_Parametres_Version` (5 rubriques)
- `GESTION_GROUPES_UTILISATEURS.csv` → `GESTION_GROUPES_UTILISATEURS` (4 rubriques)
- `SOCIETE.csv` → `SOCIETE` (41 rubriques)
- `ZCODESPOSTAUX.csv` → `ZCODESPOSTAUX` (11 rubriques)
- `LIEN_INTERNET.csv` → `LIEN_INTERNET` (7 rubriques)
- `SITES_DISTILLERIES.csv` → `SITES_DISTILLERIES` (29 rubriques)
- `SOUS_ENTREPOSITAIRES.csv` → `SOUS_ENTREPOSITAIRES` (7 rubriques)
- `TYPES_DROITS.csv` → `TYPES_DROITS` (6 rubriques)
- `PRODUITS_DOUANES.csv` → `PRODUITS_DOUANES` (9 rubriques)
- `FAMILLES_PRODUITS.csv` → `FAMILLES_PRODUITS` (4 rubriques)
- `UNITES_STOCKAGES.csv` → `UNITES_STOCKAGES` (4 rubriques)
- `PRODUITS.csv` → `PRODUITS` (29 rubriques)
- `COMPTEURS_ALCOOL.csv` → `COMPTEURS_ALCOOL` (7 rubriques)
- `OPERATIONS_ENTETES.csv` → `OPERATIONS_ENTETES` (54 rubriques)
- `APPORTEURS.csv` → `APPORTEURS` (71 rubriques)
- `FOURNISSEURS.csv` → `FOURNISSEURS` (16 rubriques)
- `STOCKS_PRODUITS.csv` → `STOCKS_PRODUITS` (8 rubriques)
- `APPORTS.csv` → `APPORTS` (63 rubriques)
- `PARTS_TYPES.csv` → `PARTS_TYPES` (5 rubriques)
- `PARTS_CODEMVT.csv` → `PARTS_CODEMVT` (6 rubriques)
- `PARTS_HISTORIQUE_MVT.csv` → `PARTS_HISTORIQUE_MVT` (15 rubriques)
- `PARTS_LIBELLE_MVT.csv` → `PARTS_LIBELLE_MVT` (4 rubriques)
- `VITI_COMMUNES.csv` → `VITI_COMMUNES` (10 rubriques)
- `VITI_SERVICES.csv` → `VITI_SERVICES` (13 rubriques)
- `VITI_RECETTES_DOUANES.csv` → `VITI_RECETTES_DOUANES` (13 rubriques)
- `TRANSPORTEURS.csv` → `TRANSPORTEURS` (20 rubriques)
- `MODE_REGLEMENT.csv` → `MODE_REGLEMENT` (5 rubriques)
- `SECTEUR.csv` → `SECTEUR` (4 rubriques)
- `CONTACTS.csv` → `CONTACTS` (18 rubriques)
- `CONTACT_FONCTION.csv` → `CONTACT_FONCTION` (4 rubriques)
- `DECLARATION_RECOLTE.csv` → `DECLARATION_RECOLTE` (11 rubriques)
- `BASE_PAIEMENT_COLLECTE.csv` → `BASE_PAIEMENT_COLLECTE` (8 rubriques)
- `APPORTEURS_CONTACTS.csv` → `APPORTEURS_CONTACTS` (4 rubriques)
- `CCCAVET4.csv` → `CCCAVET4` (25 rubriques)
- `EMAILING_DETAIL.csv` → `EMAILING_DETAIL` (10 rubriques)
- `EMAILING_ENTETE.csv` → `EMAILING_ENTETE` (12 rubriques)
- `EMAILING_DETAIL_CONTACTS.csv` → `EMAILING_DETAIL_CONTACTS` (5 rubriques)
- `TYPE_APPORTEUR.csv` → `TYPE_APPORTEUR` (5 rubriques)
- `RACINE_COMPTABLE.csv` → `RACINE_COMPTABLE` (5 rubriques)
- `DISTILLERIE_APPORTEUSE.csv` → `DISTILLERIE_APPORTEUSE` (4 rubriques)
- `OPERATIONS_LIGNES.csv` → `OPERATIONS_LIGNES` (36 rubriques)
- `CAMPAGNES.csv` → `CAMPAGNES` (3 rubriques)
- `COMPTEURS.csv` → `COMPTEURS` (12 rubriques)
- `TYPEVIN.csv` → `TYPEVIN` (4 rubriques)
- `APPORT_FAMILLE.csv` → `APPORT_FAMILLE` (14 rubriques)
- `APPORT_TYPE.csv` → `APPORT_TYPE` (27 rubriques)
- `CLIENTS.csv` → `CLIENTS` (19 rubriques)
- `TEXTE_COURRIER.csv` → `TEXTE_COURRIER` (5 rubriques)
- `FAMILLES_PRODUITS_DOUANES.csv` → `FAMILLES_PRODUITS_DOUANES` (5 rubriques)
- `CONTRAT.csv` → `CONTRAT` (26 rubriques)
- `ZONE_VITICOLE.csv` → `ZONE_VITICOLE` (5 rubriques)
- `SV8_PRODUIT.csv` → `SV8_PRODUIT` (4 rubriques)
- `SV8_ZONE_VITICOLE_PRODUIT.csv` → `SV8_ZONE_VITICOLE_PRODUIT` (4 rubriques)
- `SV8_VOLUME.csv` → `SV8_VOLUME` (10 rubriques)
- `APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN.csv` → `APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN` (9 rubriques)
- `EMAIL_EDITON.csv` → `EMAIL_EDITON` (4 rubriques)
- `MESSAGESEDITIONS.csv` → `MESSAGESEDITIONS` (11 rubriques)
- `MODELE_IMPORTAPPORT_ENTETE.csv` → `MODELE_IMPORTAPPORT_ENTETE` (11 rubriques)
- `MODELE_IMPORTAPPORT_DETAIL.csv` → `MODELE_IMPORTAPPORT_DETAIL` (7 rubriques)
- `DEPOTS.csv` → `DEPOTS` (7 rubriques)
- `APPORT_TRANSFERT.csv` → `APPORT_TRANSFERT` (25 rubriques)
- `COURTIERS.csv` → `COURTIERS` (16 rubriques)
- `TVA_TAUX.csv` → `TVA_TAUX` (6 rubriques)
- `BANQUES.csv` → `BANQUES` (27 rubriques)
- `FAMILLES_PRODUITS_PAIEMENT.csv` → `FAMILLES_PRODUITS_PAIEMENT` (8 rubriques)
- `PRODUITS_PAIEMENT.csv` → `PRODUITS_PAIEMENT` (18 rubriques)
- `PREFACTURES_ENTETES.csv` → `PREFACTURES_ENTETES` (27 rubriques)
- `PREFACTURES_LIGNES.csv` → `PREFACTURES_LIGNES` (16 rubriques)
- `FACTURES_ENTETES.csv` → `FACTURES_ENTETES` (12 rubriques)
- `PREFACTURES_TVA_DETAIL.csv` → `PREFACTURES_TVA_DETAIL` (9 rubriques)
- `VIREMENTS.csv` → `VIREMENTS` (11 rubriques)
- `EXPORTS_COMPTABLES.csv` → `EXPORTS_COMPTABLES` (13 rubriques)
- `ALCOOL_OBTENU.csv` → `ALCOOL_OBTENU` (9 rubriques)
- `APPORT_TRANSFERT_REPARTITION.csv` → `APPORT_TRANSFERT_REPARTITION` (7 rubriques)
- `CUVES.csv` → `CUVES` (6 rubriques)
- `TYPE_ALCOOL.csv` → `TYPE_ALCOOL` (6 rubriques)
- `ETAT_FRAGRIMER_ENTETE.csv` → `ETAT_FRAGRIMER_ENTETE` (31 rubriques)
- `ETAT_FRAGRIMER_DETAIL.csv` → `ETAT_FRAGRIMER_DETAIL` (10 rubriques)
- `ETAT_FRAGRIMER_PRODUITS.csv` → `ETAT_FRAGRIMER_PRODUITS` (4 rubriques)
- `ETAT_FRAGRIMER_APPORTEURS.csv` → `ETAT_FRAGRIMER_APPORTEURS` (4 rubriques)
- `ETAT_FRAGRIMER_APPORTS.csv` → `ETAT_FRAGRIMER_APPORTS` (4 rubriques)
- `NOMENCLATURE_CEE.csv` → `NOMENCLATURE_CEE` (5 rubriques)
- `OPERATIONS_ENTETES_SUPPRIMEES.csv` → `OPERATIONS_ENTETES_SUPPRIMEES` (54 rubriques)
- `OPERATIONS_LIGNES_SUPPRIMEES.csv` → `OPERATIONS_LIGNES_SUPPRIMEES` (36 rubriques)
- `DRM_COMPTEURS_ALCOOL_MENSUEL.csv` → `DRM_COMPTEURS_ALCOOL_MENSUEL` (6 rubriques)
- `HISTO_BONIFICATION.csv` → `HISTO_BONIFICATION` (9 rubriques)
- `BON_LIVRAISON.csv` → `BON_LIVRAISON` (12 rubriques)
- `GPU_HistoMdp.csv` → `GPU_HistoMdp` (6 rubriques)
- `PAYS.csv` → `PAYS` (4 rubriques)

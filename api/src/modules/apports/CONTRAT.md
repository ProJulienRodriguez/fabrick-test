# Contrat d'API du module `apports` (L15)

Les ressources `/api/apports` et `/api/histo_bonification` gardent les opérations d'`openapi.json` (liste, lecture,
création, modification, suppression). Ce document décrit ce qui change : les règles appliquées par le serveur et les
opérations ajoutées pour les traitements des écrans.

## Conventions

- **Règle non respectée** : `400` avec le message d'origine (`{ statusCode, message, error }`) ; plusieurs feux rouges
  allumés : un message par ligne, dans l'ordre de l'origine. **Introuvable** : `404`.
- **Confirmation** (OuiNon / Dialogue de l'origine) : `409` avec `code: "confirmation_requise"` et la question d'origine en
  message. Sur Oui, l'interface renvoie la même demande avec le champ de confirmation indiqué à `true`.
- **Mot de passe de niveau** (Demande_Autorisation, [COM-R6]) : sans `motDePasse`, `409` avec
  `code: "autorisation_requise"` et la question (« Mot de passe : », suivie de la question de l'écran s'il y en a une).
  Niveau refusé : `400` « Accès protégé niveau 3 refusé. ».
- **Verrou** (HBloqueFichier / enregistrement bloqué par un autre poste) : `409` avec le message d'origine ; « Réessayer »
  = renvoyer la demande.
- **Compte rendu** d'un traitement de lignes : `{ traites, messages }` ; `messages` reprend les « info » de l'origine
  affichées pendant le traitement (lignes sautées, répartition à refaire).
- **Liste paginée** : `GET /api/apports/page?page=1&taille=50&tri=<propriété>&sens=asc&<propriété>=<valeur>` →
  `{ elements, total, page, taille }` (cœur commun, `lecture.ts`). Une propriété inconnue : `400`.

## `/api/apports` — Liste et fiche (`liste-des-apports`, `liste-des-apports-fiche`)

### `POST /api/apports` et `PUT /api/apports/:id` — enregistrement de la fiche

Feux rouges de `Fiche_APPORTS.Actualiser_Feux` (sans identifiant à l'origine), en création comme en modification ; en
modification, sur la fiche complète (valeurs enregistrées + champs envoyés). `400` avec les messages des feux allumés :

- apport solide (`TypeMLV` M ou S) et `POIDSBRUT − TARE ≠ POIDSNET` : « Incohérence dans les poids saisis » ;
- `IDAPPORTEURS` ≤ 0 : « Apporteur obligatoire » ; `IDZONE_VITICOLE` = 0 : « Zone obligatoire » ;
  `IDTRANSPORTEURS` = 0 : « Transporteur obligatoire » ; `IDPRODUITS` = 0 : « Produit obligatoire » ;
- `NUM_DOC_ACCOMPAGNEMENT` vide ou « 0 » : « N° document d'accompagnement obligatoire » ;
- apport solide et `POIDSNET` ≤ 0 : « Poids net obligatoire » ; sinon `VOLUME` ≤ 0 : « Volume obligatoire ».

Non portés par le serveur (À reprendre, voir `apports.service.ts`) : contrat, degré et produit autorisés, n° de ticket
existant, feux orange de date.

`DELETE /api/apports/:id` reste la suppression unitaire sans règle : **l'écran Liste des apports utilise `supprimer`**.

### `POST /api/apports/supprimer` — Supprimer (annulation) / menu Administrateur (suppression)

- **Corps** : `{ ids: number[], admin: boolean, motDePasse?, confirmeFactures?, confirmeOperation?, confirmeRepartition?,
  confirmeDrm?, confirme? }`. `admin: false` marque les apports annulés (`FLAGAPPORTANNULE`, `DATEANNULATION` = date du
  jour) ; `admin: true` les supprime.
- **Contrôles, dans l'ordre** :
  1. [APP-R34] `ids` vide : `400` « Aucune ligne sélectionnée dans la liste en cours ».
  2. [APP-R29] apports préfacturés ou facturés : `409` (`confirmeFactures`), puis mot de passe de niveau 3.
  3. [APP-R30] apports générés dans la régie (`IDOPERATIONS_LIGNES` > 0) : `409` (`confirmeOperation`), puis mot de passe.
  4. [APP-R31] apports répartis (`ID_REPARTION` > 0) : `409` (`confirmeRepartition`), puis mot de passe.
  5. [APP-R32] apports affectés aux transferts de l'apurement SV8 : `400` « Apports↵La sélection effectuée … Suppression
     impossible. ».
  6. [APP-R33] DRM déposée pour le mois de l'apport le plus ancien (paramètre `Dossier[Options]` `DRMDEPOTAAAAMM`) :
     `409` (`confirmeDrm`), puis mot de passe.
  7. Confirmation finale : `409` (`confirme`) « Confirmez vous la suppression des lignes sélectionnées (admin) ? » ou
     « Marquer les lignes sélectionnées comme annulées ? ».
  8. Par apport : [APP-R36] contrat bloqué par un autre poste → `409` avec le message d'origine, arrêt (les apports déjà
     traités le restent) ; [COM-R9] [COM-R10] apport bloqué ou disparu → ligne sautée, message dans `messages`.
- **Réponse** : `200 { traites, messages }`. Un échec d'écriture arrête le traitement avec « La suppression a échoué. » /
  « L'annulation de la ligne a échoué. » et le motif dans `messages`.
- DEC-39 : chaque apport préfacturé ou facturé supprimé (admin) est inscrit au journal de bord.

### `POST /api/apports/zone-viticole` — Mise à jour de la zone viticole (`mise-a-jour-de-la-zone`)

- **Corps** : `{ ids: number[], IDZONE_VITICOLE: number, confirme? }`.
- `IDZONE_VITICOLE` < 1 : `400` « Il faut sélectionner une zone viticole » ; [APP-R7] `409` (`confirme`) « Valider la
  modification de la zone viticoles sur les tickets sélectionnés ?↵Attention il est préconisé de faire une sauvegarde au
  préalable. ». Un apport bloqué par un autre poste est sauté sans message.
- **Réponse** : `200 { traites, messages }`.

### `POST /api/apports/degres` — Modification des degrés (`modification-des-degres`)

- **Corps** : `{ ids: number[], degre: number, motDePasse? }`.
- [APP-R50] `ids` vide : `400` « Aucune ligne sélectionnée » ; [COM-R6] mot de passe de niveau 3 (question « Affecter le
  degré saisi aux lignes sélectionnées? »). Seuls les apports dont le degré diffère sont modifiés (`DEGRE` seul). Apport
  bloqué : `409` « L'apport n° … du JJ/MM/AAAA est en cours de modification sur un autre poste ».
- **Réponse** : `200 { traites, messages }` ; `messages` contient « Certains des apports modifiés sont des apports de
  groupements qui ont été répartis.↵Vous devrez procéder à une nouvelle répartition pour ces apports » si besoin.

### `POST /api/apports/bonification-degre` — Appliquer la bonification de degré (`appliquer-bonif-degre`)

- **Corps** : `{ apporteurs: [{ codeApporteur?, raisonSociale?, alcpTotal, alcpBonif, degreMoyen?, degreBonifMoyen?,
  apports: [{ idApport, degreBonif }] }], confirme? }` : totaux et degrés bonifiés calculés par l'écran (calcul d'origine
  absent des documents).
- [COM-R42] aucun apporteur dont `alcpTotal ≠ alcpBonif` : `400` « Aucune bonification à appliquer » ; [COM-R43] `409`
  (`confirme`) « Appliquer les bonifications à N apporteurs, sur M apports? » ; [COM-R44] verrou des apports : `409`
  « Le verrouillage des apports a échoué↵… ». En une transaction : les apports non analysés reçoivent le degré bonifié,
  une ligne de `HISTO_BONIFICATION` est ajoutée et chaînée à la précédente. Apport disparu : tout est annulé (`409`).
- **Réponse** : `200 { bonificationsAppliquees: string[], repartitionsARefaire: string[] }` (compte rendu de l'origine).

### `POST /api/apports/repartition-cave-groupement` — Répartition Cave-groupement (`repartition-cave-groupement`)

- **Corps** : `{ IDAPPORT_TYPE, typeRepartition, groupements: [{ sel, libelleSite?, raisonSociale?, idTransporteurs? }],
  confirme? }`.
- [APP-R46] feux rouges : `400` (type d'apport, aucun ticket valide, transporteur non affecté, aucun groupement
  sélectionné) ; [APP-R47] `409` (`confirme`) ; [APP-R48] verrou des apports : `409`.
- **Génération non traduite** : `501` « La génération des répartitions cave/groupement n'est pas encore disponible. ».

### `POST /api/apports/preparer-creation` — Création d'apports (`creation-apports`)

- **Corps** : `{ IDSITES_DISTILLERIES, IDAPPORT_TYPE, TypeMLV, DATE }`. Rien n'est enregistré : l'écran ouvre ensuite la
  fiche (`POST /api/apports`).
- `400` avec les feux rouges : « Site d'apport obligatoire », « Type d'apport obligatoire », « Type de produit
  obligatoire » (`TypeMLV` hors M, L, V, S, F), « Date d'apport obligatoire ».
- **Réponse** : `200 { saisie, avertissements }` ; avertissement « Le mois et l'année de l'apport ne correspond au mois et
  année en cours ».

### Écrans de lecture

- Liste des apports, filtre (`filtre-apports`), sélection rapide (`selection-rapide-2`), récapitulatif
  (`recapitulatif-des-apports`) : `GET /api/apports/page` avec les filtres d'égalité (`CAMPAGNE`, `FLAGAPPORTANNULE`,
  `IDAPPORTEURS`, `IDSITES_DISTILLERIES`, …).

## `/api/histo_bonification`

Écrite par `bonification-degre` ; les opérations générées restent sans règle.

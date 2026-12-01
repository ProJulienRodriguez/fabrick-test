# Contrat d'API du module `parametrage` (L4) : opérations ajoutées

Les opérations CRUD générées (`/api/campagnes`, `/api/sys_champs_complements_definition`) restent celles
d'`openapi.json`. Erreurs : `{ statusCode, message, error }` (filtre du socle) ; le `message` s'affiche tel quel.

## PUT /api/sys_champs_complements_definition/:id (Compléments › OK, ouvert depuis le menu principal)

Règles appliquées par le serveur avant l'enregistrement (`Valide_Enregistrement_Complements`,
docs/origine/procedures-2.md l. 829-916) :

- [COM-R277] `Nom_Champ` vide (transmis vide, ou absent et vide en base) → **400** « Nom du champ complémentaire obligatoire ».
- [COM-R113] la table liée de l'écran vaut "" : `ValeurMultiCampagne` saisie est gardée.

L'origine pose « Confirmez vous l'enregistrement du  champ complémentaire modifié ? » quand on ferme l'écran ou
qu'on change de ligne avec une modification en cours (pas sur OK) : l'interface pose cette question avant d'appeler
l'API ; « Non » n'enregistre rien.

## POST /api/sys_champs_complements_definition/:id/valider (Compléments › OK, avec table liée)

Fen_Complements reçoit de son appelant la table liée (`sTableHF_Lie`, par exemple depuis Fen_Complements_Saisie).

- Corps : `{ "tableHfLie": "<nom de table, 50 caractères au plus, facultatif>", "champs": { …colonnes de SYS_CHAMPS_COMPLEMENTS_DEFINITION… } }`
- Réponse : **200**, la définition enregistrée.
- Erreurs :
  - **400** « Nom du champ complémentaire obligatoire » ([COM-R277]) ;
  - **400** corps invalide (schéma) ;
  - **404** définition introuvable.
- [COM-R113] : si `Est_Table_Par_Campagne(tableHfLie)` (table présente dans la liste des tables à champs
  complémentaires, colonne 3 = « 1 »), `ValeurMultiCampagne` est enregistrée à `false`, quelle que soit la saisie.
  La liste vient du service « champs complémentaires » du socle (DEC-29, `core/socle/champs-complementaires`) ; son
  contenu d'origine n'est pas fourni : tant qu'elle est vide, aucune table n'est gérée par campagne et la valeur
  saisie est gardée.

## GET /api/sys_champs_complements_definition/colonnes?table=<table> (Fen_Liste_Complements, Fen_Liste_Complements_Libre)

Colonnes « champs complémentaires » d'une liste de fiches (`ChargerTableauChampsComple` →
`Renvoyer_Liste_Champs_Complementaires`, docs/origine/procedures.md l. 424-461 ; `DonneNomColonne`, l. 272-273).

- Requête : `table` = `sTable` transmis par l'écran appelant (1 à 50 caractères).
- Réponse : **200**, `[{ "nomColonne": "COL_CC_<IDSYS_CHAMPS_COMPLEMENTS_DEFINITION>", "definition": { …ligne… } }]` :
  définitions dont `Table_Lie` = `table` et dont `Nom_Champ` ne commence pas par « Zone libre », triées par
  `Complement_Numero`. Le libellé de colonne est `definition.Nom_Champ` ; son type vient de `definition.Type_Champ`
  (1 texte, 2 numérique, 3 date, 4 liste, CreerTableChampsComple). Table sans définition : `[]`.
- Erreurs : **400** `table` absente ou trop longue (schéma).

Non couvert par ce module (ce ne sont pas des tables du lot) :
- les valeurs par fiche et par campagne (`RemplirTabAssoCC` : SYS_CHAMPS_COMPLEMENTS_VALEURS, `IdEnrLie`,
  `Campagne = nCampagne`) relèvent du service « champs complémentaires » du socle (DEC-29) ;
- les fiches de la table appelante (`HFiltre(sTable, sfiltre ET sfiltreChampsComple)`, colonnes `tabColonneAvant` /
  `tabColonneApres` au format `rubrique|libellé`) se lisent par l'API de la ressource de l'appelant (son lot) ;
  le filtre d'origine est une expression HFSQL, à ne pas transmettre telle quelle.
- Double-clic ou Entrée sur une ligne (`Modifier`) : ouvre `sFenetreModif` en mode `sModeAffichage` avec les
  identifiants sélectionnés séparés par « | » : comportement de l'interface, sans appel à ce module.

## Fin de campagne

Les règles [COM-R182] à [COM-R187], [COM-R3] à [COM-R7] et [COM-R6] relevées sur la ressource CAMPAGNES sont
celles d'« Ecran Principal › Fin de campagne » : elles sont portées par `POST /api/societe/fin-de-campagne`
(module socle, CONTRAT.md du socle). `POST /api/campagnes` ne les applique pas.

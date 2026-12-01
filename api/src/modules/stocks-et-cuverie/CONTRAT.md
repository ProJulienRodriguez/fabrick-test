# Contrat du module `stocks-et-cuverie` (lot L16 — Stocks et cuverie)

Ce module porte la ressource `SYS_PARAMS_VALEURS` (CRUD) et une opération propre au dialogue « Recalcul des stocks ».
Les listes et fiches du lot (pages générées, à ne pas reconstruire) lisent et écrivent par les ressources des modules
propriétaires de leurs tables (DEC-17) :

| Écran | Ressource | Module propriétaire |
|---|---|---|
| Liste / fiche des cuves | `/api/cuves` | `referentiel` |
| Liste / fiche des unités de stockages | `/api/unites_stockages` | `referentiel` |
| Liste / fiche des dépôts | `/api/depots` | `imports-de-donnees` |
| Liste / fiche des compteurs alcooliques | `/api/compteurs_alcool` | `operations-de-cave` |
| Liste des stocks de produit | `/api/stocks_produits` | `operations-de-cave` (DEC-32) |
| Recalcul des stocks (traitement) | `POST /api/stocks_produits/recalculer` | `operations-de-cave` (voir son CONTRAT.md) |

Erreurs : `400` saisie invalide, `404` introuvable, `409` conflit ou confirmation requise (`code: "confirmation_requise"`),
`501` non branché. Le message est affiché tel quel.

## GET /api/recalcul_stocks/inventaires

Origine : `recalcul-des-stocks`, déclarations globales — combo `Cmb_Inventaire` chargé par
`combos.Charge_Combo_Sur_Table` sur `OPERATIONS_ENTETES` filtrée par `IDTYPE_OPERATION = nOperation_Inventaire`
(docs/origine/fen_recalcul_stocks.md l. 20).

Réponse `200` : inventaires triés par identifiant.

```json
[{ "IDOPERATIONS_ENTETES": 101, "LIBELLE_OPERATION": "Inventaire de test" }]
```

Valeur mémorisée du combo : `IDOPERATIONS_ENTETES` ; valeur affichée : `LIBELLE_OPERATION` (déduction d'après l'ordre
des arguments de `Charge_Combo_Sur_Table`, dont le code n'est pas lu). `nOperation_Inventaire` vaut 1 (repris du module
`operations-de-cave`). Sans base, la liste est vide.

## POST /api/recalcul_stocks/valider

Origine : `recalcul-des-stocks` › « Valider » (`RAD_VALIDE`, docs/origine/fen_recalcul_stocks.md l. 86-130,
docs/specs/fen_recalcul_stocks.md l. 65-66). Ne modifie aucune donnée : renvoie le point de départ choisi.

Corps :

```json
{ "periode": 2, "idInventaire": 101, "confirme": true }
```

- `periode` (`Sel_Periode`, obligatoire) : `1` depuis la première opération, `2` depuis un inventaire.
- `idInventaire` (`Cmb_Inventaire..ValeurMémorisée`) : identifiant de l'inventaire, utile si `periode` vaut 2.
- `confirme` : réponse « Recalculer les stocks » à la question de confirmation.

Contrôles, dans l'ordre d'origine :

| Règle (sans identifiant à l'origine) | Refus | Pour passer |
|---|---|---|
| `Sel_Periode = 2 ET Cmb_Inventaire..ValeurMémorisée < 1` → `RepriseSaisie(Cmb_Inventaire)` | `400` « Choisissez un inventaire. » (message de la cible : à l'origine, aucun message, le combo s'ouvre) | choisir un inventaire |
| inventaire absent de la liste (cas impossible à l'origine) | `404` « Inventaire introuvable. » (message de la cible) | — |
| `Dialogue("Confirmez-vous le recalcul des stocks depuis : %1", sPeriode)` ; « Annuler » → rien | `409` `confirmation_requise` « Confirmez-vous le recalcul des stocks depuis : La première opération » ou « … depuis : L'inventaire : '<libellé>' » | `confirme: true` |

Réponse `200` : `{ "IDOPERATIONS_ENTETES": 0 }` depuis la première opération, sinon l'identifiant de l'inventaire
(`nIDOPERATIONS_ENTETES` renvoyé à l'appelant par `ferme(MaFenêtre, Vrai)`). « Fermer » ou « Annuler » : rien n'est
appelé, le dialogue se ferme.

À reprendre : l'écran qui ouvre ce dialogue et l'usage qu'il fait de la valeur renvoyée ne sont pas dans les documents
(« Aucune ouverture trouvée », docs/specs/fen_recalcul_stocks.md l. 18 ; `Menu_Recalcul_Stocks` absent). Le recalcul
`POST /api/stocks_produits/recalculer` attend une date (`dateHeure`), pas un inventaire.

## `/api/sys_params_valeurs` (CRUD)

Mêmes opérations qu'`openapi.json`. `POST` et `PUT` appliquent, avant d'écrire, les contrôles d'écriture d'un
paramètre du socle ([COM-R127] à [COM-R132], [COM-R134] à [COM-R136] ; [COM-R133], [COM-R137], [COM-R138] restent « À
reprendre » dans le socle) sur la famille et la clé de la définition désignée par `IDSYS_PARAMS_DEFINITIONS` et sur
`Valeur`. Refus : `400` avec le message d'origine (par exemple « Le paramètre Actif doit être un booléen (0,1) »).
Une définition inconnue est refusée en `400` « Définition de paramètre introuvable. » (message de la cible). Sans base
(dépôts en mémoire, démarrage et tests de bout en bout, jamais en production), ni SYS_PARAMS_DEFINITIONS ni le port
« paramètres » du socle ne sont branchés : la ligne est écrite sans contrôle.

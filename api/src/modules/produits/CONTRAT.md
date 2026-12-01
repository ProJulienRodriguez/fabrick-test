# Contrat d'API du module `produits` (L14)

La ressource `/api/apporttype_produit_zoneviti_typevin` garde les opérations génériques d'`openapi.json` : liste,
lecture, création, modification et suppression. Elle porte l'onglet « Produits d'apport » de la fiche type d'apport
(`liste-des-types-d-apport-fiche`, grille `Table_tabCompositionProduits`). Ce document décrit les règles appliquées par le serveur
et les opérations ajoutées.

Les autres écrans du lot (familles d'apport, types d'apport, familles de produits, produits, produits de paiement,
types de vin, types d'alcool) écrivent dans des tables du module `referentiel`. Ce module ne les expose pas.

## Conventions

- **Règle non respectée** : `400` avec le message d'origine. **Introuvable** : `404`.
- **Confirmation (OuiNon de l'origine)** : `409`, avec `code: "confirmation_requise"` et la question d'origine en
  message (deux lignes séparées par `\n`). L'interface pose la question (`QuestionOuiNon`). Sur Non, elle ne fait rien.
- **Liaisons** : `IDAPPORT_TYPE`, `IDTYPEVIN`, `IDPRODUITS` et `IDZONE_VITICOLE` à `0` ou vides signifient « aucun ».
  Elles sont enregistrées `NULL` et relues `null`.
- **Degrés** (`DEGMINI`, `DEGMAXI`) : décimaux NUMERIC(24,6), relus en chaîne depuis la base (DEC-33).

## Règles communes à la création, à la modification et à `enregistrer-composition`

Elles viennent de `Fiche_APPORT_TYPE.AjouterModifier_Selection` (docs/origine/fiche_apport_type.md) et n'ont pas
d'identifiant de règle dans les documents. Elles s'appliquent à l'ajout d'une ligne et au changement de sa clé
(type de vin, produit, zone). Une modification qui ne touche que les degrés n'est pas contrôlée.

1. **Produit non vin lié à un type de vin** (l. 64). Elle s'applique si `IDTYPEVIN` > 0 et que le `PRODUITS.TypeMLV`
   du produit n'est pas `V` (comparaison sans casse ni espaces). Le serveur répond alors `409 confirmation_requise`
   avec la question :
   « Le produit sélectionné n'est pas un produit vin, il ne peut être lié à un type de vin\nAjouter le produit sans type de vin? ».
   - `POST` / `PUT` génériques : sur Oui, l'interface renvoie la même ligne avec `IDTYPEVIN: 0`. C'est ce que fait
     l'origine (nIdType = 0).
   - `enregistrer-composition` : sur Oui, l'interface renvoie la même demande avec `?confirme=true`. Le serveur retire
     alors le type de vin des lignes concernées.
   - Si le produit est introuvable, la règle ne s'applique pas ; la clé étrangère de la base refuse le produit (`400`).
2. **Doublon** : « Cette ligne existe déjà » (`400`). Il y a doublon quand une autre ligne du même type d'apport a le
   même type de vin, le même produit et la même zone (« aucun » compte comme une valeur).

## `GET /api/apporttype_produit_zoneviti_typevin/composition?IDAPPORT_TYPE=<id>`

Équivalent de `Remplir_Table_Produits` (affichage de la fiche) et de `CopierDepuis_Type` (bouton « Importer » : lire la
composition d'un autre type d'apport).

- **Réponse `200`** : `{ "elements": [ligne, …] }`, avec les lignes du type d'apport dans l'ordre de la clé. Si
  l'identifiant est ≤ 0 (fiche en création), la liste est vide.
- **Erreurs** : `400` si `IDAPPORT_TYPE` n'est pas un entier.
- « Importer » : l'interface lit la composition du type choisi, avec tous les types d'apport sauf celui de la fiche
  (`APPORT_TYPE`, module `referentiel`). Elle remplace sa grille par cette composition (`TableauSupprimeTout` si
  aucun type n'est choisi). L'enregistrement se fait ensuite par `enregistrer-composition`.

## `GET /api/apporttype_produit_zoneviti_typevin/produits-proposes`

Liste « Produit » de la fenêtre de sélection d'une ligne (`AjouterModifier_Selection` l. 978-984).

- **Réponse `200`** : `{ "elements": [{ "IDPRODUITS", "CODE_PRODUIT", "LIBELLE", "TypeMLV" }] }`, triés par libellé.
  À l'origine, chaque produit s'affiche « Code - Libellé ( TypeMLV ) ».
- Filtres : un produit douane est présent, `TypeMLV` n'est pas vide et `ESTINACTIF` est faux. Le filtre sur la
  catégorie « matière première » du produit douane (`nCategorieProduit_Matiere_Premiere`) est **inactif** : sa valeur
  est inconnue (hypothèse du registre L2, DECISIONS-AUTRES-LOTS.md l. 367-377). La liste peut donc montrer plus de
  produits qu'à l'origine.
- Les listes « Type de vin » et « Zone » se lisent par leurs ressources de référence (`TYPEVIN`, `ZONE_VITICOLE`).
  Elles sont triées par libellé et proposent « aucun ».

## `POST /api/apporttype_produit_zoneviti_typevin/enregistrer-composition`

Équivalent de `RADApres_Enregistrement`, appelé quand la fiche type d'apport est validée (« OK »). L'interface
enregistre d'abord le type d'apport (ressource `apport_type`), puis la composition avec son identifiant.

- **Corps** : `{ "IDAPPORT_TYPE": 5, "lignes": [{ "IDTYPEVIN", "IDPRODUITS", "IDZONE_VITICOLE", "DEGMINI", "DEGMAXI", "DEGOBL" }] }`.
  `IDAPPORT_TYPE` doit être > 0. Les lignes reprennent la grille entière.
- **Adresse** : `?confirme=true` répond Oui à la question « produit non vin ».
- **Traitement** (une transaction) :
  - chaque ligne enregistrée du type d'apport qui est retrouvée dans la grille (même clé) reçoit `DEGMINI`, `DEGMAXI`
    et `DEGOBL` ;
  - les lignes enregistrées absentes de la grille sont supprimées ;
  - les lignes de la grille non retrouvées sont créées.
- Les règles 1 et 2 s'appliquent aux lignes ajoutées ou dont la clé a changé. Un refus n'écrit rien.
- **Réponse `200`** : `{ "elements": [ligne, …] }`, la composition enregistrée.
- **Erreurs** : `400` (corps invalide, « Cette ligne existe déjà », refus de la base), `409 confirmation_requise`.
- L'enregistrement du type d'apport et celui de sa composition ne forment pas une seule transaction : ils appartiennent
  à deux modules différents (à l'origine, `RADApres_Enregistrement` suit l'écriture du type d'apport).

## Comportements de l'écran (sans appel serveur)

- « Enlever » (`Supprimer_Selection` l. 31) : la question « Supprimer la ligne sélectionnée? » (Oui/Non) se pose
  avant de retirer la ligne de la grille. La suppression en base a lieu à l'enregistrement de la composition.
- « Ajouter », « Enlever » et la modification d'une ligne (double-clic) ne sont actifs qu'en création ou en
  modification de la fiche (`gclFiche:sRenvoyerModeFenetre`).
- La sélection d'une ligne (titre « Ajout d'une ligne » ou « Modification d'une ligne ») propose trois listes : Type de
  vin, Produit et Zone.

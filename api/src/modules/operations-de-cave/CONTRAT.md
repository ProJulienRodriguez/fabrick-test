# Contrat d'API du module `operations-de-cave` (L2) : opérations ajoutées

Les ressources `/api/operations_entetes`, `/api/operations_lignes`, `/api/stocks_produits` et
`/api/compteurs_alcool` gardent leurs lectures génériques (`openapi.json`). Les listes « Historique des opérations »
lisent `GET /api/operations_lignes` et `GET /api/operations_entetes`. Les écritures des écrans d'opération
passent par les actions ci-dessous (DEC-26), et non par les écritures génériques.

## Conventions

- **Règle non respectée** : `400` avec le message d'origine. **Introuvable** : `404`.
- **Confirmation (Oui/Non de l'origine)** : `409`, avec `code: "confirmation_requise"` et la question d'origine en
  message. L'interface pose la question (`QuestionOuiNon`). Sur Oui, elle renvoie la même demande avec le drapeau
  indiqué. Sur Non, elle ne fait rien.
- **Avertissements (feux orange)** : `409` avec `code: "avertissements_a_confirmer"` et le message
  « Il y a des avertissements.↵Valider ? ». L'interface montre le détail des feux (`/controler`), puis renvoie la
  demande avec `confirmeAvertissements: true` sur Oui.
- **Mot de passe de niveau** ([COM-R6]) : `409` avec `code: "autorisation_requise"` et le message « Mot de passe : ».
  L'interface demande le mot de passe (saisie masquée) et renvoie la demande avec `motDePasse`.
- **Paramètres** : `DRMDEPOTAAAAMM` (famille `Dossier[Options]`) et `DateManquant` (`Dossier[Préférences]`) sont
  lus par le port « paramètres » du socle : avec la base, `Parametre_Lit` sur `SYS_PARAMS_DEFINITIONS` /
  `SYS_PARAMS_VALEURS` (valeur par défaut de la définition sans ligne enregistrée). Un paramètre non défini est
  refusé en `400` « Le paramètre Dossier[Options] DRMDEPOTAAAAMM n'est pas défini comme un paramètre valide »
  ([COM-R5]). Le `501` « La lecture des paramètres n’est pas encore disponible. » (message du socle, absent de
  l'origine) ne reste que sans base, ou pour un cas que le socle ne traduit pas (paramètre de poste, niveau de
  déploiement non décrit, aucune société). La numérotation (port « numérotation », compteur `COMPTEUR_OPERATION`
  de `COMPTEURS`) est branchée sur la base ; sans base, `501` « La numérotation n’est pas encore disponible. ».
- **Conflit d'écriture** (DEC-26, ZErreurBlocage) : `409` avec `code: "operation_modifiee"` et le message d'origine
  « L'enregistrement est en cours de modification sur un autre poste. ». L'opération lue a été modifiée ou
  supprimée sur un autre poste depuis sa lecture. Aucun verrou n'est posé à la lecture. L'interface affiche le
  message et ne renvoie pas la demande : l'utilisateur relit l'opération depuis l'historique.

## Corps commun d'une opération saisie

```json
{
  "entete": { "IDTYPE_OPERATION": 3, "DATE_MVT": "2025-03-14T10:30:00", "LIBELLE_OPERATION": "Achat",
              "IDSITES_DISTILLERIES": 1, "LIBELLE_SITE": "Site A", "IDSOUS_ENTREPOSITAIRES": 1, "IDFOURNISSEURS": 1,
              "NUM_TIMBRE": "…", "NUM_DOC_ACCOMPAGNEMENT": "…" },
  "lignesEntrees": [{ "IDPRODUITS": 1, "QTE_ENTREE": 10, "QTE_ALCOOL_ENTREE": 4 }],
  "lignesSorties": [{ "IDPRODUITS": 2, "QTE_SORTIE": 5, "SAISIE_PAR_OPERATEUR": true }],
  "CODE_SOUS_ENTREPOSITAIRE": "…", "CODE_SOUS_ENTREPOSITAIRE_EXTERNE": "…",
  "GENERATION_RELOGEMENT_ENTREE": false,
  "confirmeAvertissements": false, "confirme": false
}
```

- `entete` : colonnes de `OPERATIONS_ENTETES` (schéma générique). Avec `IDOPERATIONS_ENTETES`, il s'agit d'une modification.
- `IDTYPE_OPERATION` : 1 inventaire, 2 apport, 3 achat, 4 relogement entrée, 5 distillation, 6 repasse,
  7 dilution alcoolique, 8 embouteillage, 9 régularisation, 10 relogement sortie, 11 vente (constantes de l'origine).
- `SAISIE_PAR_OPERATEUR` (inventaire), `CODE_SOUS_ENTREPOSITAIRE*` (relogement sortie) et
  `GENERATION_RELOGEMENT_ENTREE` sont des valeurs de l'écran à l'origine. L'écran les transmet.
- Une liaison à 0 est enregistrée NULL.

## POST /api/operations_entetes/controler

Origine : `Cl_Operation_Generique.Controle_Operation` (feux tricolores, `Btn_Detail`, « Actualiser »).
Réponse `200` : `{ "feux": [{ "cle": "FOURNISSEUR_OPE", "niveau": 2, "message": "Fournisseur obligatoire en achat" }] }`.
Niveau 2 : erreur bloquante (feu rouge) ; niveau 1 : avertissement (feu orange). Aucune écriture.
Règles : [COM-R3] à [COM-R5] (lecture des paramètres), [COM-R48] à [COM-R106].

## POST /api/operations_entetes/valider

Origine : « Valider » (BtnOK › `RAD_VALIDE`) des écrans Fen_Operation_Achat, _Apport, _Dilution_Alcoolique,
_Distillation, _Embouteillage, _Inventaire, _Regularisation, _Relogement_Entree, _Relogement_Sortie, _Repasse, _Vente.

| Étape | Refus reçu | L'interface renvoie avec |
| --- | --- | --- |
| Feux rouges ([OPE-R67] et suivantes, [COM-R48] à [COM-R106]) | 400, message du premier feu rouge | — (correction de la saisie) |
| Feux orange | 409 `avertissements_a_confirmer` « Il y a des avertissements.↵Valider ? » | `confirmeAvertissements: true` |
| [OPE-R68] et suivantes | 409 `confirmation_requise` « Confirmez-vous la validation de l'opération ? » | `confirme: true` |
| Modification : opération modifiée ou supprimée entre-temps ([COM-R9], [COM-R10]) | 409 `operation_modifiee` « L'enregistrement est en cours de modification sur un autre poste. » | — (relecture de l'opération) |
| Modification [OPE-R69] [OPE-R42] [OPE-R50] [OPE-R64] [OPE-R13] [OPE-R4] [OPE-R46] [OPE-R60] [OPE-R35] [OPE-R9] | refus de la suppression silencieuse (DRM déposée, « Suppression d'opération↵… », échec du recalcul pour un inventaire) | — |
| Écriture refusée par la base ([COM-R11]) | 400, message du refus (sans détail technique), rien n'est écrit | — |

Réponse `201` : `{ "entete": {…}, "lignes": [{…}] }`. Le numéro d'opération est sur 9 chiffres. En modification,
l'opération est supprimée (stocks remis) puis réenregistrée avec le même numéro. Pour une distillation ou une
repasse, l'index du compteur alcoolique prend `INDEX_VOLUME_APRES` et `INDEX_ALCOOL_APRES`. Le message
d'information d'origine (« Opération d'… validée. ») reste à afficher par l'écran.

**Stocks** (hypothèse du référent, à valider) : chaque ligne met à jour `STOCKS_PRODUITS` à l'inverse exact
de la suppression, sorties d'abord puis entrées. Une entrée ajoute ses quantités et une sortie retire les
siennes, selon le type d'opération. Il n'y a aucun mouvement s'il existe un inventaire postérieur du produit.
Pour un inventaire (déduction), le stock prend les quantités constatées. Valider puis supprimer rend le stock initial.

**Transaction** : la validation s'exécute dans une seule transaction du cœur (`TransactionPort` : PostgreSQL,
BEGIN/COMMIT/ROLLBACK ; en mémoire sans base). Elle comprend le numéro d'opération (`COMPTEURS`, verrouillé
jusqu'à la fin), la suppression préalable en modification, le compteur alcoolique, l'en-tête, les lignes et les
stocks. Toute erreur annule tout : aucun numéro n'est consommé, l'opération d'origine et ses stocks restent
intacts. La suppression (`/supprimer`) suit la même règle.

**Pas encore fait** (« À reprendre ») : les contrôles de chaque ligne (sources absentes, DEC-11), la génération du
relogement entrée et l'impression automatique. Inventaire en modification : l'origine modifie l'en-tête sans
supprimer l'opération (lignes : `Valide_Operation_Ligne_En_Sortie`, absente) ; la cible passe encore par la
suppression (avec le recalcul des stocks) puis le réenregistrement.

## POST /api/operations_entetes/:id/supprimer

Origine : Table_OPERATIONS_LIGNES › Supprimer → `Gestion_Operations.Supprime_Operation(id)`.

Corps : `{ "motDePasse": "…", "confirmeCompteurs": true, "confirme": true, "confirmeIrreversible": true }`
(les champs s'ajoutent un par un, dans l'ordre des refus).

| Étape | Refus reçu |
| --- | --- |
| [COM-R6] | 409 `autorisation_requise` « Mot de passe : », puis 400 « Accès protégé niveau 3 refusé. » |
| [COM-R107] introuvable | 404 |
| [COM-R107] DRM déposée | 400 « Le dépôt de la DRM du mois de mars 2025 a déjà été validé.↵Suppression de l'opération N° … interdite » |
| [COM-R107] distillation / repasse | 409 `confirmation_requise` « Les opérations de distillation et de repasse modifient… » → `confirmeCompteurs` |
| [COM-R107] | 409 « Confirmez-vous la suppression complète de l'opération N° … ?↵L'intégralité de l'opération sera supprimée. » → `confirme` |
| [COM-R107] | 409 « La suppression de l'opération N° … est irréversible… » → `confirmeIrreversible` |
| [COM-R107] écriture refusée par la base | 400 « Suppression d'opération↵<motif du refus> », rien n'est supprimé |
| [COM-R9] [COM-R10] ligne ou en-tête supprimé entre-temps sur un autre poste | 409 `operation_modifiee` « L'enregistrement est en cours de modification sur un autre poste. », rien n'est supprimé |
| [COM-R108] inventaire : échec de la suppression des stocks | 400 « Suppression des lignes de stocks échouées, opération abandonnée↵<motif> », rien n'est supprimé |

Réponse `204`. Les lignes sont supprimées et la ventilation inverse des stocks est faite (sauf s'il existe un
inventaire postérieur). Ensuite, l'en-tête est supprimé. Pour un inventaire, `Recalcule_Stocks` est ensuite
joué dans la même transaction : `STOCKS_PRODUITS` est vidé puis reconstruit d'après `Req_Stock_AU`, une ligne par
produit / site / sous-entrepositaire (constaté du dernier inventaire + mouvements qui le suivent). Cette lecture
est déduite (hypothèse du référent, SQL d'origine absent). Une erreur de lecture est ignorée sans message, comme
à l'origine : l'inventaire est supprimé, les stocks ne sont pas recalculés. Le seul refus est l'échec de
suppression des stocks ([COM-R108]). `DELETE /api/operations_entetes/:id` reste la suppression
générique du contrat : elle ne porte aucune règle. L'écran ne l'utilise pas et passe par `/supprimer`.

## POST /api/stocks_produits/recalculer

Origine : « Recalcul des stocks » (`Menu.Menu_Recalcul_Stocks` → `Gestion_Stocks.Recalcule_Stocks(sDateHeureRecalcul,
Faux)`, docs/origine/procedures-4.md l. 1231-1342). Propriétaire de `STOCKS_PRODUITS` : ce lot (DEC-32).

Corps : `{ "dateHeure": "2025-03-14T10:30:00", "confirme": true }`, les deux champs sont facultatifs.
- `dateHeure` (sDateHeureRecalcul) : vide ou absente, c'est la date du jour du serveur à 00:00:00 (`gDate`,
  déduction), et elle borne les requêtes. Si elle est fournie, elle n'apparaît que dans la question, et les requêtes
  n'ont pas de borne haute (`dDateHeure` non affecté à l'origine, même lecture que la suppression d'un inventaire).
- La source de `Menu_Recalcul_Stocks` est absente : on ne sait pas quelle valeur l'écran d'origine passait.

| Étape | Refus reçu | L'interface renvoie avec |
| --- | --- | --- |
| [COM-R232] | 409 `confirmation_requise` « Confirmez-vous le recalcul des stocks au : JJ/MM/AAAA HH:MM:SS » | `confirme: true` |
| Verrou `STOCKS_PRODUITS` (verrou nommé commun du cœur) tenu par un autre traitement, sur cette instance ou sur une autre instance de l'API reliée à la même base | 409 « Un autre poste est en cours de traitement sur les stocks, opération abandonnée », rien n'est écrit | — (redemander plus tard) |
| [COM-R108] échec de la suppression des stocks | 400 « Suppression des lignes de stocks échouées, opération abandonnée↵<motif> », stocks inchangés | — |

Réponse `200` : `{ "message": "Opération de recalcul terminée" }` (Info de l'origine, que l'écran affiche).
Le traitement prend le verrou nommé `STOCKS_PRODUITS` du cœur (`VerrouPort` : verrou consultatif PostgreSQL avec
base, en mémoire sans base), équivalent de `HBloqueFichier(STOCKS_PRODUITS, hBlocageEcriture)` (l. 1287-1293). Il le
libère à la fin, même après un échec (`HDébloqueFichier`). La confirmation [COM-R232] est demandée avant la prise du
verrou.
`STOCKS_PRODUITS` est vidé puis reconstruit d'après `Req_Stock_AU`, dans une transaction du cœur, avec la même
lecture déduite que la suppression d'un inventaire (hypothèse du référent). Une erreur de lecture est ignorée,
comme à l'origine : les stocks restent tels quels et le message de fin est renvoyé. La jauge d'avancement
(`Composant_Jauge`) n'a pas d'équivalent : la réponse arrive à la fin du traitement.

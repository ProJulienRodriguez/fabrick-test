# Contrat d'API du module `transferts-et-livraisons` (L1)

Les ressources `/api/apport_transfert` et `/api/bon_livraison` gardent les opérations génériques d'`openapi.json`
(liste, lecture, création, modification, suppression). Ce document décrit ce qui change : les règles appliquées
par le serveur et l'opération ajoutée `controler`.

## Conventions

- **Règle non respectée** : `400`, avec le message d'origine (`{ statusCode, message, error }`). **Introuvable** : `404`.
- **Confirmation (OuiNon de l'origine)** : `409`, avec `code: "confirmation_requise"` et la question d'origine en
  message (4 lignes séparées par `\n`). L'interface pose la question (`QuestionOuiNon`, Non par défaut). Sur Oui,
  elle renvoie la même demande avec `?confirme=true` dans l'adresse. Sur Non, elle ne fait rien et reste sur la fiche (RepriseSaisie).
- **Feux tricolores** : `niveau` 2 = rouge (bloque l'enregistrement), 1 = orange (affiché, ne bloque pas).

## `POST /api/apport_transfert/controler` — feux de la fiche transfert

Équivalent de `Fiche_apport_transfert.Actualiser_Feux` (bouton « Actualiser », sortie de chaque champ). C'est une lecture
calculée : rien n'est enregistré.

- **Corps** : les champs de la fiche, mêmes noms que la ressource (`LIBELLE`, `IDAPPORT_TYPE`, `DATE_MVT`,
  `IDSITES_DISTILLERIES_ORIGINE`, `IDSITES_DISTILLERIES_DESTINATION`, `IDPRODUITS`, `NUM_TIMBRE`,
  `NUM_DOC_ACCOMPAGNEMENT`…). Le schéma est celui de la création ; une colonne inconnue est ignorée.
- **Réponse `200`** : `{ "elements": [{ "cle": "Libelle", "niveau": 2, "message": "Libellé obligatoire!", "deblocable": false }] }`,
  dans l'ordre de l'origine. Une liste vide correspond au feu vert.
- **Erreurs** : `400` si le corps n'est pas un objet valide.

Feux traduits (message mot pour mot) :

| Clé | Niveau | Message | Condition (Actualiser_Feux) |
|---|---|---|---|
| `Libelle` | 2 | `Libellé obligatoire!` | libellé vide (l. 31) |
| `ApportType` | 2 | `Type d'apport  obligatoire!` (deux espaces) | type d'apport ≤ 0 (l. 34) |
| `DateMVT` | 2 | `Date du transfert incorrecte` | date de départ invalide (l. 37) |
| `SiteOrigine` | 2 | `Site d'origine obligatoire!` | site d'origine ≤ 0 (l. 40) |
| `SiteDestination` | 2 | `Site de destination obligatoire!` | site de destination ≤ 0 (l. 43) |
| `MemeSites` | 2 | `Les sites d'origine et de destination doivent être différents` | destination > 0 et égale à l'origine (l. 47) |
| `Produit` | 2 | `Produit obligatoire!` | produit ≤ 0 (l. 51) |
| `ProduitApportType` | 2 | `Produit non autorisé pour ce type d'apport!` | aucun produit disponible pour (type d'apport, site d'origine, produit) (l. 65) |
| `Poids` | 2 | `Poids net obligatoire!` | produit `M` ou `S` et poids net = 0 (l. 72) |
| `Quantite` | 2, **débloquable** | `Le poids saisi est supérieur au poids disponible pour ce produit!` | `M`/`S` : poids arrondi à l'entier > disponible arrondi (l. 76) |
| `Volume` | 2 | `Volume obligatoire!` | produit `F`, `L` ou `V` et volume = 0 (l. 82) |
| `Quantite` | 2, **débloquable** | `Le volume saisi est supérieur au volume disponible pour ce produit!` | `F`/`L`/`V` : volume arrondi à 4 décimales > disponible (l. 86) |
| `Degre` | 2 | `Degré obligatoire!` | produit liquide (ni `M` ni `S`, type vide compris) et degré = 0 (l. 93) |
| `Alcp` | 2 | `Alcool puissance obligatoire!` | produit liquide et alcool pur = 0 (l. 96) |
| `SAI_NUM_TIMBRE` | 1 | `N° de timbre absent` | numéro de timbre vide (l. 101) |
| `SAI_NUM_DOC_ACCOMPAGNEMENT` | 1 | `N° d'accompagnement absent` | numéro d'accompagnement vide (l. 104) |

Le type du produit (`PRODUITS.TypeMLV`) est lu par le serveur à partir de `IDPRODUITS`. Le disponible vient de
`REQ_ProduitsPoidsVolumeDispo`. Son SQL n'est pas dans l'espace : elle est reconstituée d'après la décision du registre
(lot L1), dans `domain/rules/produits-disponibles.ts`. On renvoie une ligne par produit apporté (APPORTS) pour la
campagne, le type d'apport et le site d'origine. Le poids et le volume sont les apports, moins ce qui a déjà été transféré
depuis ce site (APPORT_TRANSFERT), sans compter le transfert en cours de modification. Les trois feux qui lisent le
disponible (`ProduitApportType` et les deux `Quantite`) s'allument.

## `GET /api/apport_transfert/produits-disponibles` — table des produits disponibles de la fiche

Équivalent de `Actualiser_tableProduitsDispo` (`Table_REQ_ProduitsPoidsVolumeDispo`).

- **Paramètres de l'adresse** : `idApportType`, `idSiteOrigine`, `idTransfert` (en modification seulement),
  `idProduit` (facultatif). La campagne est la campagne en cours.
- **Réponse `200`** : `{ "connu": true, "elements": [{ "IDPRODUITS", "CODE_PRODUIT", "LIBELLE", "TypeMLV", "POIDSNET", "VOLUME" }] }`.
  La campagne en cours est celle de la première société (SOCIETE.CampagneEnCours). Sans base, aucun apport n'est connu.
  `connu: false` (disponible inconnu) ne sert plus qu'aux tests.
- **Erreurs** : `400` si un paramètre n'est pas un entier.

## `POST /api/apport_transfert/creer` et `POST /api/apport_transfert/:id/modifier` — enregistrement de la fiche

La fiche transfert enregistre par ces deux routes (DEC-26 : écritures par cas d'usage, comme le lot L2). Les écritures
génériques `POST /api/apport_transfert` et `PUT /api/apport_transfert/:id` du contrat généré restent sans règle :
l'écran ne doit pas les utiliser.

- **Corps** : les champs de la fiche (schéma de la ressource). **Réponse** : `201` (`creer`) ou `200` (`modifier`),
  avec le transfert enregistré.
- Avant l'enregistrement, le serveur rejoue les feux : le premier feu rouge non débloquable refuse en `400` avec son
  message (Controle_Fiche_Local → Controle_Feux). Les feux orange ne bloquent pas. En modification, les feux portent
  sur l'enregistrement complet (valeurs enregistrées + champs envoyés). Transfert inconnu : `404`.
- **Feu rouge débloquable** (`Quantite`) : `409 confirmation_requise`, avec le message du feu. C'est l'équivalent de
  « Déverrouiller les erreurs bloquantes » : l'interface propose le déverrouillage et renvoie la même demande avec
  `?deverrouille=true`. Elle peut ajouter `&confirme=true` si la question SV8 a déjà reçu Oui.
- **Ordre en modification** (comme à l'origine) : la question de la liaison SV8 (Validation_Local) vient d'abord,
  puis le contrôle des feux (gclFiche:Validation).
- **`modifier` — liaison à l'apurement SV8** (Validation_Local l. 23) : si le site d'origine, le produit, le poids net ou
  le volume changent, et que le transfert est lié à des apports dans l'apurement SV8 (`APPORT_TRANSFERT_REPARTITION`),
  la réponse est `409 confirmation_requise`, avec la question :
  « Des éléments impactant les apports liés aux transferts dans l'apurement SV8 (site, produit, poids, volume) ont
  été modifiés. / Cette modification entraine la suppression de la liaison entre les transferts et les apports. /
  Vous devrez retourner dans l'apurement SV8 pour refaire cette liaison. / Confirmez-vous votre choix ? ».
  Avec `POST /api/apport_transfert/:id/modifier?confirme=true`, les liaisons sont supprimées puis la modification est
  enregistrée, dans une seule transaction. Avec la base, cette suppression répond aujourd'hui `501`
  « La suppression des liaisons de l’apurement SV8 n’est pas encore disponible. » (message de la cible), sans rien
  enregistrer. La raison : l'écriture appartient au lot L10, qui doit l'exposer par sa surface publique.
- Libellé automatique (GereLibelle) : c'est le rôle de l'écran. Tant que le libellé est vide ou égal au dernier
  libellé proposé, la fiche propose « Transfert d’apports[ de <produit affiché>][ du JJ/MM/AAAA] ». Le serveur ne
  le calcule pas.

## `DELETE /api/apport_transfert/:id`

Règles [COM-R1] et [COM-R2] (BDD.Controle_Avant_Modifications), appliquées seulement si
`Transfert_Avec_Relogement_Prod()` est vrai. Il faut pour cela que le module production soit actif et que le
paramètre `Dossier[Options]` / `TransfertApportRelogementProd` vaille 1 :

- `400` « Transfert N° <id>\nLa suppression des transferts d'apports n'est pas possible (opérations de relogements
  créées automatiquement) » si le transfert n'a pas d'opération de sortie (`IDOPERATIONS_ENTETES_SORTIE` = 0) ;
- `400` « Transfert N° <id>\nLa suppression des transferts d'apports n'est pas possible (opérations de relogements
  crées automatiquement sur un mois dont la DRM est clôturé) » si l'opération de sortie porte sur un mois
  (`OPERATIONS_ENTETES.AAAAMM`) inférieur ou égal au dernier dépôt de DRM (`Dossier[Options]` / `DRMDEPOTAAAAMM`).

Aujourd'hui, le module production est lu comme inactif (doublure provisoire, en attendant un port « modules actifs »
du socle) : la suppression n'est donc jamais refusée par ces deux règles. La confirmation générique « Supprimer ? »
de la liste reste à l'interface.

## `POST /api/bon_livraison` et `PUT /api/bon_livraison/:id`

Champs obligatoires (Fiche_BON_LIVRAISON.Controle_Fiche_Local l. 16-22) : numéro d'enveloppe, site, apporteur,
produit, transporteur, ville (commune de dépôt), quantité. Un nombre ou un identifiant à 0 compte comme vide, de
même qu'un texte fait seulement d'espaces. Refus `400` :
« Champs obligatoires non saisis : Numéro d'enveloppe, Site, … » (libellés d'origine, dans l'ordre de l'origine).
C'est un message de la cible : celui de l'origine n'est pas dans l'espace. En modification, le contrôle porte sur
le bon complet.

Saisie en cascade (« Nouveau (Ins.) ») : la fiche suivante reprend la date et le numéro d'enveloppe, le transporteur,
le site, le produit, le code postal et la ville du bon qui vient d'être enregistré (RADEnregistre_Local,
RADaffiche_local). C'est le comportement de l'écran ; le serveur n'a rien à faire.

`DELETE /api/bon_livraison/:id` : aucun contrôle à l'origine.

## Listes

`GET /api/apport_transfert` et `GET /api/bon_livraison` renvoient les lignes des tables. Les colonnes jointes des
listes d'origine (`REQ_Table_APPORT_TRANSFERT`, `Req_Table_BON_LIVRAISON` : libellés de site, de type d'apport, de
produit, raison sociale de l'apporteur et du transporteur…) se lisent par les ressources de référence. La raison :
le SQL de ces requêtes n'est pas dans l'espace. La colonne « Somme » est un total calculé par l'écran.

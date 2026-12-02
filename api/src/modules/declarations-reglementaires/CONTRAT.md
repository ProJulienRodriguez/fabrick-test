# Contrat d'API du module `declarations-reglementaires` (L3)

Les ressources `/api/etat_fragrimer_entete`, `/api/etat_fragrimer_detail`, `/api/etat_fragrimer_produits`,
`/api/etat_fragrimer_apporteurs`, `/api/etat_fragrimer_apports` et `/api/drm_compteurs_alcool_mensuel` gardent les
opérations génériques d'`openapi.json` (liste, lecture, création, modification, suppression), **sans règle**, comme
dans les autres lots. Les écritures des écrans passent par les cas d'usage ci-dessous (DEC-26), qui portent les règles
d'origine : l'interface doit les appeler à la place des écritures génériques.

À revoir par un expert avant mise en production.

## Conventions

- **Règle non respectée** : `400` `{ statusCode, message, error }` avec le message d'origine. **Introuvable** : `404`.
  **Non disponible** : `501` (message de la cible, signalé).
- **Confirmation (Oui/Non de l'origine)** : `409` avec `code: "confirmation_requise"` et la question d'origine pour
  message (`core/confirmation.ts`). L'interface pose la question ; sur Oui, elle renvoie la même demande avec
  `"confirme": true` ; sur Non, elle ne fait rien.
- **Mot de passe de niveau** ([COM-R6], `Demande_Autorisation`) : `409` avec `code: "autorisation_requise"` et le
  message `Mot de passe :`. L'interface demande le mot de passe (saisie masquée) et renvoie la demande avec `motDePasse`.
  Un mot de passe vide ferme la saisie sans message.
- **Mois** : chaîne `AAAAMM`. Les libellés de mois sont en minuscules (« février 2025 », `NuméroDeMoisVersLettre`).
- **Feux** : `niveau` 1 = orange (avertissement, n'empêche pas « Editer »), 2 = rouge (bloquant).

## Cas d'usage d'écriture (règles d'origine)

| Route | Corps / réponse | Règle | Refus |
|---|---|---|---|
| `POST /api/drm_compteurs_alcool_mensuel/creer` | colonnes de la ressource → `201` ligne créée | [COM-R273], [COM-R274], [COM-R275] (Cl_DRM_ENTETE.Controle_DRM, feux rouges) | `400` « Année mois de DRM non saisi », « Site de distillerie non saisi », « Site de distillerie sans recette douane » |
| `POST /api/drm_compteurs_alcool_mensuel/:id/supprimer` | — → `204` | mêmes règles, sur la ligne lue | idem ; `404` introuvable |
| `POST /api/etat_fragrimer_entete/creer` | colonnes de la ressource → `201` état créé | Table_ETAT_FRAGRIMER_ENTETE.Ouvre_Fiche (création), puis Controle_Fiche_Local | `400` « Le type d'apport pour les états France Agrimer n'est pas paramétré↵(Dans Etats France Agrimer / paramètres / préférences) » ; puis `400` « Saisie de la fiche incorrecte. Les champs * sont obligatoires. » ; `501` sans base (paramètres non branchés) |
| `POST /api/etat_fragrimer_entete/:id/modifier` | colonnes modifiées → `200` état enregistré | Fiche_ETAT_FRAGRIMER_ENTETE.Controle_Fiche_Local, sur la fiche complétée par la saisie | `400` « Saisie de la fiche incorrecte. Les champs * sont obligatoires. » ; `404` introuvable |

Champs obligatoires de Controle_Fiche_Local traduits : `LIBELLE`, `DateEtat`, `IDAPPORT_TYPE`,
`IDSITES_DISTILLERIES_Apport`, `ModeCalcul` (0 = non saisi). Le message est celui de la classe de fiche selon
l'hypothèse du référent du lot L7 (source `gclFiche` absente, DEC-11). La fiche FranceAgriMer (dialogue de la page
liste `#/etats-france-agrimer`) appelle `creer` pour « Nouveau » + « OK (F5) » et `:id/modifier` pour « OK (F5) »
en modification ; la suppression de la liste reste la route générique (aucune règle d'origine sur cette table).

## `POST /api/drm_compteurs_alcool_mensuel/controler-drm` — feux de l'édition de la DRM

Origine : FEN_DRM_Edition, `controles_champs` → Cl_DRM_ENTETE.Controle_DRM (procedures-3.md l. 1324-1377), appelé à
chaque changement de mois, d'année, de site ou de sous-entrepositaire. Lecture calculée : rien n'est enregistré.

- **Corps** : `{ "AAAAMM": "202503", "IDSITES_DISTILLERIES": 110 }` (`AAAAMM` = année + mois saisis ; vide ou absent
  autorisé : la règle [COM-R273] le signale).
- **Réponse `200`** : `{ "elements": [{ "cle", "niveau", "message" }], "generable": true|false }`, dans l'ordre de
  l'origine. `generable` = aucun feu rouge (« Editer » actif, `BtnOK..Grisé`).

| Règle | Clé | Niveau | Message |
|---|---|---|---|
| [COM-R273] | `AAAAMM_DRM` | 2 | `Année mois de DRM non saisi` |
| [COM-R274] | `SITES_DISTILLERIES_DRM` | 2 | `Site de distillerie non saisi` |
| [COM-R275] | `VITI_RECETTES_DOUANES_DRM` | 2 | `Site de distillerie sans recette douane` |
| [COM-R276] | `VALIDATIONDEPOT_DRM` | 1 | `D.R.M de Mars 2025 déjà déposée` (mois en lettres, majuscule initiale) |

- **Erreurs** : `400` corps invalide ; `400` « Le paramètre Dossier[Options] DRMDEPOTAAAAMM n'est pas défini comme un
  paramètre valide » ; `501` sans base (paramètres non branchés).
- « DRM déposée » est une déduction (Controle_DepotDRM) : le dernier mois de dépôt validé est non vide et
  supérieur ou égal au mois de la DRM.

## `POST /api/drm_compteurs_alcool_mensuel/generer-drm` — « Actualiser (F5) » et « Editer »

Origine : RAD_VALIDE → Cl_DRM_ENTETE.Genere_DRM (procedures.md l. 297-349), dans l'ordre : Controle_DRM,
Charge_ET_Ventile_Mois_Precedent, Charge_Mois_EnCours, Actualise_Valeurs_Operation (DRM non déposée),
Actualise_Valeurs_Compteurs_Alcool_Mensuel, Ventile_Mois_EnCours. Écritures dans une seule transaction.
Requêtes déduites selon l'hypothèse du référent (SQL des .WDR absent) : voir `domain/rules/generation-drm.ts`.

- **Corps** :
  `{ "AAAAMM": "202503", "IDSITES_DISTILLERIES": 110, "IDSOUS_ENTREPOSITAIRES"?: 0, "tousSousEntrepositaires"?: false, "typeDrm"?: 1, "typeEtat"?: 1, "masquerMatierePremiere"?: false, "masquerAlcool"?: false, "masquerProduitFini"?: false }`
  (`typeDrm` = Sel_Detaillee 1 à 3 ; `typeEtat` = Combo_format ; `IDSOUS_ENTREPOSITAIRES` 0 = aucun ; `tousSousEntrepositaires` = ligne « Tous »).
- **Réponse `200`** :
  `{ "elements": [feux, dont l'orange [COM-R276]], "lignes": [LigneDrm], "presenceManquant": bool, "droits": { "SS_HLAP", "DC_HLAP", "DC_HL", "DC_HLAP_Demi_Droit" : { base, tarif, total } }, "compteursActualises": bool, "lignesOperationsActualisees": n }`.
  `LigneDrm` : `IDPRODUITS_DOUANES`, `IDFAMILLES_PRODUITS_DOUANES`, `LIBELLE_PRODUITS_DOUANES`, `ID_CATEGORIE_PRODUIT`
  (colonne Catégorie : identifiant, code de tTab_CategorieProduit inconnu), `LIBELLE_UNITE_1`, `TypeMLV`,
  `DRM_LiesVin_En_ALCP`, et `quantites[rubrique] = { qte, piquette, alcoolPuissance }` pour les rubriques
  `STOCK_DEBUT`, `ACHAT`, `APPORT`, `MISE_EN_OEUVRE_ENTREE`, `DIVERS_ENTREE`, `ENTREE`, `MISE_EN_OEUVRE_SORTIE`,
  `DAA_DAEE_DAC_SORTIE`, `DSA_SORTIE`, `CF_SORTIE`, `DEMIDROIT_SORTIE`, `DIVERS_SORTIE`, `SORTIE`, `STOCK_FIN`, `MANQUANT`
  (colonnes de TableDRM ; la colonne Manquant n'est visible que si `presenceManquant`). Une ligne en alcool pur
  (« hlAP ») suit la ligne d'un produit douane dont `DRM_LiesVin_En_ALCP` est vrai, avec les valeurs `alcoolPuissance`.
- **Erreurs** : `400` premier message rouge de Controle_DRM ([COM-R273] à [COM-R275]) ; `501` « Le stock de début de
  la DRM n’est pas encore disponible. » et « L’actualisation des opérations de la DRM n’est pas encore disponible. »
  (messages de la cible) avec la base, tant que operations-de-cave n'expose pas `StockAuPort` et l'actualisation des
  opérations dans sa surface `public/`.
- **À reprendre** : PDF `Etat_DRM` / `Etat_DRM_douence` d'« Editer » (port « produire un document », DEC-16) ; valeurs
  des catégories de produit, du type de sortie « consommation familiale », du nombre de décimales de volume, de
  `DRM_LiesVin_En_ALCP` et de l'ordre d'édition `m_ORDRE_REGIE`.

## `GET /api/drm_compteurs_alcool_mensuel/depot-drm` — ouverture de la validation du dépôt

Origine : Fen_DRMDepot, fin d'initialisation → Gestion_DRM.Renvoi_DernierMoisValide (procedures-2.md l. 933-979).

- **Réponse `200`** :
  `{ "dernierMoisValide": "202501", "premiereCloture": false, "moisAValider": "202502", "libelleMoisValide": "janvier 2025", "libelleMoisAValider": "février 2025", "prochainMoisDrm": "202502" }`
  - `premiereCloture` : aucun dépôt validé → `libelleMoisValide` = « Aucun », dernier mois validé = mois du jour − 2,
    « Dévalider » grisé et calendrier (`Btn_Calendrier`) visible.
  - `prochainMoisDrm` : mois proposé à l'ouverture de l'édition de la DRM (dernier dépôt + 1 ; vide sans dépôt).
- **Erreurs** : `400` « Le paramètre Dossier[Options] DRMDEPOTAAAAMM n'est pas défini comme un paramètre valide »
  (l'origine ferme alors l'écran sans message).
- **Sans base** (API en mémoire de la recette) : DRMDEPOTAAAAMM est tenu en mémoire par le lot, avec la valeur du jeu
  d'essai du socle (« 202501 », socle.sql l. 119), lu et écrit avec les mêmes contrôles
  (`infrastructure/recette/parametre-depot-drm-sans-base.ts`) ; les autres paramètres restent ceux du socle. À retirer
  quand la doublure du socle (`core/socle/parametres-recette.ts`) portera ce paramètre.

## Jeu d'essai sans base

Sans base, les états FranceAgriMer 100 à 105, leurs sélections et le détail de l'annexe 100 sont amorcés en mémoire au
démarrage (`infrastructure/recette/amorcage-jeu-essai.ts`, mêmes lignes que `database/jeu-essai/declarations-reglementaires.sql`).
« Nouveau » lit SYS_PARAMS_DEFINITIONS, SYS_PARAMS_VALEURS et APPORT_TYPE, tables de `referentiel` et de
`stocks-et-cuverie` : leur amorçage en mémoire revient à ces modules (DECISIONS-AUTRES-LOTS.md l. 1117).

## `POST /api/drm_compteurs_alcool_mensuel/valider-depot-drm` — « Valider (Entrée) »

Origine : Fen_DRMDepot.RAD_VALIDE. Écrit « Dossier[Options] » DRMDEPOTAAAAMM par le port « paramètres » du socle
(DEC-13), avec ses contrôles [COM-R127] à [COM-R138].

- **Corps** : `{ "moisAValider"?: "AAAAMM", "confirme"?: true }`. `moisAValider` (mois choisi au calendrier) n'est
  pris en compte qu'à la première clôture ; sinon le serveur valide le mois suivant le dernier mois validé.
- **Réponse `200`** : l'état relu (même forme que `GET depot-drm`).
- **Refus, dans l'ordre** :

| Règle | Refus |
|---|---|
| [DR-R1] | `400` « Mois invalide » (mois hors 1..12) |
| [DR-R2] | `400` « Mois invalide » (année hors 1980..2100) |
| [DR-R3] | `400` « Mois de régie actuel mars 2025↵Validation dépôt DRM pour le mois de avril 2025 non autorisé ! » (mois postérieur au mois du jour) |
| [DR-R4] | `409 confirmation_requise` « Confirmez-vous la validation du dépôt de DRM pour le mois de février 2025 ? » → renvoyer avec `confirme: true` |

## `POST /api/drm_compteurs_alcool_mensuel/devalider-depot-drm` — « Dévalider »

Origine : Fen_DRMDepot, Btn_Devalider → Demande_Autorisation(3) puis RAD_DEVALIDE.

- **Corps** : `{ "motDePasse"?: "…", "confirme"?: true }`.
- **Réponse `200`** : l'état relu ; dernier mois validé reculé d'un mois. À la première clôture, rien n'est modifié
  (l'origine grise d'ailleurs le bouton).
- **Refus, dans l'ordre** :

| Règle | Refus |
|---|---|
| [DR-R5] / [COM-R6] | `409 autorisation_requise` « Mot de passe : » → renvoyer avec `motDePasse` ; puis `400` « Accès protégé niveau 3 refusé. » |
| [DR-R6] / [DR-R7] | `400` « Mois invalide » |
| [DR-R8] | `409 confirmation_requise` « Confirmez-vous la dévalidation du dépôt de DRM du mois de février 2025 ? » (bouton par défaut : Non) → renvoyer avec `motDePasse` et `confirme: true` |

## Surfaces attendues d'autres modules

- **operations-de-cave `public/`** : `StockAuPort.lire(dateHeure, { site, sousEntrepositaire, produit })` (hypothèse
  StockAu) et une écriture « actualiser les opérations de la DRM » (Actualise_Valeurs_Operation). Ports locaux :
  `StockAuDrmPort`, `ActualisationOperationsDrmPort` (`application/ports/donnees-drm.port.ts`). Écart à signaler :
  DEC-32 attribue OPERATIONS_ENTETES, OPERATIONS_LIGNES et STOCKS_PRODUITS à L3, mais leur code est dans operations-de-cave.

## Non couvert (À reprendre)

- Fiche FranceAgriMer : champs obligatoires selon le mode de calcul et le type d'état (valeurs des constantes
  `nModeCalculFrAgri_*` et `sFrAgrimer*` absentes), recalcul du détail (`Gestion_EtatsFranceAgrimer.CalculerDetail`),
  écriture des sélections apports / apporteurs / produits (`RADApres_Enregistrement`) : les tables de sélection
  s'écrivent pour l'instant par leurs routes génériques.
- Compilation annuelle des expéditions d'alcool (Fen_Export_Sorties) et DTI+ (ComposantDTI) : aucune opération ajoutée.

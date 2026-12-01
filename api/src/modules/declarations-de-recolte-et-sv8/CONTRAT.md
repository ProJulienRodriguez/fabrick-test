# Contrat d'API du module `declarations-de-recolte-et-sv8` (L10)

Les ressources `/api/alcool_obtenu` et `/api/apport_transfert_repartition` gardent les opérations génériques
d'`openapi.json` (liste, lecture, création, modification, suppression), sans règle à l'origine. Ce document décrit les
opérations ajoutées pour l'écran **Apurement SV8** (`apurement-sv8`, `#/apurement-sv8`).

## Conventions

- Règle non respectée : `400` avec le message d'origine (`{ statusCode, message, error }`). Introuvable : `404`.
  Fonction non disponible : `501` (message de la cible, signalé).
- Feux tricolores : `niveau` 0 = vert (information), 1 = orange, 2 = rouge. `feu` : `AlcoolObtenu`, `Transferts`,
  `Degre`, `RepartitionObtenu`, `CtrlSV8` (feux des onglets) ou `Global` (feu de l'écran).
- Nombres : nombre JSON ou texte (`"12,5"` accepté) ; vide = 0.

## `GET /api/alcool_obtenu/apurement-sv8?idSiteTravail=` — lecture de l'apurement SV8

Équivalent d'`Initialiser_Ecran` → `Charger_Objet` → `Charger_DonnesGlobales` (lecture seule, campagne en cours lue
par le serveur ; 0 = tous les sites). Sans campagne en cours : réponse vide. Calculs : `domain/rules/calculs-apurement-sv8.ts`.

- **Sélection** : apports de la campagne non annulés, du type d'apport du paramètre `Apports[ApurementSV8]` /
  `TypeApport` ; « ID_REPARTION = 0 ou fictif » d'un côté, apports de groupement de l'autre ; transferts de la campagne
  du même type (TypeMLV lu sur le produit). Un site choisi limite aux transferts qui en partent ou y arrivent, aux
  apports des sites concernés et aux apports liés à ces transferts.
- **Réponse `200`** : `{ lignes, apporteurs, transferts, apports, messages? }`, triés comme à l'origine (lignes par site
  puis M/L/V, apporteurs par raison sociale, transferts par type, destination, origine ; apports par site, produit, date).
  - `lignes` : trois lignes M, L, V par site ayant un apport ou un transfert. Champs du corps de `controler-apurement-sv8`
    (dont `controleTransfertsIn/Out` = `Ctrl_transfertIn/Out`, `controleAlcoolObtenu` = `Ctrl_AlcoolObtenuOK`, -1 à 2),
    plus `KgApport`, `VolApport`, `AlcpApport`, `AlcpApportAnalyse`, `AlcpApportNonAnalyse`, `KgTransfertIn/Out`,
    `HLTransfertIn/Out`, `AlcpTransfertIn/Out`, `NbTrsIn/Out`, `DegreMoyen` (`CalculTotal`), `DegreObtenu`,
    `DegreObtenuNonarrondi`, `DoitEtreAffecte` (ligne ALCOOL_OBTENU, 0 / faux si absente).
    **Déduction à relire** : `clApurementSV8_DetailMLVSite.Charger` est absente de l'espace ; les agrégats d'apports
    (poids, volume, ALCP analysé ou non, nombres sans degré, non analysés, groupements, répartis sans degré) sont déduits
    des noms des colonnes.
  - `apporteurs` : apporteurs du SV8 de la campagne (ALCLIV ≠ 0) ou des apports sélectionnés ; `rSV8` (somme ALCLIV,
    `Req_Somme_SV8` déduite), totaux de `calculer_totaux` (`rALCP_M/L/V/total`, `rALCObtenu_M/L/V/total`, écarts) et
    `apports` (`IDAPPORTS`, site, M/L/V, `ALCOOLOBTENUHorsTransport`). `rAffectable` suit la structure de
    `calculer_totaux` (apport compté si obtenu hors transport > 0, répartitions toujours, moins 0,0001), mais
    **À reprendre** : `DonneAffectable` est absente de l'espace et vaut 0 (fonction `donneAffectable`, seul endroit à
    remplacer). Conséquence : [DEC-R19] (rouge) au lieu de [DEC-R18] (orange), même message.
  - `transferts` : champs du transfert, `degreCible` / `degreCibleNonArrondi` (`DonneDegréNonArrondi` : ligne
    destination, sinon ALCOOL_OBTENU du site d'origine), `apportsAffectables { superieurs, inferieurs, tous }`
    (`RechercheApportsAffectables`, paramètre `PasCtrlDateApport`), `apportsLies` (APPORT_TRANSFERT_REPARTITION).
    `tous` vide : l'écran affiche « Il n'y a pas d'apports affectable pour les transferts de ce site. ».
  - `apports` : `tabApportsGlobal` avec l'apporteur et `reste` (`DonneQteReste` : volume si liquide, sinon poids, moins
    les répartitions).
  - `messages` : messages d'origine affichés sans arrêter la lecture — [COM-R5] « Le paramètre Apports[ApurementSV8]
    TypeApport n'est pas défini comme un paramètre valide » (valeur vide utilisée, comme à l'origine).
- **Erreurs** : `400` si `idSiteTravail` n'est pas un entier positif ou nul ; `400` refus de la base.
- Les tables des autres modules (APPORTS, APPORT_TRANSFERT, SV8_VOLUME, APPORTEURS, PRODUITS, SITES_DISTILLERIES) sont
  lues sur données reprises (DEC-04) par `DonneesApurementSv8Port` ; sans base, la doublure rend des listes vides.

## `GET /api/alcool_obtenu/ajustement-sv8?idApporteurApure=&idApporteurNonApure=` — Ajustement obtenu

Équivalent de `Ajuster_SV8Apporteur` → `ajustement-obtenu` → `RemplirDetail` → `CalculerValeurs`
(procedures-3.md l. 235-272, 2882-2922). Lecture seule, tous les sites, campagne en cours. L'écran Apurement ouvre
l'ajustement avec l'apporteur choisi d'un côté et 0 de l'autre (`rDiffObtenu_SV8 > 0` : apporteur non apuré).

- **Paramètres** : `idApporteurApure`, `idApporteurNonApure` (entiers ≥ 0, 0 ou absent = aucun).
- **Réponse `200`** : `{ apporteurApure?, apporteurNonApure?, detail: [{ nIdsite, sTypeMLV, rAffectable, rObtenuNonApure,
  rObtenuApure, rALCPNonApure, rALCPApure, rDispo }] }`. Apporteurs : mêmes champs que `apporteurs` de la lecture de
  l'apurement. `detail` vide si l'un des deux apporteurs manque, ou sans campagne en cours (alors sans apporteur).
  - Lignes : apport à obtenu hors transport positif sur (site de l'apport, M/L/V) ; chaque répartition sur (site
    destination du transfert, M/L/V de l'apport), dans l'ordre de rencontre (non apuré puis apuré).
  - `rALCP*` : alcool de la quantité restante des apports (`Calculer_ALCPReste`) plus ALCP des répartitions ; pour les
    apports non apurés, déduction (posé par `DonneAffectable` à l'origine).
  - `rDispo` = Arrondi(Division(`rDiffObtenu_SV8` de l'apuré × `rObtenuApure`, `rALCObtenu_total` de l'apuré), 4), moins
    0,0001 s'il atteint 0,0001.
  - **À reprendre** : `rAffectable` = 0 (`DonneAffectable` absente) : toutes les lignes de l'écran sont grisées
    (fen_ajustementobtenu_sv8.md l. 127).
- **Erreurs** : `400` paramètre non entier ou négatif ; `400` refus de la base.

## `POST /api/alcool_obtenu/controler-apurement-sv8` — feux de l'apurement SV8

Équivalent de `controles_champs` (appelé à l'ouverture, par « Actualiser », après chaque affectation et chaque
enregistrement, à la sortie des colonnes alcool obtenu / degré et des bornes). Lecture calculée : rien n'est enregistré.

- **Corps** :
  `{ idSiteTravail, prctMin?, prctMax?, alcoolObtenuModifie, degresModifies, transfertsModifies, lignes: [...], apporteurs: [...] }`
  - `idSiteTravail` : site ouvert (0 = tous les sites).
  - `prctMin` / `prctMax` : bornes saisies (`SAI_PrctMinObtenu` / `SAI_PrctMaxObtenu`). Absentes, le serveur lit les
    paramètres `Apports[ApurementSV8]` / `CtrlPrctMinALCP` et `CtrlPrctMaxALCP` (Initialiser_Ecran) : l'écran les obtient
    ainsi à l'ouverture. Valeurs tronquées à l'entier (variables entières de l'origine).
  - `*Modifie(s)` : modifications non enregistrées des onglets alcool obtenu, degrés, transferts (`EstModifie(Vrai, Faux, Faux)`).
  - `lignes` (Table_tabDetailMLVSite) : `IDSITES_DISTILLERIES`, `libelleSite` (libellé affiché), `TypeMLV`, `KgTotal`,
    `HLTotal`, `HLAlcoolObtenu`, `ALCPTotal`, `NbApportSansDegre`, `GPSansDeg`, `RepSansDeg`, `NbApportNonAnalyse`,
    `GPNonAnalyse`, `controleTransfertsIn`, `controleTransfertsOut`, `controleAlcoolObtenu` (-1, 0, 1 ou 2 : résultats de
    `Controle_TransfertsIn`, `Controle_TransfertsOut`, `ControleAlcoolObtenuOK`).
  - `apporteurs` (Table_tabApporteurs) : `IDAPPORTEURS`, `RAISON_SOCIALE`, `CODE_APPORTEUR`, `rSV8`, `rDiffALCP_SV8`,
    `rDiffObtenu_SV8`, `rAffectable`.
- **Réponse `200`** : `{ "elements": [{ "feu", "cle", "niveau", "message" }] }`, dans l'ordre de l'origine.
- **Erreurs** : `400` corps invalide ; `400` « Le paramètre Apports[ApurementSV8] CtrlPrctMinALCP n'est pas défini comme
  un paramètre valide » ([COM-R5]/[COM-R7]) ; `501` si la lecture des paramètres n'est pas branchée (sans base) — l'écran
  envoie alors `prctMin` / `prctMax`.

| Règle | Feu, niveau | Message (`sLib` = « libellé du site (M/L/V) ») |
|---|---|---|
| [DEC-R6] | AlcoolObtenu, 2 | `sLib alcool obtenu saisi sans apports` |
| [DEC-R7] | AlcoolObtenu, 2 | `sLib non saisi malgré la présence d'apports!` |
| [DEC-R8] | AlcoolObtenu, 1 | `sLib degré à affecter` |
| [DEC-R9] | AlcoolObtenu, 2 | `sLib en dehors de la zone cible` (hors [ArrondiSupérieur(min×AP/100, 4) ; ArrondiSupérieur(max×AP/100, 4)], bornes incluses) |
| [DEC-R10] / [DEC-R12] | Transferts, 2 | `sLib: Transfert(s) entrant(s) / sortant(s) non affecté(s) , le traitement peut être lancé)` |
| [DEC-R11] / [DEC-R13] | Transferts, 2 | `sLib: Transfert(s) entrant(s) / sortant(s) non affecté(s) , Apports d'origine sans degré ou Degré obtenu destination non saisi, le traitement NE peut PAS être lancé` |
| [DEC-R14] | Degre, 2 | `sLib:<total> apports sans degré` |
| [DEC-R15] | Degre, 0 | `sLib:<total> apports avec degré non analysé` |
| [DEC-R16] | RepartitionObtenu, 2 | `sLib: la répartition de l'alcool obtenu doit être effectuée` |
| [DEC-R17] | CtrlSV8, 2 | `Raison sociale (code) : Alcool puissance < SV8 !!!` |
| [DEC-R18] / [DEC-R19] | CtrlSV8, 2 | `Raison sociale (code) : Alcool obtenu < SV8 !!!` (orange / rouge dans la cellule selon `rAffectable`) |
| [DEC-R20] / [DEC-R21] / [DEC-R22] | Global, 0 / 1 / 2 | `Tous les apporteurs apurent` / `Présence d'apporteurs sans SV8` / `Certains apporteurs n'apurent pas` |
| [DEC-R23] | Global, 1 | `Contrôle SV8 / apporteur inaccessible si un seul site sélectionné` |
| [DEC-R24] | Global, 2 | `Contrôle SV8 / apporteur inaccessible: enregistrez les modifications saisies` |
| [DEC-R25] | Global, 2 | `Contrôle SV8 / apporteur inaccessible: anomalies sur les phases précédentes` |
| [DEC-R26] / [DEC-R27] | Global, 0 / 2 | `Alcool obtenu OK` / `Anomalies sur l'alcool obtenu` |
| [DEC-R28] / [DEC-R29] | Global, 0 / 2 | `Transferts OK` / `Anomalies sur les transferts` |
| [DEC-R30] / [DEC-R31] / [DEC-R32] | Global, 0 / 0 / 2 | `Degrés affectés OK (présence de degrés non analysés)` / `Degrés affectés OK` / `Il reste des degrés non affectés` |
| [DEC-R33] / [DEC-R34] | Global, 0 / 2 | `Transferts OK` (sic, origine) / `Répartition de l'alcool obtenu à effectuer` |
| [DEC-R35] | Global, 2 | `Il faut enregistrer les modifications avant de passer à la répartition de l'alcool obtenu` |

Les éléments `CtrlSV8` et les bilans [DEC-R20] à [DEC-R22] ne sont produits que si l'onglet 5 est accessible (aucune
anomalie précédente, tous sites, aucune modification en cours). Le front en déduit aussi l'onglet 5 grisé. Les couleurs
des cellules et des onglets restent à l'écran (mêmes conditions).

## `POST /api/alcool_obtenu/enregistrer-apurement-sv8` — « Enregistrer » de l'onglet alcool obtenu

Équivalent de `Enreg_AlcoolObtenu` → `Enregistre_VOLAlcoolObtenu` → `Enregistre_VolAlcool_Obtenu`.

- **Corps** : `{ "lignes": [{ IDSITES_DISTILLERIES, TypeMLV, HLAlcoolObtenu, DegreObtenu, DegreObtenuNonarrondi, modifie }] }`
  (toutes les lignes de l'écran ; `modifie` = ligne saisie depuis le dernier enregistrement). La campagne est la
  campagne en cours, lue par le serveur (SOCIETE.CampagneEnCours) ; l'écran ne l'envoie pas.
- **Réponse `200`** : `{ "elements": [lignes ALCOOL_OBTENU enregistrées] }`. Chaque ligne (campagne, site, M/L/V) est
  modifiée, ou créée avec `DoitEtreAffecte = true` ; une seule transaction.
- **Erreurs** : `400` « Aucune modification n'a été effectuée sur l'alcool obtenu » si aucune ligne n'a `modifie`
  (Info à l'origine) ; `501` « La campagne en cours n'est pas connue. » (message de la cible) sans société enregistrée
  ou sans base ; `400` corps invalide ou refus de la base.

## `POST /api/alcool_obtenu/enregistrer-affectation-sv8` — « Enregistrer » de la répartition de l'alcool obtenu

Équivalent de `Enreg_AffectationObtenu`.

- **Corps** : `{ "lignes": [{ IDSITES_DISTILLERIES, TypeMLV, repartitionEffectuee }] }`.
- **Erreurs** : `400` « Aucune modification n'a été effectuée sur la répartition de l'alcool obtenu » ([DEC-R44]) si
  aucune ligne n'a `repartitionEffectuee` ; sinon `501` « L'enregistrement de la répartition de l'alcool obtenu n'est pas
  encore disponible. » (message de la cible) : l'écriture de l'obtenu dans les apports et les transferts
  (`EnregistrerObtenu`) n'est pas décrite dans l'espace.

## `POST /api/apport_transfert_repartition/enregistrer` — « Enregistrer » de l'onglet transferts

Équivalent de `Enreg_Transferts` → `Enregistre_Transferts` → `Enregistrer_Repartition` de chaque transfert.

- **Corps** : `{ "transferts": [{ "IDAPPORT_TRANSFERT": 1, "apportsLies": [{ IDAPPORTS, POIDSNET, VOLUME, ALCP, ALCOOLOBTENU }] }] }`
  : les transferts modifiés, chacun avec la liste complète de ses apports liés.
- **Réponse `200`** : `{ "crees": n, "modifies": n, "supprimes": n }`. Pour chaque transfert : les liaisons retrouvées
  (même apport) sont modifiées, les autres supprimées, les nouvelles ajoutées ; une seule transaction.
- **Erreurs** : `400` « Aucune modification n'a été effectuée sur les transferts » ([DEC-R37]) si `transferts` est vide ;
  `400` corps invalide ou refus de la base (contrainte d'unicité transfert × apport, clés étrangères).

## Surface publique (`public/index.ts`)

`LiaisonsApurementSv8Gateway` (exportée par `DeclarationsDeRecolteEtSv8Module`) : `liaisonsExistent(idTransfert)` et
`supprimerLiaisons(idTransfert)` (DELETE des liaisons d'un transfert, dans la transaction du cœur en cours). Elle est
destinée au lot L1 (Fiche transfert, Validation_Local), qui la branche de son côté.

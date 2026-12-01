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

Équivalent d'`Initialiser_Ecran` → `Charger_Objet` (lecture seule, campagne en cours lue par le serveur ; 0 = tous les
sites). Réponse `200` : `{ lignes, apporteurs, transferts, apports }`, triés comme à l'origine (lignes par site puis
M/L/V, apporteurs par raison sociale, transferts par type, destination, origine). Les données viennent du port
`DonneesApurementSv8Port` ; les apports (L15) et transferts (L1) n'ayant pas encore de surface publique, la doublure
branchée rend des listes vides (l'écran s'ouvre sans ligne, comme l'origine sans apport ni transfert).
À reprendre : calculs de `Charger_DonnesGlobales`, `clApurementSV8_DetailMLVSite.Charger` et `CalculerApporteurs` dès
que ces surfaces existent. `400` si `idSiteTravail` n'est pas un entier positif ou nul.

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

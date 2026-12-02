# Contrat d'API du module `parts-sociales` (L11)

La ressource `/api/parts_historique_mvt` garde les opérations génériques d'`openapi.json` (liste, lecture, création,
modification, suppression), **sans règle**, comme les autres modules (DEC-26 : écritures par cas d'usage). Les écrans du
lot écrivent par les opérations ajoutées, qui portent les règles : `creer`, `:id/modifier`, `:id/supprimer`,
`supprimer` (sélection), `:id/devalider`, `arreter`, et les lectures `controle-sur-dr` et `export-ag`.

À revoir par un expert avant mise en production.

## Conventions

- **Règle non respectée** : `400`, avec le message d'origine (`{ statusCode, message, error }`). Un message sur deux
  lignes (Erreur/Info d'origine à deux paramètres) est séparé par `\n`. **Introuvable** : `404`.
- **Confirmation (OuiNon / Dialogue de l'origine)** : `409`, avec `code: "confirmation_requise"` et la question d'origine en
  message. L'interface pose la question (`QuestionOuiNon`) ; sur Oui, elle renvoie la même demande avec la confirmation
  indiquée pour chaque opération ; sur Non, elle ne fait rien.
- **Mot de passe de niveau (Demande_Autorisation)** : `409`, avec `code: "autorisation_requise"` et la question
  `Mot de passe :` tant que `motDePasse` est vide ; l'interface demande le mot de passe (saisie masquée) et renvoie la
  demande avec `motDePasse`. Niveau refusé : `400` `Accès protégé niveau 3 refusé.`.

## Création et modification (`POST /api/parts_historique_mvt/creer`, `POST /api/parts_historique_mvt/:id/modifier`)

Fiche mouvement part sociale (`liste-de-l-historique-des-parts-fiche`, OK F5 et Nouveau). Corps : celui de la création générique
(colonnes de la table). Réponse `201` (creer) ou `200` (modifier) : le mouvement enregistré. En modification, les colonnes
absentes du corps gardent leur valeur.

Avant d'enregistrer, le serveur applique, dans l'ordre :

1. **Maj_champ** (l. 767-810) : d'après le code mouvement (`PARTS_CODEMVT`), le crédit est saisissable si `SENS = "C"`,
   le débit sinon ; la contrepartie si `CONTREPARTIE`. Sans code ou code introuvable, aucun des trois. Un champ non
   saisissable est **enregistré à 0** (`IDAPPORTEURS_CONTREPARTIE` à « aucun »). L'interface grise ces champs de la même façon.
2. **Champs obligatoires** (Controle_Fiche_Local l. 22-39) : campagne, date, part, mouvement, apporteur, et le crédit, le
   débit ou la contrepartie quand ils sont saisissables (une valeur à 0 est « non saisie »). Refus :
   `Saisie de la fiche incorrecte.\nLes champs * sont obligatoires.`
3. **Création seulement** (l. 57) : date du mouvement ≤ date du dernier arrêté (paramètre `Parts[Préférences]` /
   `DateDernierArrete`, sinon date du dernier mouvement principal validé) → `Date du mouvement antérieure au dernier arrété des parts (JJ/MM/AAAA)`.
   Le paramètre doit être défini (`SYS_PARAMS_DEFINITIONS`), sinon `Le paramètre Parts[Préférences] DateDernierArrete n'est pas défini comme un paramètre valide`.
4. **Solde de parts** (l. 71 et 78), si le code mouvement a une contrepartie : au crédit, solde de l'apporteur < crédit ;
   au débit, solde de la contrepartie < débit → `<code apporteur> ne possède que <solde> part(s)` (solde de la campagne en cours).
5. **Modification seulement** (RADAffiche) : un mouvement de contrepartie (`NUM_ORDRE` finissant par `2`) ou validé est
   refusé : `Mouvement de contrepartie (modification impossible)` ou `Mouvement validé (modification impossible)`.
   Une contrepartie n'est jamais modifiable directement. L'interface ouvre ces mouvements en consultation, avec le même message.

**Numéro d'ordre et contrepartie** (mise en œuvre standard décidée par le référent ; code d'origine de
Trigger_PARTS_HISTORIQUE_MVT et Genere_Mouvement_Contre_Partie absent), dans une transaction :

- **Création** : `NUM_ORDRE` est généré par le serveur (la valeur envoyée est ignorée) : plus grand préfixe numérique
  existant + 1 (zéros de tête gardés), suivi de `1`. Deux créations simultanées : la seconde reçoit `409`
  `L'enregistrement est en cours de modification sur un autre poste.` et peut être relancée.
- Si le code mouvement a une contrepartie et que `IDAPPORTEURS_CONTREPARTIE` est renseigné, un **mouvement de contrepartie**
  est créé au même préfixe suivi de `2` : apporteur et contrepartie inversés, débit et crédit permutés, mêmes campagne,
  date, part, code mouvement, libellé, folio et observation, non validé.
- **Modification** : `NUM_ORDRE` n'est jamais modifié ; la contrepartie est recalculée (créée, mise à jour, ou supprimée
  si le code mouvement n'en prévoit plus).

Le libellé proposé (« X de A à B ») et le choix d'un libellé type restent des aides de saisie de l'interface.

## `POST /api/parts_historique_mvt/:id/supprimer` — supprimer un mouvement

Fiche Apporteur › onglet des parts › Enlever / Supprimer (L10), et fiche mouvement. **Remplace le bouchon
`supprimerMouvement` de la Fiche Apporteur** : l'interface appelle cette route avec l'identifiant `IDPARTS_HISTORIQUE` de
la ligne choisie. Origine : `BDD.Controle_Avant_Modifications(PARTS_HISTORIQUE_MVT, filtre, 3)` (docs/origine/procedures.md
l. 59-74, 140-142), après `OuiNon` de la fiche apporteur.

- **Corps** : `{ "confirme": true }` (sans corps ou `confirme` absent : question).
- **Réponse `204`** : le mouvement est supprimé (sa contrepartie éventuelle n'est pas touchée : sort de la contrepartie à
  la suppression « à relire » par l'atelier métier, DECISIONS.md, question du lot L11 sur `Genere_Mouvement_Contre_Partie`).
- **Ordre des contrôles et erreurs** :
  1. `409` `code: "confirmation_requise"`, message `Supprimer ce mouvement de part sociale ?` tant que `confirme` n'est pas
     vrai ([APP2-R40]). Oui → renvoyer la demande avec `{ "confirme": true }` ; Non → ne rien faire.
  2. `404` `PARTS_HISTORIQUE_MVT <id> introuvable` (message de la cible).
  3. [COM-R37] `NUM_ORDRE` finissant par `2` (mouvement de contrepartie) : `400`
     `La sélection possède des mouvements de contrepartie\nSuppression impossible` (Info à deux paramètres : deux lignes).
  4. [COM-R38] mouvement validé (`MOUVEMENT_VALIDE`) : `400` `La sélection possède des mouvements validés\nSuppression impossible`.
- [COM-R6] **Aucun mot de passe n'est demandé** : dans `Controle_Avant_Modifications`, `bDemandePassWord` reste à Faux
  pour `PARTS_HISTORIQUE_MVT` (l. 45, 140-142) ; `Demande_Autorisation` ne sert qu'à `PREFACTURES_ENTETES` (l. 109-131).
  L'interface n'affiche donc pas de saisie de mot de passe pour cette suppression. Le mot de passe de niveau 3 ne sert
  qu'à « Dévalider » (voir plus bas).

## `POST /api/parts_historique_mvt/supprimer` — supprimer la sélection de la liste

Table_PARTS_HISTORIQUE_MVT › « Supprimer (Suppr) ». Réponse `204`.

- **Corps** : `{ "ids": ["100", "103"], "confirme": true }`.
- `ids` vide : `400` `Aucune ligne sélectionnée dans la liste en cours`.
- Sans `confirme` : `409 confirmation_requise`, message `Confirmez vous la suppression des lignes sélectionnées ?`
  (bouton « Supprimer »).
- [COM-R37] puis [COM-R38] sur **toute** la sélection avant de supprimer : un seul mouvement refusé et rien n'est supprimé.

## `POST /api/parts_historique_mvt/:id/devalider` — dévalider un mouvement

Fiche mouvement part sociale › « Dévalider » (Btn_Debloque). Bouton visible seulement pour un mouvement validé dont
`NUM_ORDRE` finit par `1`, fiche ouverte en modification (RADAffiche ; condition d'affichage, non contrôlée par le serveur).

- **Corps** : `{ "motDePasse": "…" }`.
- **Réponse `200`** : le mouvement, `MOUVEMENT_VALIDE: false`. L'interface repasse la fiche en modification et rafraîchit la liste.
- **Erreurs** : `409 autorisation_requise` (mot de passe vide) ; `400` `Accès protégé niveau 3 refusé.` ([COM-R6]) ;
  `409` `L'enregistrement est en cours de modification sur un autre poste.` ([COM-R9] [COM-R10]) ; `404`.

## `POST /api/parts_historique_mvt/arreter` — arrêté des parts sociales

Écran principal › « Utilitaires parts » › Arrêté des parts sociales (lot L0 pour l'écran).

- **Corps** : `{ "date": "2025-09-30", "confirme": true, "confirmeAnterieur": true }`.
- `409 confirmation_requise` [COM-R237] tant que `confirme` n'est pas vrai :
  `Confirmez-vous l'arrêté des mouvements de parts sociales en date du : 30/09/2025 (Mardi 30 Septembre 2025) ?`
- Puis, si le dernier arrêté (`Parts[Préférences]` / `DateDernierArrete`) est postérieur ou égal à la date :
  `409 confirmation_requise` [COM-R238] tant que `confirmeAnterieur` n'est pas vrai :
  `Le dernier arrété des parts en date du : JJ/MM/AAAA est postérieur à la date selectionnée.\nConfirmez-vous l'arrété des parts au JJ/MM/AAAA`
  (question Oui/Non, **Non** par défaut). L'arrêté reste possible après Oui (DEC-41).
- `400` : date illisible (`La date de l'arrêté des parts est invalide.`, message de la cible) ; paramètre non défini ([COM-R5]).
- **Traitement** (mise en œuvre standard décidée par le référent), dans une transaction : `MOUVEMENT_VALIDE` passe à vrai
  pour tous les mouvements (tous les apporteurs, principaux et contreparties) datés au plus tard du jour choisi, borne
  incluse ; un arrêté antérieur ne dévalide rien. Puis la date est écrite (`AAAAMMJJ`) dans `Parts[Préférences]` /
  `DateDernierArrete`, avec les contrôles d'écriture du socle ([COM-R127] à [COM-R136] ; [COM-R133], [COM-R137] et
  [COM-R138] restent à reprendre dans le socle) : un refus annule toute la validation. [COM-R111] : tous les apporteurs.
- **Réponse `200`** : `{ "mouvementsValides": 2 }` (nombre de mouvements passés à validés).

## `GET /api/parts_historique_mvt/controle-sur-dr` — contrôle des parts sur déclaration de récolte

Fen_Parts_Controle_Sur_DR › « Visualiser ». Lecture calculée, rien n'est enregistré.

- **Paramètres** : `nombreRecoltes` (défaut 4), `partPourVolume` (défaut 10), `apporteurs` (identifiants séparés par des
  virgules, « Sélection sur apporteurs » ; absent = tous).
- **Réponse `200`** : tableau trié par raison sociale de
  `{ nIDAPPORTEURS, sCodeApporteur, sRAISON_SOCIALE, nNbreParts, mVolumeDR, mVolumeDepassement, mVolumeManquant, nNbrePartsDepassement, nNbrePartsManquant }`
  (colonnes de la table de l'écran). Calcul de RAD_AFFICHE (l. 323-399) : soldes de parts positifs, moyenne des volumes de
  DR positifs depuis la campagne en cours − (n − 1), parts théoriques = ⌈volume DR / volume par part⌉, volume théorique =
  parts × volume par part arrondi à 2 décimales.
- **Erreurs** : `400` si `nombreRecoltes` ou `partPourVolume` vaut 0 (l'origine reprend la saisie sans message ; messages
  de la cible : `Nombre de campagne(s) à prendre en compte : la valeur doit être différente de 0.` et
  `1 part pour : la valeur doit être différente de 0.`).

## `GET /api/parts_historique_mvt/export-ag` — exportation des parts sociales Invitation AG

Fen_Parts_Export_AG (`#/exportation-des-parts-sociales-invitation-ag`) : valeurs d'ouverture (Déclarations globales) et
« Visualiser » (`RAD_AFFICHE`, docs/origine/fen_parts_export_ag.md l. 326-443). Lecture calculée, rien n'est enregistré.
Décision : DECISIONS.md, « Le back du lot L11 doit-il ajouter une opération pour l'export « Invitation AG » ? », option (a).
Route déclarée **avant** `GET /:id` (sinon `export-ag` était lu comme un identifiant : 404).

- **Paramètres** : `campagne` (entier, facultatif ; champ « Campagne : »). Absent : campagne en cours (`Get_Campagne()`,
  société de plus petit identifiant ; aucune société : 0). L'interface appelle la route sans paramètre à l'ouverture pour
  remplir « Campagne : » et « Date de clôture des parts : », puis avec `campagne` sur « Visualiser ».
- **Réponse `200`** :

  ```json
  { "campagne": 2025, "dateCloture": "20250831", "messages": [], "lignes": [ { "nIDAPPORTEURS": 100, "…": "…" } ] }
  ```

  - `campagne` : campagne des lignes ; sans paramètre `campagne`, c'est la **campagne en cours** (`Get_Campagne()` =
    `nCampagneEnCours`, l. 75), lue sur la société de plus petit identifiant, jamais une valeur fixe.
  - `dateCloture` : valeur proposée à l'ouverture, **chaîne `AAAAMMJJ`** = campagne en cours suivie des 4 derniers caractères
    du paramètre `Dossier[Préférences]` / `DateCloturePart` (l. 75-77) ; ne dépend pas de `campagne`. Exemple : campagne en
    cours 2025 et paramètre `20250831` → `"20250831"`. Si le paramètre est vide, la chaîne ne contient que la campagne
    (comme à l'origine).
- **Pré-remplissage à l'ouverture** (appel sans paramètre) : champ « Campagne : » ← `campagne` ; champ « Date de clôture
  des parts : » ← `dateCloture` lu comme `AAAAMMJJ` (2025-08-31 pour `"20250831"`). Si `dateCloture` n'est pas une date
  `AAAAMMJJ` valide (paramètre vide, ou campagne en cours qui n'a pas 4 chiffres), l'interface laisse le champ date vide
  (déduction : un champ date WinDev n'affiche pas une valeur invalide ; à confirmer). Les `messages` éventuels sont
  affichés (Erreur) sans bloquer l'écran.
  - `messages` : messages d'origine à afficher (Erreur) sans arrêter la lecture — [COM-R5]
    `Le paramètre Dossier[Préférences] DateCloturePart n'est pas défini comme un paramètre valide` et/ou
    `Le paramètre Apports[ApurementSV8] TypeApport n'est pas défini comme un paramètre valide` ; la valeur lue est alors vide.
  - `lignes` : `tTabAnalyseCoop`, colonnes de la table de l'écran, triées par raison sociale :
    `nIDAPPORTEURS, bInActif, sCodeApporteur, sRAISON_SOCIALE, sNUM_MANDAT, sNom, sPRENOM, sAdresse1, sAdresse2,
    sCodePostal, sVille, sAdresseEMail, nNbreParts, nPoidMarc, mVolumelies, mVolumevins`, puis pour les contacts 1 à 3
    `sNomContact1, sPRENOMContact1, sFonctionContact1, sTelContact1, sAdresse1Contact1, sAdresse2Contact1,
    sCodePostalContact1, sVilleContact1, sAdresseEMailContact1` et les mêmes suffixées `contact2` / `contact3` en minuscule
    (`sNomcontact2`, `sPRENOMcontact2`, `sFonctioncontact2`, `sTelcontact2`, …, `sAdresseEMailcontact3`), noms de l'écran.
- **Calcul** (RAD_AFFICHE) :
  1. tous les apporteurs, **inactifs compris**, par code ; une ligne si `Renvoi_Solde_Parts_Sociales(apporteur, campagne)`
     (somme `DEBIT − CREDIT` des mouvements de campagne ≤ `campagne`) est **différent de 0** (négatif compris) ;
  2. `nPoidMarc`, `mVolumelies`, `mVolumevins` : sommes de `POIDSNET`, `VOLUMEL`, `VOLUMEV` des apports de `campagne`, non
     annulés, du type d'apport `Apports[ApurementSV8]` / `TypeApport` ; 0 sans apport ;
  3. contacts 1 à 3 : les trois premiers contacts de l'apporteur (`APPORTEURS_CONTACTS` → `CONTACTS`) dont `INVITATIONAG`
     est vrai, par identifiant de contact (ordre supposé, à relire par l'atelier métier) ; fonction = libellé de
     `CONTACT_FONCTION` ; téléphone = `TELEPHONEPORTABLE` ; colonnes vides au-delà.
- **Erreurs** : `400` si `campagne` n'est pas un entier de 0 à 9999 (message de validation de la cible).
- **Côté interface** : la jauge, les feux tricolores et « Valider » (procédures vides à l'origine) n'appellent rien ;
  l'export de la table vers un fichier (`Table_Securise_Export_Table`) se fait dans le navigateur, à partir de `lignes`.
  Les adresses e-mail et téléphones exportés sont des données personnelles : affichage à relire par le DPO (décision citée).

## Non couvert

- **Codes mouvements, libellés de mouvements, types de parts** : pages générées, servies par les ressources génériques
  du module propriétaire (`imports-de-donnees`).

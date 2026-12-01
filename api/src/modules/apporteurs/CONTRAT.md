# Contrat d'API du module `apporteurs` (L5)

Les ressources `/api/cccavet4`, `/api/apporteurs_contacts` et `/api/sous_entrepositaires` gardent les opérations
d'`openapi.json` (liste, lecture, création, modification, suppression). Ce document décrit ce qui change : les règles
appliquées par le serveur et les opérations ajoutées.

## Conventions

- **Écritures des écrans** : comme au lot L1 (DEC-26 : écritures par cas d'usage), les écrans du lot enregistrent et
  suppriment par les routes dédiées décrites ci-dessous (`creer`, `:id/modifier`, `:id/supprimer`), qui appliquent les
  règles. Les écritures génériques `POST /api/<ressource>`, `PUT /api/<ressource>/:id` et `DELETE /api/<ressource>/:id`
  du contrat généré restent sans règle (test e2e du squelette) : **l'écran ne doit pas les utiliser**.

- **Règle non respectée** : `400` avec le message d'origine (`{ statusCode, message, error }`). **Introuvable** : `404`.
- **Confirmation (OuiNon / Dialogue « Valider / Ne pas valider » de l'origine)** : `409` avec `code: "confirmation_requise"`
  et la question d'origine en message. L'interface pose la question (`QuestionOuiNon`) ; sur Oui (« Valider »), elle
  renvoie la même demande avec `?confirme=true` dans l'adresse ; sur Non, elle ne fait rien et reste sur la fiche.
- **Liste paginée** : `GET /api/<ressource>/page?page=1&taille=50&tri=<propriété>&sens=asc&<propriété>=<valeur>` →
  `{ elements, total, page, taille }` (cœur commun, `lecture.ts`). Une propriété inconnue : `400`.
- Les écrans référentiels générés (contacts, fonctions, secteurs, types d'apporteurs, communes, services de viticulture,
  zones viticoles, distilleries apporteuses) ne sont pas décrits ici : ils utilisent les ressources de leur module.

## `/api/cccavet4` — Liste et fiche RIB/IBAN (`liste-des-rib-iban`, `liste-des-rib-iban-fiche`)

### `POST /api/cccavet4/creer` et `POST /api/cccavet4/:id/modifier` — enregistrement de la fiche

Règles de `Fiche_CCCAVET4.Controle_Fiche_Local` (sans identifiant à l'origine), en création comme en modification. En
modification, elles portent sur la fiche complète (valeurs enregistrées + champs envoyés).

1. Champs obligatoires (l. 26 à 30) : apporteur (`IDAPPORTEURS` ≠ 0) ; si `AdresseSpecifique` est vrai, pays
   (`IDPAYS` ≠ 0), ville (`Ville`) et code postal (`CodePostal`). Sinon `400` :
   « Saisie de la fiche incorrecte.\nLes champs * sont obligatoires. » (Controle_Champ_Obligatoire). Aucune question
   n'est posée tant qu'un champ obligatoire manque.
2. Questions « Valider quand même ? », dans cet ordre ; à l'origine, « Ne pas valider » arrête le contrôle :
   - l. 102, IBAN français (`T4IBANCodePays` ~~ « FR ») de BBAN à 23 caractères dont la clé R.I.B. saisie diffère de la
     clé calculée sur banque + guichet + compte : « Clé R.I.B. erronée : RIB = <T4RIBCLE> Calculée = <clé> Valider quand même? » ;
   - l. 118, code pays ou clé d'IBAN de longueur ≠ 2, ou BBAN vide : « I.B.A.N. non saisi ou incomplet Valider tout de même? » ;
   - l. 131, sinon, clé d'IBAN ≠ `Donne_Cle_BBAN` : « La clé de l'IBAN semble incorrecte, valider tout de même? » ;
   - l. 150, BIC incomplet (code banque ≠ 4 caractères, code pays ≠ 2, localisation ≠ 2, branche de 1 ou 2 caractères) :
     « B.I.C. non saisi ou incomplet Valider tout de même? ».

   Sans `?confirme=true`, la réponse est `409 confirmation_requise` avec la **première** question. Pour poser les
   questions une à une comme à l'origine, l'interface appelle d'abord `controler` (ci-dessous), pose chaque question
   dans l'ordre, s'arrête au premier Non, puis enregistre avec `?confirme=true` si toutes ont reçu Oui.

- **Corps** : les champs de la fiche (schéma de la ressource). Fiche inconnue en modification : `404`.
- **Réponse** : `201` (`creer`) ou `200` (`modifier`) avec la ligne enregistrée. Une valeur refusée par la base
  (rubrique obligatoire absente, longueur dépassée, doublon apporteur + clé + n° d'ordre) : `400` sans détail technique.
- Comportements de l'écran, non portés par le serveur (RADAffiche_Local) : en création, l'apporteur reçu de l'appelant
  et son nom comme titulaire ; n° d'ordre « 01 » s'il est vide ; espaces retirés du BBAN ; BBAN affiché en 8 cases de
  4 caractères ; cellule d'adresse grisée sans adresse spécifique.

### `POST /api/cccavet4/controler` — questions de la fiche, sans enregistrer

- **Corps** : les champs de la fiche (schéma de la ressource).
- **Réponse `200`** : `{ "questions": ["…", "…"] }`, dans l'ordre d'origine ; liste vide : rien à demander.
- **Erreurs** : `400` « Saisie de la fiche incorrecte.\nLes champs * sont obligatoires. » si un champ obligatoire manque.

### `POST /api/cccavet4/maj-rib` — R.I.B. tiré du BBAN (Fiche_CCCAVET4.MAJ_rib, Composant_SEPA.BBAN_Vers_RIB)

À appeler à chaque modification du code pays, de la clé ou du BBAN de l'IBAN.

- **Corps** : `{ "T4IBANCodePays": "FR", "T4IBANBBAN": "<23 caractères>" }`.
- **Réponse `200`** : `{ "T4RIBBANQ", "T4RIBGUI", "T4RIBCPTE", "T4RIBCLE" }` = caractères 1-5, 6-10, 11-21, 22-23 du BBAN
  si le code pays ~~ « FR » et que le BBAN a 23 caractères ; sinon les quatre valeurs sont vides (l'écran vide le R.I.B.).

### `POST /api/cccavet4/cle-bban` — clé de l'IBAN (Composant_SEPA.Donne_Cle_BBAN)

- **Corps** : `{ "T4IBANCodePays", "T4IBANBBAN" }`. **Réponse `200`** : `{ "T4IBANCle": "<2 chiffres>" }`.

### `POST /api/cccavet4/cle-rib` — clé R.I.B. calculée (Controle_Fiche_Local, « controle du rib »)

- **Corps** : `{ "T4RIBBANQ", "T4RIBGUI", "T4RIBCPTE" }`. **Réponse `200`** : `{ "T4RIBCLE": "<2 chiffres>" }`.

Ces trois calculs forment le service sans écran de la fenêtre d'origine `composant-sepa`. **Structure d'adresse ISO** :
mise en forme par l'exécutable SEPA existant, à la production du fichier de virement (port « produire un fichier de
virement », DEC-40). L5 sert seulement les champs d'adresse ; rattachement déduit, à confirmer à l'identification de
l'exécutable (Q20). Aucune route ne lui est réservée. Les champs d'adresse de CCCAVET4 (`AdresseSpecifique`, `Ville`, `CodePostal`, `IDPAYS`) restent enregistrés, contrôlés
(champs obligatoires ci-dessus) et lus par `GET /api/cccavet4` et `GET /api/cccavet4/:id` ; ce lot les lira par la
surface du propriétaire (DEC-31).

### `GET /api/cccavet4/page` — IBAN d'un apporteur (onglet IBAN de la fiche apporteur)

Exemple : `?IDAPPORTEURS=1&tri=T4RIBNO`. La colonne « Apporteur » (`RAISON_SOCIALE` de `Req_Table_CCCAVET4`) se lit par
`/api/apporteurs` ; la colonne « Somme » de la liste est un total calculé par l'écran.

### `POST /api/cccavet4/:id/supprimer` — [APP2-R41]

Sans corps. `404` si l'IBAN n'existe pas, puis `409 confirmation_requise` « Supprimer cet IBAN ? » tant que
`?confirme=true` est absent ; avec, l'IBAN est supprimé (`204`). Même question depuis la fiche apporteur (« Enlever ») et depuis la liste
(« Supprimer ») : la question générique de la liste d'origine (`Dialogue("%1", sMessage)`) n'est pas dans l'espace.

## `/api/apporteurs_contacts` — contacts d'un apporteur (onglet Contacts de `fiche-apporteur`)

### `POST /api/apporteurs_contacts/associer` — Fiche_APPORTEURS.Ajouter_Selection_P1_3

- **Corps** : `{ "IDAPPORTEURS": 1, "IDCONTACTS": [2, 3] }` (contacts choisis dans la liste des contacts).
- **Réponse `200`** : `{ "elements": [<lignes APPORTEURS_CONTACTS créées>] }`. Un contact déjà associé à l'apporteur
  (ou répété dans la demande) n'est pas ajouté une seconde fois ; aucune erreur dans ce cas.
- **Erreurs** : `400` si un identifiant n'est pas un entier positif ou si la liste est vide ; `400` si la base refuse un
  identifiant (contact ou apporteur inexistant).

### `GET /api/apporteurs_contacts/page?IDAPPORTEURS=1`

Lignes de liaison de l'apporteur. Les colonnes du contact (nom, prénom, fonction, téléphones, adresse e-mail…) de
`Req_Table_APPORTEURS_CONTACTS` se lisent par `/api/contacts`.

### `POST /api/apporteurs_contacts/:id/supprimer` — [APP2-R39]

Sans corps. `404` si la ligne n'existe pas, puis `409 confirmation_requise` « Dissocier ce contact de l'apporteur ? » tant que
`?confirme=true` est absent ; avec, la liaison est supprimée (`204`) ; le contact lui-même n'est pas supprimé.

## `/api/sous_entrepositaires` — sous-entrepositaires d'un site (`liste-des-sites-apporteurs-fiche`)

### `GET /api/sous_entrepositaires/page?IDSITES_DISTILLERIES=1` — MAJ_SOUS_ENTREPOSITAIRES

### `POST /api/sous_entrepositaires/:id/supprimer` — [APP2-R50]

Sans corps. `404` si la ligne n'existe pas, puis `409 confirmation_requise` « Supprimer ce sous entrepositaire ? » tant que
`?confirme=true` est absent ; avec, la ligne est supprimée (`204`).

La création et la modification d'un sous-entrepositaire (Fiche_SOUS_ENTREPOSITAIRES, hors de ce lot) n'ont pas de règle ici.

## `/api/apporteurs/selection-rapide` — Sélection rapide (`selection-rapide`, Fen_SR_Apporteurs)

`/api/apporteurs` (opérations génériques) est servi par un autre module ; ce module n'y ajoute que les deux routes
ci-dessous, qui ne recouvrent aucune route existante. À brancher par l'étape front sur le port `apporteursGateway`
(`simulerSelectionRapide(etat)`, `validerSelectionRapide(etat)`), à la place de `genererSelection()`.

### `POST /api/apporteurs/selection-rapide` — « Simulation » (Simuler → Genere_Selection)

### `POST /api/apporteurs/selection-rapide/valider` — « Valider » (RAD_VALIDE → Genere_Selection, Applique_Filtre_A_Liste)

- **Corps** (tout est facultatif ; absent = valeur de l'écran à l'ouverture : inactif, « Tous », Oui, ET, sans inversion) :

  ```json
  {
    "ensemble1": { "actif": true,
                   "apporteurs": { "dansLaSelection": true, "identifiants": [1, 2] },
                   "peutEtreSupprime": { "actif": true, "oui": true },
                   "email": { "actif": true, "choix": 1 } },
    "ensemble2": { "actif": false, "historiqueParts": { "actif": true, "dansLaSelection": false, "identifiants": [] },
                   "possedeParts": { "actif": true, "oui": true } },
    "ensemble3": { "actif": false, "possedeDR": { "actif": true, "oui": true }, "possedeSV8": { "actif": false, "oui": true } },
    "ensemble4": { "actif": false, "apports": { "actif": false, "dansLaSelection": false, "identifiants": [] },
                   "possedeApportsN1": { "actif": true, "oui": false } },
    "ensemble5": { "actif": true, "rib": { "actif": false, "dansLaSelection": false, "identifiants": [] },
                   "possedeRib": { "actif": true, "oui": true } },
    "operateur": "ET",
    "inverser": false
  }
  ```

  Correspondance avec l'écran : `ensembleN.actif` = Int_Ens_N ; `apporteurs` / `historiqueParts` / `apports` / `rib` =
  SC_Selection_<table> (`dansLaSelection` = « Dans la sélection » (Sel = 2), `identifiants` = lignes choisies par
  BTN_Selection : IDAPPORTEURS, IDPARTS_HISTORIQUE, IDAPPORTS, IDCCCAVET4 ; `actif` = Int_Histo_CS, Int_APPORTS,
  Int_RIB) ; critères Oui / Non = SC_<critère>.Int_Sel et Sel_Oui_Non ; `email.choix` = Sel_AvecEmail (1 ou 2, autre
  valeur sans effet) ; `operateur` = SEL_Operateur ; `inverser` = Int_Inv_Sel. « Dans la sélection » exige au moins un
  identifiant (400 sinon), comme BTN_Selection qui repasse sur « Tous » sans ligne choisie.

- **Réponse `200`** :

  ```json
  { "identifiants": [1, 3], "selectionnes": 2, "total": 5,
    "libelleTotal": "Apporteur(s) sélectionné(s) : 2/5",
    "ensembles": [ { "ensemble": 5, "selectionnes": 2, "total": 5, "libelle": "Apporteur(s) : 2/5" } ] }
  ```

  `identifiants` : apporteurs retenus (sFiltre), par ordre croissant ; `ensembles` : compteurs Lib_Ens_1 à Lib_Ens_5 des
  ensembles actifs seulement (l'écran laisse les autres libellés inchangés).

- **Règles appliquées** (docs/origine/fen_sr_apporteurs.md) :
  - Calcule_Ensembles l. 624-699, ensemble 1 : apporteurs choisis ou tous ; « Peut être supprimé » : Oui → apporteurs
    non référencés par une liaison d'intégrité interdite, Non → référencés ; « E-mail » : choix 1 → au moins une adresse
    (AdresseEmail, ADRESSEEMAILE) renseignée et aucune invalide, choix 2 → au moins une adresse invalide
    (Utilitaires.Verifications_Adresse_Email, procedures-2.md l. 1604).
  - l. 705-749, ensemble 2 : apporteurs des mouvements de parts choisis (ou tous) ; « Possède des parts » : solde
    SUM(DEBIT-CREDIT) > 0 sur les campagnes <= campagne en cours (Non : NOT IN).
  - l. 753-816, ensemble 3 : « Possède une DR » (DR de la campagne en cours, VOLUME > 0) puis « Possède du SV8 »
    (SUM(HLPRO) > 0 sur la campagne en cours).
  - l. 821-864, ensemble 4 : apporteurs des apports choisis (ou tous) ; « Possède des apports n-1 » (campagne en cours - 1).
  - l. 871-908, ensemble 5 : apporteurs des RIB choisis (ou tous) ; « Possède des RIB » (au moins une ligne de CCCAVET4).
  - Appliquer_Ensembles l. 451-508 : premier ensemble, puis intersection (ET) ou union (OU) des suivants ; sans ensemble
    actif, tous les apporteurs d'identifiant > 0 ; « Inverser » : les apporteurs non retenus ; total = nombre de tous les
    apporteurs.
  - `valider` seulement, Applique_Filtre_A_Liste l. 367-378 : aucun apporteur retenu → `400`
    « Aucun enregistrement ne correspond à cette sélection. » ; l'écran reste ouvert (RepriseSaisie). Sinon l'écran
    ouvre la liste des apporteurs filtrée sur `identifiants` et se ferme.
- **Non porté** : ensemble 10 « Compléments » (champs complémentaires, service du socle, DEC-29).
- **Erreurs** : `400` corps invalide ou sélection vide (`valider`) ; `501` « Sélection rapide : « <critère> » n’est pas
  encore disponible. » (message de la cible) tant que la surface publique du propriétaire d'une table lue manque
  (DEC-31). **État actuel** : la liste de tous les apporteurs (APPORTEURS, L10) n'a pas encore de surface ; toute demande
  répond donc `501` « … « Apporteurs » … » jusqu'à sa livraison. Seule CCCAVET4 (ensemble 5) est lue par ce module.

## Dépendance attendue de L18 — contacts (CONTACTS)

Port côté appelant `application/ports/contacts-referentiel.port.ts` (`ContactsReferentielPort.amorcer`) : crée les
contacts absents du jeu d'essai quand l'API tourne sans base. À reprendre : son adaptateur actuel
(`infrastructure/contacts/contacts-referentiel.provisoire.ts`) n'écrit rien, faute de surface `public/` du module
`imports-de-donnees` (L18, propriétaire de CONTACTS) ; il sera remplacé par l'appel de cette surface quand L18 l'aura livrée.

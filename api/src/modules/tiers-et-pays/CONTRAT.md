# Contrat du module `tiers-et-pays` (L7)

Le lot ne possède aucune table. Les listes et le CRUD restent ceux des modules propriétaires :
`/api/clients` et `/api/fournisseurs` (`referentiel`), `/api/courtiers` et `/api/transporteurs`
(`imports-de-donnees`), `/api/pays` (`socle`). Le module ajoute les opérations ci-dessous, pour
`<ressource>` ∈ `clients`, `courtiers`, `fournisseurs`, `transporteurs`. Fiche_PAYS et TABLE_PAYS
n'ont aucun contrôle propre : rien n'est ajouté pour les pays.

Corps des fiches : colonnes d'origine de la table (`CODE`, `RAISON_SOCIALE`, `NOM`, `PRENOM`, `ADRESSE1`,
`ADRESSE2`, `CODEPOSTAL`, `VILLE`, `TELEPHONE1`, `TELEPHONE2`, `ADRESSEEMAIL`, `ADRESSESITE`…) ; pour
les fournisseurs, `CODE_FOURNISSEUR`, `TELEPHONEPORTABLEE`, `TELECOPIEE` (noms de schema.sql). Valeurs :
texte, nombre, booléen ou `null`. Une colonne inconnue est ignorée.

## `GET /api/<ressource>/creation/valeurs-initiales` — valeurs proposées en création

- **Origine** : Fiche_CLIENTS.RADAffiche_Local, Fiche_TRANSPORTEURS.RADAffiche_Local
  (`SI gclFiche:sRenvoyerModeFenetre() ~~ "creation" ALORS PAYS="FRA"`).
- **Réponse 200** : `{ "PAYS": "FRA" }` pour `clients` et `transporteurs` ; `{}` pour `courtiers` et
  `fournisseurs`. Le front pré-remplit la fiche en création ; l'utilisateur peut changer la valeur.

## `POST /api/<ressource>/controler` — contrôle de la fiche, sans enregistrer

- **Origine** : <Fiche>.Controle_Fiche_Local → WCP2_CWDFiche_Sur_Modele.Controle_Champ_Obligatoire_Unitaire,
  message de Controle_Champ_Obligatoire.
- **Champs obligatoires** (`SansEspace(champ) = ""` → manquant) : `CODE` et `RAISON_SOCIALE`
  (clients, courtiers, transporteurs) ; `CODE_FOURNISSEUR` et `RAISON_SOCIALE` (fournisseurs).
- **Réponse 200** : `{ "valide": true }`.
- **Erreurs** : `400` « Saisie de la fiche incorrecte.\nLes champs * sont obligatoires. » si un champ
  obligatoire manque ; `400` si le corps n'est pas valide.

## `POST /api/<ressource>/creer` — OK (F5) / Nouveau (Ins.) en création

- **Corps** : la fiche saisie. Contrôle identique à `controler`, puis enregistrement.
- **Réponse 201** : la ligne enregistrée (avec sa clé `IDCLIENTS`, `IDCOURTIERS`…).
- **Erreurs** : `400` message ci-dessus. Provisoire : `501` « L'enregistrement de cette fiche n'est pas
  encore disponible. » jusqu'au branchement des surfaces `public/` des propriétaires (voir plus bas).

## `POST /api/<ressource>/:id/modifier` — OK (F5) en modification

- **Corps** : la fiche complète (le contrôle porte sur toute la fiche, comme à l'origine).
- **Réponse 200** : la ligne enregistrée.
- **Erreurs** : `400` message ci-dessus ; `404` si la ligne n'existe pas ; `501` comme `creer`.

## Enregistrement des fiches : état provisoire et suite (consigne de l'équipe, option (a))

- **Cible** : `referentiel` (CLIENTS, FOURNISSEURS) et `imports-de-donnees` (L18 : COURTIERS, TRANSPORTEURS)
  exposent dans leur `public/` une lecture par identifiant et une écriture (création, modification). L7 branche
  sur ces surfaces l'adaptateur réel de son port `FichesTiersRepository`, à la place de `FichesTiersNonBranche`
  (bouche-trou de compilation). `creer` et `:id/modifier` enregistrent alors réellement, sans 501.
- **En attendant (front du lot, sur le modèle de la fiche apporteur, DECISIONS.md l. 1724)** : les pages
  enregistrent par le port de l'entité propriétaire (`create`/`update` générique, jamais l'adaptateur), après une
  fonction pure et testée dans `pages/tiers-et-pays/model/`. Elle contrôle, dans l'ordre d'origine, `CODE` puis
  `RAISON_SOCIALE` (clients, courtiers, transporteurs), `CODE_FOURNISSEUR` puis `RAISON_SOCIALE` (fournisseurs) ;
  vide ou seulement des espaces = manquant. Elle affiche « Saisie de la fiche incorrecte. Les champs * sont
  obligatoires. » et n'enregistre pas, pour OK (F5) comme pour Nouveau (Ins.). En création, les fiches client et
  transporteur proposent `PAYS` = « FRA » (`GET …/creation/valeurs-initiales`, ou la même valeur en dur côté page).
- **Quand les surfaces existeront** : les pages passent à `POST /api/<ressource>/creer` et
  `POST /api/<ressource>/:id/modifier` ; le contrôle provisoire côté front est retiré (la règle reste côté
  serveur, DEC-26).

## Non repris côté API

- Code postal et ville (SC_CP_Ville, COMBO_ZCODESPOSTAUX) : la confirmation « La ville '%1' n'est pas
  référencée dans la table des villes existantes… » et l'ajout dans ZCODESPOSTAUX dépendent de
  `bAutoriseVilleSansCP`, absent des documents fournis (« À reprendre » dans le service).
- « Aucune ligne sélectionnée dans la liste en cours » et la confirmation au-delà de 1000 fiches
  sélectionnées : comportements de l'écran de liste (page générée).

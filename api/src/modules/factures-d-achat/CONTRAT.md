# Contrat d'API du module `factures-d-achat` (L13)

Écrans : Traitement factures d'achat (`#/traitement-factures-d-achat`), Liste de comptes (`#/liste-de-comptes`),
Compte (fiche) (`#/compte-fiche`). Le lot n'a aucune table au schéma : les factures sont lues sur Bee-Fact (port
`BeeFactPort`, DEC-19) ; les comptes (`DF_COMPTE`) et bannettes (`DF_BANNETTE`) sont en base (tables demandées au lead
back ; en mémoire sans base). Toutes les opérations ci-dessous sont propres au lot (aucune opération générique d'`openapi.json`).

À revoir par un expert avant mise en production.

## Conventions

- **Règle non respectée** : `400` `{ statusCode, message, error }`, message d'origine ; deux lignes séparées par `\n`.
  **Introuvable** : `404`. **Version périmée** : `409`.
- **Confirmation** : `409` avec `code: "confirmation_requise"` et la question en message ; l'interface pose la question
  (`QuestionOuiNon`) et renvoie la même demande avec `confirme: true`.
- **Réponses de Bee-Fact** (toutes les opérations qui l'appellent ; GBEEFACT_IN_Envoie_RequetteHTTP_Avec_Token,
  GBEEFACT_IN_Genere_Token) : `400` avec `405\nRequête refusée par Bee-Fact`, `429\nDépassement du nombre de requêtes
  envoyées par minute`, `401\nConnexion à Bee-Fact refusée`, ou le titre, le statut et le détail renvoyés pour un autre
  code ; `Bee-Fact ne répond pas.` si l'appel échoue (message de la cible). Tant que l'adaptateur HTTP n'est pas
  fourni : `501` `La connexion à Bee-Fact n’est pas encore disponible.` (avec base) ; sans base, un jeu fictif répond.
- Montants en chaîne décimale (DEC-16), dates `AAAA-MM-JJ`.

## Traitement factures d'achat

### `GET /api/factures-d-achat/periode-par-defaut`

Déclarations globales. Réponse `{ du, au }` : `au` = date du jour, `du` = 1er du mois deux mois plus tôt.

### `GET /api/factures-d-achat/bannettes`

Charge_Liste_Bannette (GFA_Renvoi_Liste_Bannettes). Réponse `[{ uuid, nom, type, aTraiter }]` : `aTraiter` vrai pour le
type 2 (jeton posé d'office dans « Bannettes à traiter »). Alimente aussi le menu « Déplacer ».

### `GET /api/factures-d-achat?bannettes=u1,u2&typeDate=1&du=AAAA-MM-JJ&au=AAAA-MM-JJ&siren=…`

Affiche_Liste_Facture_Achat (ouverture, « Visualiser (F5) », « Bannettes à traiter », retrait d'un jeton).
`typeDate` = SEL_Date : 1 date de création, 2 date de mise à jour, autre ou absent : aucun critère de date. `du`, `au`
obligatoires. Sans bannette : liste vide. Réponse `[{ uuid, numero, fournisseur, dateFacture, dateEcheance, montantHT,
montantTTC, uuidBannette, nomBannette, cycleDeVie }]` ; `cycleDeVie` = dernière étape hors entrées en bannette
(Renvoi_Dernier_Cycle_De_Vie). La saisie du fournisseur (SAI_FOURNISSEUR) reste à l'interface, qui transmet son SIREN.

### `GET /api/factures-d-achat/:uuid/cycle-de-vie?vue=facture|bannette`

Clic sur la colonne « Cycle de vie » (`facture`, défaut : étapes hors `app_box_entered`) ou « Bannette » (`bannette` :
seules les entrées en bannette). Réponse `[{ nom, motif, date }]` (popups FENACHAT_Popup_CDV_Facture / _Bannette).

### `GET /api/factures-d-achat/:uuid/pdf`

Affiche_PDF (sélection d'une ligne, autre colonne). Réponse `{ nom: "<uuid>.pdf", contenuBase64 }`.

### `POST /api/factures-d-achat/importer`

Btn_Importer. Corps `{ uuids: string[] }` (lignes sélectionnées). Refus `400` : aucune →
`Veuillez sélectionner une facture à importer.` ; plus d'une → `Vous ne pouvez importer qu'une facture à la fois.\nVeuillez
modifier votre sélection.` Sinon : facture complète, PDF, puis statut `fr_e_invoicing_204` (« Prise en charge »)
appliqué. Réponse `200` `{ uuid, facture, pdfBase64 }` ; l'écran se ferme ensuite.

### `POST /api/factures-d-achat/deplacer`

Facture_Deplace_Vers_Bannette (menu « Déplacer »). Corps `{ factures: [{ uuid, numero, uuidBannette }], uuidBannette }`.
Les factures déjà dans la bannette cible sont laissées. Réponse `200` `{ factures: uuid[], message? }` ; `message`
(toast) : `La demande de déplacement des factures N1 - N2 a été envoyée.`, absent si aucune facture déplacée.

### `POST /api/factures-d-achat/appliquer-statut`

Facture_Applique_Statut (menu « Appliquer statut »). Corps `{ factures: [{ uuid, numero }], statut }` (nom du statut
Bee-Fact). Réponse `200` `{ factures, message? }` : `La demande d'application de statut pour les factures N1 - N2 a été
envoyée.` La liste des statuts (Enum_Statut_Destinataire_Facture_Achat) n'est pas dans les documents : à reprendre.

## Liste de comptes et Compte (fiche) : `/api/df_compte`

- `GET /api/df_compte` : comptes triés par nom `[{ IDDF_COMPTE, Nom, Identifiant, IP_publique }]` (jamais le secret).
- `GET /api/df_compte/:id` : fiche `{ …, version, secretRenseigne }`. Introuvable : `404`
  `Le compte du   n'est pas disponible.\nNon enregistré.`
- `POST /api/df_compte/creer` (OK en création) — corps `{ Nom, Identifiant, Secret, IP_publique }` ; réponse `201`.
- `POST /api/df_compte/:id/modifier` (OK en modification) — même corps plus `version` lue ; `Secret` vide ou absent =
  secret déjà rangé, inchangé. Version périmée : `409` `Fichier DF_COMPTE bloqué par un autre poste. Le libérer`.
- Contrôles (RAD_CONTROLE, dans l'ordre ; à l'origine sans message, messages de la cible) : `L’IP publique est
  obligatoire.`, `Le secret est obligatoire.`, `Le nom est obligatoire.`, `L’identifiant est obligatoire.`
- `POST /api/df_compte/:id/supprimer` — corps `{ confirme }`. Compte disparu : `404` `L'enregistrement vient d'être
  supprimé par un autre poste.` ; sinon `409 confirmation_requise` `Voulez-vous supprimer l'enregistrement ?` (réponse
  par défaut : Non), puis `204`.
- `POST /api/df_compte/valider-compte` (« Contrôle de validité de compte ») — corps `{ Identifiant, Secret?, id? }` ;
  sans `Secret`, celui rangé du compte `id`. Réponse `200` `{ valide, message, alerte? }` : `message` = `Compte bien
  actif !` ou `Compte non valide.` ; `alerte` (à afficher d'abord) = `401\nConnexion à Bee-Fact refusée` ou code et
  contenu renvoyés.
- Le mode de la fiche (Création / Modif / Consultation, « Modifier... » en consultation) est porté par la route de
  l'interface ; un mode inconnu affiche `Mode d'appel de fenêtre incorrect: <mode>` côté interface.

## Liste des bannettes : `/api/df_bannette`

- `GET /api/df_bannette` : `[{ IDDF_BANNETTE, Nom, UUID, Type }]` triées par nom.
- `POST /api/df_bannette/:id/modifier-type` — corps `{ Type }` (sortie de la colonne Type) ; réponse `200`.
- `POST /api/df_bannette/synchroniser` (« Synchronisation ») — renomme ou ajoute les bannettes de Bee-Fact ; réponse
  `200` `{ bannettes, message: "Synchronisation de bannettes terminée !" }`.

## Non couvert (À reprendre, voir le rapport du lot)

Multi-société (DF_COMPTE_SOCIETE, DF_BANNETTE_SOCIETE), utilisateurs associés à un compte (DF_USER, ZchargeCMB_GPW),
Get_Info_UserCourant avant la synchronisation, IP publique proposée en création (GET_IpPublique), libellés des étapes
(Enum_Statut_Facture), valeurs de la combo Type.

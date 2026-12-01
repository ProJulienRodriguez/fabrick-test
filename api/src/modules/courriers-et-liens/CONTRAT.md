# Contrat d'API du module `courriers-et-liens` (L9)

Les ressources `/api/emailing_entete`, `/api/emailing_detail` et `/api/email_editon` gardent les opérations
d'`openapi.json` (liste, lecture, création, modification, suppression). Ce document décrit les règles appliquées par le
serveur et les opérations ajoutées. LIEN_INTERNET et TEXTE_COURRIER ne sont pas des tables du module : leurs écrans
(pages générées) utilisent les ressources de leur module propriétaire.

## Conventions

- **Règle non respectée** : `400` avec le message d'origine (`{ statusCode, message, error }`). **Introuvable** : `404`.
- **Confirmation (OuiNon de l'origine)** : `409` avec `code: "confirmation_requise"` et la question d'origine en message.
  L'interface pose la question (`QuestionOuiNon`) ; sur Oui, elle renvoie la même demande avec `?confirme=true` (ou
  `"confirme": true` dans le corps) ; sur Non, elle ne fait rien.
- **Non disponible** : `501` avec un message court (service pas encore branché).
- **Liste paginée** : `GET /api/<ressource>/page?page=1&taille=50&tri=<propriété>&sens=asc&<propriété>=<valeur>` →
  `{ elements, total, page, taille }` (cœur commun). Une propriété inconnue : `400`.

## Règles appliquées aux écritures génériques

- `POST /api/emailing_entete` et `PUT /api/emailing_entete/:id` (Fiche envoi de courriel, OK (F5) / Nouveau (Ins.)) :
  la date est obligatoire (Fiche_EMAILING_ENTETE.Controle_Fiche_Local) ; sinon `400`
  « Saisie de la fiche incorrecte.\nLes champs * sont obligatoires. ». En modification, le contrôle porte sur la fiche
  complète (valeurs enregistrées + champs envoyés).
- `POST /api/email_editon` et `PUT /api/email_editon/:id` : [COU-R6] ci-dessous.
- Pièce jointe complémentaire (« Bouton » de la fiche, HAttacheMémo) : `PUT /api/emailing_entete/:id` avec
  `PIECEJOINTE_COMPLEMENTAIRE` (contenu) et `PIECEJOINTE_COMPLEMENTAIRE_NOM` (nom et extension du fichier choisi).

## `GET /api/emailing_entete/page` — Liste des envois de courriels (`#/liste-des-envois-de-courriels`)

Page des courriels (colonnes de EMAILING_ENTETE), filtrable et triable sur ses propriétés.

## `GET /api/emailing_detail/page` — onglets de la fiche envoi de courriel

- **Origine** : Maj_Onglet_P1_3 et Maj_Onglet_P1_4 (Req_Table_EMAILING_DETAIL : PIDEMAILING_ENTETE, PENVOIPARCOURRIER).
- « Envois par E-Mailing » : `?IDEMAILING_ENTETE=<id>&ENVOIPARCOURRIER=false` ; « Envois par courriers (détail) » :
  `?IDEMAILING_ENTETE=<id>&ENVOIPARCOURRIER=true`.
- La colonne « Apporteur » (RAISON_SOCIALE) vient d'APPORTEURS (module `apporteurs`) par `IDAPPORTEURS` : le module
  L9 ne la joint pas.
- Comportements de l'écran, sans appel serveur : boutons « Tous » / « Aucun » (Okad1 coche toutes les lignes, Okad2 et
  Okad3 seulement celles dont l'adresse 2 / 3 est renseignée ; Ok2 pour l'onglet courrier) ; à l'ouverture de l'onglet,
  « Tous » est appliqué aux trois colonnes (Maj_Onglet_P1_3) et à la colonne courrier (Maj_Onglet_P1_4) ; cocher
  Okad2 / Okad3 sur une adresse vide affiche « Adresse email 2 invalide. » / « Adresse email 3 invalide. » et décoche.

## `GET /api/emailing_entete/mode-envoi` — mode d'envoi proposé à l'ouverture de la fiche

- **Origine** : Fiche_EMAILING_ENTETE, déclarations globales (l. 33-41) : Parametre_Lit("Dossier[Préférences]",
  "EmailingModeEnvoi") = 0 → 2 ; = 1 → 1 ; sinon 3.
- **Réponse 200** : `{ "modeEnvoi": 1 | 2 | 3 }` (combo « Mode d'envoi » ; libellés des modes non fournis par les documents).
- **Erreurs** : celles du port « paramètres » du socle ([COM-R3] à [COM-R5], `501` sans base).

## `POST /api/emailing_entete/envoyer` — Fiche envoi de courriel › Envoyer

- **Origine** : Fiche_EMAILING_ENTETE.ENVOYER — Clic (docs/origine/fiche_emailing_entete.md l. 1458-1782).
- **Corps** :
  ```json
  { "IDEMAILING_ENTETE": 100, "modeEnvoi": 3,
    "lignes": [{ "IDEMAILING_DETAIL": 100, "adresse1": true, "adresse2": false, "adresse3": false }] }
  ```
  `lignes` : cases cochées de l'onglet « Envois par E-Mailing » (Okad1, Okad2, Okad3). Une ligne absente = rien de coché.
  L'interface enregistre d'abord la fiche si elle a été modifiée (l'origine envoie les valeurs affichées).
- **Ordre des contrôles** :
  1. `404` si le courriel n'existe pas ;
  2. [COU-R18] aucune ligne d'envoi par e-mail : `400` « Aucun envoi par E-Mailing pour ce courriel. » (message de la
     cible : l'origine ramène sur l'onglet sans message) ;
  3. adresse 2 ou 3 cochée mais vide : `400` « Adresse email 2 invalide. » / « Adresse email 3 invalide. » ;
  4. [COU-R19] modes 1 et 3 : `409` « Voulez-vous lancer l'envoi des emails ? » ; [COU-R28] mode 2 : `409`
     « Voulez-vous lancer la génération des fichiers pour Jade ? » ;
  5. mode 2 confirmé : `501` « La génération des fichiers pour Jade n'est pas encore disponible. » ;
  6. [COU-R23] connexion impossible : `400` « Impossible d'établir la connexion » ;
  7. tant que le port « courriel » n'est pas branché : `501` « L'envoi des courriels n'est pas encore disponible. ».
- **Traitement** (modes 1 et 3, envoi côté serveur, DEC-42) : pour chaque ligne cochée qui a une pièce jointe, un
  message (objet, corps, accusé de lecture de la fiche ; destinataires : adresse 1 et adresse 2 si cochées et
  renseignées — l'adresse 3 n'est jamais ajoutée, comme à l'origine ; pièce jointe « <libellé>-<id>.PDF » et pièce
  complémentaire). [COU-R26]/[COU-R27] : un envoi refusé n'arrête pas le traitement ; la ligne reçoit le statut
  « Impossible d'envoyer l'email : » + saut de ligne + motif, sinon « Envoi réussi ». Puis le statut de l'en-tête est
  recalculé sur toutes les lignes d'envoi par e-mail : « Envoi réussi », « Envoi réussi partiellement » ou
  « Envoi échoué » (une ligne sans statut compte comme un échec, comme à l'origine).
- **Réponse 200** :
  ```json
  { "STATUTENVOI": "Envoi réussi partiellement",
    "lignes": [{ "IDEMAILING_DETAIL": 100, "STATUTENVOI": "Envoi réussi" }],
    "message": "Envoi de l'E-Mailing terminé." }
  ```
  L'interface affiche `message` (Info), et pour chaque ligne dont le statut commence par « Impossible d'envoyer
  l'email : », ce statut (Erreur de l'origine), puis recharge les lignes.

## `POST /api/email_editon/ecrire` — Préparation d'un E-Mail › Valider

- **Origine** : FEN_RedactionEMail.Valider → ControleSaisie, puis Ecrit_EmailEdition (docs/origine/procedures-2.md
  l. 455-471).
- **Corps** : `{ "ReferenceEtat": "FA_IF_001", "Objetemail": "…", "CorpsEmail": "…" }` (ReferenceEtat : paramètre
  reçu de l'appelant, 10 caractères au plus).
- **Réponse 200** : la ligne de EMAIL_EDITON de même `ReferenceEtat`, modifiée, ou créée si elle n'existait pas.
- **Erreurs** : [COU-R6] corps contenant une tabulation : `400` « Il y a des tabulation dans l'objet et/ou le corps de
  l'e-mail. Voulez vous remplacer les tabulations : ». L'origine propose alors trois choix (« Par un espace »,
  « Par 5 espaces », « Ne rien faire ») : l'interface remplace les tabulations de l'objet et du corps selon le choix,
  sans enregistrer ; l'utilisateur valide à nouveau. Seul le corps est contrôlé, comme à l'origine.
- Comportements de l'écran : liste des mots-clés (Remplir_Table_Motscle) affichée ou masquée, insertion d'un mot-clé
  à la position du curseur dans l'objet ou le corps (InsererMotCle, glisser-déposer).

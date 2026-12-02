# Contrat du module `imports-de-donnees` (L18 — Imports de données)

Ressources génériques (`GET/POST /api/<table>`, `GET/PUT/DELETE /api/<table>/:id`) : inchangées (openapi.json).
Opérations ajoutées ci-dessous, pour les écrans d'import. Les erreurs suivent le socle :
`{ statusCode, message, error, code? }` ; 400 saisie invalide, 404 introuvable, 409 conflit, 501 non disponible.

## Confirmation (toutes les opérations « Valider »)

Sans `confirme` vrai (`true`, `1`, `"1"`, `"true"`), l'opération répond **409** avec `code: "confirmation_requise"`
et, pour `message`, la question d'origine mot pour mot. L'interface pose la question (Oui/Non du socle) puis renvoie
la même demande avec `confirme: true`. « Annuler » / « Non » : rien n'est envoyé (rien n'est écrit, comme à l'origine).

| Écran | Question (règle) |
| --- | --- |
| Importation des contacts | « Confirmez-vous l'importation du fichier contact ? » ([IMP-R6]) |
| Importation des apporteurs | « Confirmez-vous l'importation du fichier apporteur ? » ([IMP-R30]) |
| Importation des données de Violes | « Confirmez-vous l'importation des fichiers de Violes ? » ([IMP-R42]) |
| Importation des collectes | « Confirmez-vous l'importation des collectes ? » ([IMP-R34]) |
| Importation des apports | « Valider l'import des tickets valides? » ([IMP-R52]) |

## Importation des contacts (`#/importation-des-contacts`, Fen_Import_Contacts)

Ligne de la table (colonnes de l'origine, texte) : `LigneContactImport` =
`{ code, nom, prenom, tel1, tel2, telPortable, email, fonction, adresse1, adresse2, codePostal, ville, observation,
matricule, invitationAG }` (cellule absente = `""` ; un nombre est accepté et converti en texte).

### `POST /api/imports/contacts/lire` — choix du fichier (SelFichier / sortie de SAI_Fichier → MAJ_fichier_Import)

- **Corps** : `multipart/form-data`, champ `fichier` (classeur Excel, 5 Mo au plus).
- **Réponse 200** : `{ lignes: LigneContactImport[] }` — lignes 2 et suivantes de la première feuille (sans
  l'en-tête), colonnes 1 à 15 ; `code` et `fonction` en majuscules ; `invitationAG` vide → `"0"`.
- **Erreurs** : 400 « Veuillez sélectionner un fichier d'importation » (aucun fichier) ;
  **501 « La lecture des fichiers Excel n'est pas encore disponible. »** (message de la cible) tant que le port
  commun de lecture de fichiers (DEC-37), demandé au lead back et en cours, n'est pas branché ; la route, le corps et
  la réponse ne changeront pas à son arrivée.
- L'interface affiche les lignes dans la table (cellules modifiables, comme à l'origine) puis appelle `controler`.

### `POST /api/imports/contacts/controler` — feux (« Actualiser », controles_champs)

- **Corps** : `{ nomFichier: string, lignes: LigneContactImport[] }` (`nomFichier` = nom du fichier choisi, `""` si
  aucun).
- **Réponse 200** : `{ feux: { cle, niveau: 1 | 2, message, deblocable }[], importPossible: boolean }`.
  Niveau 2 = rouge (bloque « Valider »), 1 = orange (laisse valider). Messages d'origine :
  - `nomFichier` vide : « Veuillez sélectionner un fichier d'importation » (rouge ; aucune ligne contrôlée) ;
  - code vide : « Code apporteur vide » (rouge) ;
  - code inconnu d'APPORTEURS : « Code apporteur inexistant <code> » (orange, déblocable : la ligne sera ignorée) ;
  - fonction renseignée inconnue de CONTACT_FONCTION : « Code fonction du contact inconnu <fonction> » (rouge) ;
  - Invitation AG hors de 0 / 1 : « Invitation AG doit être égal à 0 ou 1 <valeur> » (rouge).
- « Valider » est grisé quand `importPossible` est faux (BtnOK..Grisé = PAS Controle_Feux).

### `POST /api/imports/contacts` — « Valider » (RAD_VALIDE → Enregistre_CONTACT)

- **Corps** : `{ nomFichier, lignes, confirme? }`.
- Ordre : feux (un feu rouge → **400** avec son message) ; confirmation [IMP-R6] (**409**) ; puis, en une seule
  transaction, pour chaque ligne dont l'apporteur existe : création du contact (NOM, PRENOM, téléphones, adresse
  e-mail, fonction si trouvée, adresses, code postal, ville retenue par Renvoi_VilleClientX, INVITATIONAG,
  NUM_MANDAT = matricule, OBSERVATIONS, DATEHEURE_MODIFICATION = date du jour) et de son lien APPORTEURS_CONTACTS.
  Une ligne dont l'apporteur n'existe pas est ignorée.
- **Réponse 200** : `{ importes: number, message: "Traitement d'importation des contacts terminé." }` — l'interface
  affiche le message puis ferme l'écran.
- **Erreurs** : 400 (feu rouge) ; 409 (confirmation) ; **501** tant que les surfaces public/ suivantes manquent
  (l'import entier est alors annulé) : liens apporteur–contact (APPORTEURS_CONTACTS, module apporteurs, L5) ; ville
  (ZCODESPOSTAUX, module nomenclatures-douanieres, L6 — une ville vide passe).

## Imports écrivant dans les tables d'autres modules

`POST /api/imports/apporteurs` ([IMP-R30]), `POST /api/imports/violes` ([IMP-R42]),
`POST /api/imports/collectes` ([IMP-R34]), `POST /api/imports/apports` ([IMP-R52]).

- **Corps** : `{ confirme? }`.
- **Réponses** : 409 confirmation (ci-dessus) ; une fois confirmé, **501** « L'importation … n'est pas encore
  disponible. » (message de la cible). À reprendre : APPORTEURS, DECLARATION_RECOLTE et BASE_PAIEMENT_COLLECTE
  appartiennent au module dialogues-communs (L20), APPORTS au module apports (L15), sans surface public/ d'écriture
  (DEC-04) ; les fichiers texte de Violes, MultiVin, Douence et UCVA viennent d'un répertoire du poste.

## Surface publique (`public/`, pour les autres modules)

Importer `ImportsDeDonneesModule` puis injecter :

- `ContactsGateway` (décision « Question L5 ») : `lister()`, `lire(id)` (404), `supprimer(id)` (404 ; refus de la
  base → 400), `amorcer(contacts)` (crée les contacts absents, identifiant donné ; rend les identifiants créés).
- `CourtiersGateway`, `TransporteursGateway` (décision « Question L7 ») : `lire(id)` (404), `creer(ligne)`,
  `modifier(id, ligne)` (404). Les contrôles de la fiche (Controle_Fiche_Local) restent au lot appelant.

## Jeu d'essai sans base

Au démarrage sans `DATABASE_URL`, le module amorce en mémoire les lignes des fichiers SQL du jeu d'essai pour ses
tables : CONTACTS 100–102, PARTS_TYPES / PARTS_CODEMVT / PARTS_LIBELLE_MVT (100–102 et 1000–1999), COURTIERS et
TRANSPORTEURS (100–102 et 1000–2000), MODELE_IMPORTAPPORT_DETAIL 100–102.

## Non couvert

- Table / Fiche modèle d'importation apports : l'en-tête (MODELE_IMPORTAPPORT_ENTETE) est servi par le module
  referentiel (`/api/modele_importapport_entete`) ; les champs par `/api/modele_importapport_detail`. Les contrôles
  de la fiche (« Actualiser ») restent à reprendre avec l'enregistrement de la fiche complète.
- « Imprimer » de la table et de la fiche : hors périmètre (DECISIONS.md, « Périmètre du lot L18 »).

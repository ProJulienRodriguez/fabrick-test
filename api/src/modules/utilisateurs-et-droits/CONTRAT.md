# Contrat d'API du module `utilisateurs-et-droits` (L12) : opérations ajoutées

Les ressources `/api/sys_compteurjdb` et `/api/journal_de_bord` gardent leurs opérations génériques (lecture,
création, modification, suppression, `openapi.json`). `POST /api/journal_de_bord` applique [PAR-R7]
(400 « Action obligatoire » si `Libelle_Action` est vide).

Les écrans du lot travaillent sur les comptes et les groupes (tables `Utilisateur` et `Groupe`, DEC-18), qui ne
sont pas encore dans `database/schema.sql` : elles sont demandées au lead back. Sans base (`DATABASE_URL`
absent), l'API tourne sur des dépôts en mémoire, vides au démarrage.

## Conventions communes

- **Règle non respectée** : `400` avec le message d'origine. **Introuvable** : `404`.
- **Confirmation (question Oui/Non de l'origine)** : `409` avec `code: "confirmation_requise"` et la question
  d'origine pour message (`core/confirmation.ts`). L'interface pose la question (`QuestionOuiNon`) ; sur Oui elle
  renvoie la même demande avec `confirme: true` ; sur Non elle ne fait rien.
- **Mot de passe de niveau** ([COM-R6]) : `409` avec `code: "autorisation_requise"` et le message
  « Mot de passe : ». L'interface demande le mot de passe (saisie masquée, titre « Verrouillage Accès protégé
  niveau N », 3 essais au plus), puis renvoie la demande avec `motDePasse`. Sur Annuler, ou après 3 refus,
  l'écran se ferme (origine : `Ferme()`).
- **Interrupteurs** : `true`/`false`, `1`/`0`, `"1"`/`"0"`, `"true"`/`"false"` ; absent ou `null` = non coché.
- Le mot de passe d'un compte n'est jamais renvoyé : seule son empreinte est enregistrée (DEC-18).

## FEN_Verrouiller_MDP

| Route | Corps | Réponse | Erreurs (origine) |
| --- | --- | --- | --- |
| `POST /api/verrouillage/verrouiller` | `{ "niveau": 3, "motDePasse": "…" }` | `200` `{ "niveau": 3, "dureeMs": 1800000 }` | `409 autorisation_requise` « Mot de passe : » ; [COM-R6] `400` « Accès protégé niveau 3 refusé. » |

« Verrouiller » et « Renouveler le verrouillage » appellent la même route (`renouveller_verrou`). `niveau` est la
valeur de `SEL_Niveau` (3 à l'ouverture). `dureeMs` : 300000 aux niveaux 1 et 2, 1800000 au niveau 3, `null`
pour un autre niveau (durée inchangée à l'origine). L'interface affiche alors le plan 2, « Niveau N », et le
décompte « Terminer (MM:SS) » ; à zéro, ou sur « Terminer », l'écran se ferme (pas d'appel d'API).

## FEN_GestionGroupes

| Route | Corps | Réponse | Erreurs (origine) |
| --- | --- | --- | --- |
| `GET /api/groupes` | — | `200` `[{ "CodeGroupe", "DroitLecture", "DroitEcriture", "DroitSuppression" }]`, triés par nom | — |
| `POST /api/groupes/creer` | `{ "CodeGroupe": "Direction", "DroitLecture": true, "DroitEcriture": true, "DroitSuppression": false }` | `201` groupe | `400` « Veuillez saisir le nom du groupe d'utilisateurs. » (nom vide : **message de la cible, absent de l'origine**, hypothèse DEC-11) ; [COM-R312] `400` « Le nom du groupe que vous avez saisi est déjà utilisé. Veuillez en choisir un autre. » |
| `POST /api/groupes/modifier` | même corps (groupe de `LISTE_MODIF_Groupe`) | `200` groupe | `404` groupe inconnu ; [COM-R311] `400` « Echec de la mise a jour du groupe d'utilisateur. » |
| `POST /api/groupes/supprimer` | `{ "CodeGroupe": "Accueil" }` | `204` | `404` ; [COM-R309] `400` « Des utilisateurs sont associés à ce groupe d'utilisateurs. Vous devez les associer à un autre groupe, avant de pouvoir supprimer celui-ci. » |

Sans privilège de lecture, le serveur enregistre écriture et suppression à `false` (`VerifierEtatInterrupteurs`) ;
l'interface grise aussi ces deux interrupteurs. Enchaînement d'origine : après « Créer » réussi, l'écran vide la
saisie et se ferme ; après « Modifier », il grise le bouton ; après « Supprimer », il relit la liste.

## FEN_GestionUtilisateurs et FEN_Utilisateur

| Route | Corps | Réponse | Erreurs (origine) |
| --- | --- | --- | --- |
| `GET /api/utilisateurs` | — | `200` `[{ "Login", "Nom", "Prenom", "CodeGroupe", "Superviseur" }]`, triés par login | — |
| `GET /api/utilisateurs/:login` | — | `200` utilisateur (fiche en modification) | `404` |
| `POST /api/utilisateurs/creer` | `{ "Login": "jdupont", "motDePasse": "…", "confirmation": "…", "Nom": "Dupont", "Prenom": "Jean", "CodeGroupe": "Comptables", "Superviseur": false }` | `201` utilisateur | voir ci-dessous ; `404` groupe inconnu ; `400` « Impossible d'enregistrer le nouvel utilisateur. Ce nom d'utilisateur existe peut être déjà, essayez-en un autre. » (login déjà présent) |
| `POST /api/utilisateurs/modifier` | même corps ; `motDePasse` et `confirmation` absents : mot de passe inchangé | `200` utilisateur | voir ci-dessous ; `404` utilisateur ou groupe inconnu ; `400` « Erreur lors de la modification de l'utilisateur : » (refus de la base ; sans `HErreurInfo()`) |
| `POST /api/utilisateurs/supprimer` | `{ "Login": "jdupont", "confirme": true }` | `204` | `409 confirmation_requise` « Etes-vous sûr de vouloir supprimer cet utilisateur ? » ; `404` ; [COM-R313] `400` « L'utilisateur que vous souhaitez supprimer est connecté. Vous ne pouvez pas supprimer un utilisateur connecté. » |

Contrôles de `VerifierChamp`, dans l'ordre d'origine (premier en échec seulement), en création et en modification :

1. login hors `[a-zA-Z0-9]{4,20}` : « Le nom d'utilisateur ne peut être composé que de chiffres et de lettres et doit comporter entre 4 et 20 caractères. »
2. mot de passe hors `[a-zA-Z0-9]{0,20}` (vide admis) : « Le mot de passe ne peut être composé que de chiffres et de lettres et ne doit pas dépasser 20 caractères. »
3. confirmation différente : « La confirmation du mot de passe est erronée. »
4. groupe vide : « Veuillez choisir le groupe d'utilisateurs auquel appartiendra <login>. »

`Login` vide dans `supprimer` : `204` sans effet (origine : rien sans ligne choisie). La fiche s'ouvre en création
sans valeur, en modification avec le login choisi dans la liste (login grisé). « Annuler » ferme sans appel.
« Gestion des groupes » ouvre FEN_GestionGroupes. Après création ou modification réussie, la fiche se ferme et la
liste est relue.

## FEN_Superviseur

Aucune opération : « Paramétrer les utilisateurs » ouvre FEN_GestionUtilisateurs, « Accéder au logiciel » et
« Quitter » ferment l'écran (résultat Vrai / Faux pour l'appelant).

Hors périmètre (DECISIONS.md, périmètre L12) : [COM-R310], [COM-R314], [COM-R315].

# Contrat d'API du module `socle` (L0) : opérations ajoutées

Les ressources `/api/sys_parametres_affichages`, `/api/sys_parametres_affichages_defaut`, `/api/societe`,
`/api/prefactures_entetes` et `/api/pays` gardent leurs opérations génériques (lecture, création, modification,
suppression, `openapi.json`). Les actions d'écran ci-dessous portent les règles d'origine (DEC-26 : écritures
par cas d'usage). L'écran doit les appeler à la place des écritures génériques.

## Conventions communes

- **Confirmation (question Oui/Non de l'origine)** : `409` avec `code: "confirmation_requise"` et la question
  d'origine pour message (`core/confirmation.ts`). L'interface pose la question (`QuestionOuiNon`). Sur Oui,
  elle renvoie la même demande avec le drapeau de confirmation indiqué. Sur Non, elle ne fait rien.
- **Mot de passe de niveau** : `409` avec `code: "autorisation_requise"` et la question d'origine
  (« Mot de passe : » puis le complément). L'interface demande le mot de passe (saisie masquée, 3 essais au
  plus) et renvoie la demande avec `motDePasse`. Un mot de passe vide ferme la saisie sans message (origine).
- **Règle non respectée** : `400` avec le message d'origine. **Introuvable** : `404`.
- **Utilisateur** : il est lu dans la session (cookie `session`) ; sans session, l'identifiant est vide.

## POST /api/societe/fin-de-campagne

Origine : Fen_Principale › Btn_Fin_Campagne → `Menu.Menu_Fin_De_Campagne` (source absente). Contrôles relevés
dans `docs/specs/fen_principale.md` l. 511-528.

Corps :

```json
{ "IdSocieteSoc": 100, "confirme": true, "confirmeIrreversible": true, "motDePasse": "…", "confirmeRecalculEngagement": true }
```

Les drapeaux s'ajoutent un par un, dans l'ordre des refus reçus :

| Étape | Refus reçu | L'interface renvoie avec |
| --- | --- | --- |
| [COM-R3], [COM-R4], [COM-R5] | 400 « La famille doit être compris… », « La clé doit être compris… », « Le paramètre … n'est pas défini comme un paramètre valide » | — (arrêt) |
| [COM-R183] | 400 « Veuillez renseigner la date de clôture des parts dans Accueil-->Paramètres-->Préférences avant de procéder à la fin de campagne. » | — (arrêt) |
| [COM-R184] | 409 `confirmation_requise` « Vous allez effectuer la fin de campagne.↵Confirmez-vous votre choix ? » | `confirme: true` |
| [COM-R185] | 409 `confirmation_requise` « ATTENTION : 2ème confirmation, ce choix est irréversible.↵… » | `confirmeIrreversible: true` |
| [COM-R186] / [COM-R6] | 409 `autorisation_requise` « Mot de passe :↵Saisissez le mot de passe pour confirmer la fin de la campagne : 2025 » | `motDePasse` |
| [COM-R6] | 400 « Accès protégé niveau 3 refusé. » | nouvel essai de `motDePasse` (3 au plus) |
| [COM-R187] | 409 `confirmation_requise` « Confirmez-vous le recalcul de la date de fin d'engagement des apporteurs ?↵Durée d'engagement : N an(s)↵Engagement sera validé au JJ/MM/AAAA » | `confirmeRecalculEngagement: true` (sur Non : renvoyer `false` revient à abandonner) |

Réponse : `204` une fois la clôture faite. **État actuel** : la paire (Famille, Clef) de la date de clôture
des parts est inconnue (`application/reglages-fin-de-campagne.ts`). En exploitation, la demande est donc toujours
refusée par [COM-R183], avec son message d'origine, et sans rien modifier. Une fois les contrôles passés,
l'adaptateur provisoire de clôture répond `409` « La fin de campagne n'est pas encore disponible… » : ce message
n'existe **pas** à l'origine. Il inscrit aussi ce refus au journal de bord. Le lot L16 le remplacera.

## Écran Affichage (paramétrage des listes, DEC-28)

| Route | Corps | Réponse | Règles (origine) |
| --- | --- | --- | --- |
| `POST /api/sys_parametres_affichages/:id/champs` | `{ "Colonnes": "CHAMP[1]largeur\|CHAMP[0]0…" }` | `200` affichage | [COM-R323] 400 « Aucuns champs sélectionnés en affichage.↵Opération annulée. » (`Enregistre_Affichage_Champs`) |
| `POST /api/sys_parametres_affichages/:id/couleurs` | `{ "lignes": [{ "Champs": "VILLE", "Criteres": 2, "Valeurs": "…", "Textes": 0, "Lignes": 0 }] }` : toutes les lignes de la grille Table_Couleurs, complètes ou non | `200` affichage (`Couleurs` = lignes où Champs non vide, Criteres > 1 et Valeurs non vide, `Champ[critère][valeur][texte]ligne`, couleur 0 → -1) | [COM-R324] 400 « Aucuns champs sélectionnés.↵Opération annulée. » si `lignes` est vide (`Enregistre_Affichage_Couleurs`) ; 404 affichage introuvable |
| `POST /api/sys_parametres_affichages/:id/filtre` | `{ "lignes": [{ "Champs": "VILLE", "Conditions": 0, "Criteres": 2, "Valeurs": "…" }] }` : lignes de la grille Table_Filtres | `200` affichage (`Filtre` = lignes où Criteres > 1, `0[Champ][critère]valeur` puis `condition[Champ][critère]valeur`) | [COM-R325] 400 « Le filtre généré est invalide.↵Opération annulée » si le filtre est non vide et refusé par le test du filtre (`Enregistre_Affichage_Filtres`) ; 404 affichage introuvable. **État actuel** : le test du filtre (HFiltre) est provisoire et accepte tout filtre (DEC-28, format inconnu). |
| `POST /api/sys_parametres_affichages/:id/regroupement` | `{ "Regroupement": "<id sous grille>" \| "CHAMP[option]champs…" \| "" }` | `200` affichage | [COM-R326] 400 « L'option de regroupement n'a pas été saisi. » (`Enregistre_Affichage_Regroupements`) |
| `POST /api/sys_parametres_affichages/:id/supprimer` | `{ "confirme": true }` | `204` | 409 « Confirmez vous la suppression de l'affichage X ? » ; [COM-R327] 400 « L'affichage : X est définit par défaut pour l'utilisateur : U↵Opération annulée » ; [COM-R328] 400 « L'affichage : X est définit comme sous grille dans l'affichage : Y↵Opération annulée » (`Controle_Affichage_A_Supprimer`). Retire aussi l'affectation par défaut de l'utilisateur lui-même. |
| `POST /api/sys_parametres_affichages_defaut/definir` | `{ "IDParametres_Affichages": 100, "confirme": true }` | `201` affectation | [COM-R316] 409 « Confirmez vous l'affectation de l'affichage X comme affichage par défaut ? ». Retire l'affectation précédente de l'utilisateur sur la même liste (`Definir_Affichage_Par_Defaut`). |
| `POST /api/sys_parametres_affichages_defaut/:id/retirer` | `{ "confirme": true }` | `204` | [COM-R319] 409 « Confirmez vous la suppression de l'affichage X comme affichage par défaut ? » (`Supprimer_Affichage_Par_Defaut`) |

La suppression générique `DELETE /api/sys_parametres_affichages/:id` applique aussi [COM-R327] et [COM-R328],
sans confirmation et sans utilisateur.

[COM-R317], [COM-R318] (interception d'erreur) : toute erreur pendant `definir`, `retirer` ou `supprimer` interrompt
le traitement sans écriture ; l'interface reçoit l'erreur du filtre du socle.

Table libre › Garder (`WCP2_CWDTable.Garde_Filtre`, [COM-R320] à [COM-R322]) : aucune route. La procédure copie les
lignes sélectionnées de la grille dans la grille de sélection, ou relit la liste avec un filtre généré des lignes
sélectionnées ; elle n'accède à aucune table d'affichage. Ces contrôles (« Aucune ligne sélectionnée dans la liste
en cours », question « Vous avez demandé à garder N ligne(s)… » dès 1000 lignes) relèvent du gabarit de liste
de l'interface (DEC-28, lead front).

## Circuit documentaire (FI_TAB_CIRCUIT_DOC « Tab circuit doc », CIRCUIT_fic « Circuit du document »)

Tables `GED_CIRCUIT`, `GED_OBJET`, `GED_DOC`, `GED_AUTORISATION_UTILISATEUR` : demandées au lead back pour
`schema.sql` (colonnes d'origine, voir `infrastructure/persistence/ged.repository.ts`). Tant qu'elles n'existent
pas, toute opération répond `501` « Données indisponibles : la table … n'est pas encore créée dans la base. ».
Les règles n'ont pas d'identifiant `[XXX-Rn]` dans les documents : elles sont citées par leur procédure d'origine.

Utilisateur : celui de la session. Le référentiel (types de documents, responsables, services : tableaux
`Fonctions_Internes.tTab*`) et l'indicateur superviseur sont **provisoires et vides** (source absente) : tant
qu'ils manquent, aucune table n'a de type de document et aucun utilisateur n'est reconnu comme responsable.

| Route | Entrée | Réponse | Erreurs (origine) |
| --- | --- | --- | --- |
| `GET /api/ged_circuit/circuit?fichier=&numeroEnr=` | table et numéro de l'enregistrement suivi | `200 { objet \| null, etapes[] (avec STATUTS_LIB), boutons {nouveau, supprimer, modifier}, modificationLimiteeALaDerniere }` | — (Init_Circuit_Doc, RADFichierVersEcran, Controle_Boutons). `modifier` vaut pour la dernière étape ; si `modificationLimiteeALaDerniere`, griser « Modifier... » sur les autres. |
| `POST /api/ged_circuit/objet` | `{ fichier, numeroEnr, libelleObjet }` | `200` objet (retrouvé ou créé) | 400 « Numéro d'enregistrement de la table : X invalide » ; 400 « Impossible de créer l'objet » ; 403 bouton grisé (Controle_Object_ICS). À appeler sur « Nouveau », après l'enregistrement de la fiche appelante. |
| `POST /api/ged_circuit/objet/:id/libelle` | `{ libelleObjet }` | `204` | — (Valide_Object_ICS, à la fermeture de l'onglet) |
| `GET /api/ged_circuit/fiche?mode=Création\|Modif&IDObject_ICS=&IDDoc=&IDGED_CIRCUIT=` | mode et cible | `200 { etape (valeurs proposées), libelleObjet, etatChamps {combosOrigine, groupeOrigine, groupeDestination, commentaireEtDocument, receptionEtStatut} }` | 404 « Enregistrement source introuvable ! » ; 404 « L'enregistrement vient d'être supprimé par un autre poste. » (RAD_AFFICHE, Controle_Utilisateur) |
| `POST /api/ged_circuit/etapes` | `{ IDObject_ICS, NOLIG?, IDTA_SERVICE_ORIGINE, IDTA_RESPONSABLE_ORIGINE, DATE_DEMANDE, DELAI?, IDTA_SERVICE_DESTINATION, IDTA_RESPONSABLE_DESTINATION, DATE_RECEPTION?, COMMENTAIRE?, STATUTS?, IDDoc? }` | `201 { etape, nouvelleEtape?, message? }` | voir ci-dessous |
| `POST /api/ged_circuit/etapes/:id/modifier` | mêmes champs (sans `IDObject_ICS`) | `200 { etape, nouvelleEtape?, message? }` | voir ci-dessous ; 404 « L'enregistrement vient d'être supprimé par un autre poste. » |
| `POST /api/ged_circuit/etapes/:id/supprimer` | `{ confirme }` | `200 { nouvelleEtape?, message? }` | 409 `confirmation_requise` « Voulez-vous supprimer l'enregistrement ? » ; 403 bouton grisé ; 404 (RADBloque) |
| `GET /api/ged_doc/:id/contenu` | — | `200` fichier (`temp<IDDoc>.<ext>`) | 404 « Document introuvable » ; 400 « Impossible de récupérer le document » (Affiche_Doc) |

Erreurs de l'enregistrement d'une étape (OK de CIRCUIT_fic), dans l'ordre :
- 403 « Action non autorisée sur le circuit de ce document. » : bouton grisé par Controle_Boutons (objet archivé
  hors superviseur, pas de droit sur le circuit, étape autre que la dernière). **Message de la cible**, absent de
  l'origine, qui grise le bouton.
- 400 « Service d'origine obligatoire », « Responsable d'origine obligatoire », « Service de destination
  obligatoire », « Responsable de destination obligatoire » : **messages de la cible** (à l'origine, RAD_CONTROLE
  ouvre la liste vide sans message) ; puis 400 « Date de demande obligatoire » (origine).
- 400 « Les responsables suivant n'ont pas validé le circuit documentaire : ↵… » (Controle_Archivage, statut 3).

Après l'écriture (RAD_VALIDE, et SUPPRIME) : si la dernière étape est validée ou refusée, l'étape suivante est
créée (Controle_Nouvelle_Etape_A_Creer) et `message` porte l'information d'origine (« Suite à la validation… » ou
« Suite au refus… ») à afficher ; l'objet est archivé s'il a une étape au statut 3 ; le document de l'étape est
marqué suivi. L'interface relit ensuite le circuit (`GET …/circuit`) et revalide la fiche appelante.

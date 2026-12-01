# Contrat du module Connexion (L19)

Écran : Connexion (`connexion`, `#/connexion`), en mode classique (gbModeBaaS = Faux). Les erreurs ont la forme `{ statusCode, message, error }` du socle ; l'écran affiche `message` tel quel.

Messages marqués « cible » : le texte d'origine ne se lit pas dans les sources (ressource `<§…§>`). Ce sont des phrases courtes de la cible, que l'équipe doit valider.

## Lecture CRUD `/api/gpu_histomdp`

Ce sont les opérations du squelette (liste, lecture, création, modification, suppression). Les empreintes `MotPasse1` à `MotPasse3` ne sont jamais renvoyées. C'est une proposition de sécurité, à valider (DEC-23).

## POST /api/gpu_histomdp/se-connecter

« Se connecter » (`BTN_Connexion.Clic`). La route est protégée par `GardeOrigine`.

- Corps : `{ "login": string (non vide), "motDePasse": string }`
- 200 : `{ "login": string, "superviseur": boolean }`, plus l'en-tête `Set-Cookie` de session (HttpOnly, Secure, SameSite=Strict). Si `superviseur` est vrai, l'écran affiche le menu superviseur (`SEL_Action`, `OnAuthentificationOK`). Sinon il se ferme.
- Effet : à la première connexion d'un login, une ligne GPU_HistoMdp est créée avec la date du jour (`Cree_Histo_MotPasse`).
- 400, dans l'ordre des contrôles :
  - [CON-R5] première identification (`MotDePasseASaisir`) avec un mot de passe hors critères (1 majuscule, 1 minuscule, au moins 12 caractères) : « Le mot de passe ne respecte pas les critères de sécurité. » (cible)
  - [CON-R8] panne du registre des comptes : « La connexion a échoué. » (cible)
  - [CON-R9] identifiant inconnu ou mot de passe invalide : « Identifiant ou mot de passe incorrect. » (cible)
  - [CON-R10] autre échec : « Erreur de connexion » (origine, sans le résumé technique)
  - [CON-R15] mot de passe expiré : « Votre mot de passe à expiré.\nChangez votre mot de passe. » (origine)
- 403 : origine de la requête non admise.
- Hors périmètre : [CON-R6] et [CON-R7] (double authentification).

## POST /api/gpu_histomdp/se-deconnecter

Fermeture de la session (décision « Connexion : quel périmètre »).

- Pas de corps.
- 204 : la session est fermée et le cookie effacé.

## GET /api/gpu_histomdp/expiration?login=…

Appelée à la sortie du champ Identifiant (`SAI_Login`, `Controle_Validite_Expiration_MotPasse`), règle [CON-R15].

- 200 : `{ "expire": false, "joursRestants": number | null }`. `joursRestants` n'est renseigné que s'il vaut 100 ou moins (« expire dans n jour(s) »).
- 400 : « Votre mot de passe à expiré.\nChangez votre mot de passe. » L'écran grise alors le mot de passe et « Se connecter ».
- La durée (`nNombreSemainesMotPasseValide`) est réglée dans `application/reglages-connexion.ts`. Tant qu'elle n'est pas réglée, aucun mot de passe n'expire.

## GET /api/parametres?famille=…&clef=…

Lecture d'un paramètre côté serveur selon la session (demande du lot L0 pour la page Entrée, décision « Le socle exposera-t-il une lecture de paramètre résolue côté serveur selon la session »). Pas de règle d'origine propre : la valeur vient du port « paramètres » du socle (DEC-13). Le lot Connexion ne fournit que l'utilisateur de la session (cookie `session`).

- Requête : `famille` et `clef` (chaînes non vides, colonnes Famille et Clef de SYS_PARAMS_DEFINITIONS).
- 200 : `{ "famille": string, "clef": string, "valeur": string | null }`. `valeur` vaut null quand le paramètre n'a pas de valeur.
- Sans session (pas de cookie, ou session fermée), la lecture se fait sans utilisateur. Il n'y a pas de refus.
- 400 : `famille` ou `clef` manquant.
- 501 : « La lecture des paramètres n’est pas encore disponible. » (message du socle). C'est la réponse actuelle, tant que le lead back n'a pas branché `ParametresPort.lire`. En attendant, la page Entrée garde la valeur par défaut de la définition.
- À reprendre : le choix de la valeur selon l'utilisateur (ligne de l'utilisateur ou « TOUS », campagne, société, Valeur_Par_Defaut) dépend de Composant_Parametres, dont les sources sont absentes (DEC-11). Cette règle appartient au socle. L'identifiant de la session lui est transmis par `lire(famille, clef, login)`, signature demandée au lead back ; il sera pris en compte dès que le cœur l'acceptera.
- Côté serveur, les autres modules ont la même lecture par `public/` (`ConnexionGateway.lireParametre`, `ConnexionGateway.loginDeLaSession`), exportée par `ConnexionModule`.

## POST /api/gpu_histomdp/modifier-mot-de-passe

« Enregistrer le mot de passe » (`BTN_ModifMotPasse.Clic`). La route est protégée par `GardeOrigine`. Elle n'exige pas de session, car l'ancien mot de passe est vérifié.

- Corps : `{ "login": string, "ancienMotDePasse": string, "nouveauMotDePasse": string }`
- 200 : `{ "expire": false, "joursRestants": number | null }`, qui donne le nouvel état d'expiration. Le message de succès d'origine (toast) est illisible dans les sources.
- Effet (`Maj_Histo_MotPasse`) : `Date_Maj` prend la date du jour. Les empreintes sont décalées (MotPasse3 ← MotPasse2, MotPasse2 ← MotPasse1), puis MotPasse1 reçoit l'empreinte de l'ANCIEN mot de passe.
- 400, dans l'ordre d'origine. Ces contrôles n'ont pas d'identifiant de règle :
  1. nouveau mot de passe hors critères : « Le mot de passe ne respecte pas les critères de sécurité. » (cible)
  2. nouveau mot de passe égal à l'ancien : « Le nouveau mot de passe doit être différent de l'ancien. » (cible)
  3. ancien mot de passe incorrect : « L'ancien mot de passe est incorrect. » (cible)
  4. nouveau mot de passe égal à l'un des trois derniers : « Le mot de passe saisi est égal à un des trois derniers mots de passe utilisé. » (origine)
  5. échec de la modification du compte : « La modification du mot de passe a échoué. » (cible)

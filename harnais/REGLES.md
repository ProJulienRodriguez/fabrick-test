# Règles du harnais

> Généré depuis `harnais/regles.json` par `node scripts/harnais.mjs` : ne pas modifier à la main. Les règles se gèrent depuis Studio (onglet Harnais).

## Consignes

- Une règle de gestion s'écrit dans domain/rules/ (fonction pure, testée) et s'appelle depuis le service applicatif ; jamais dans un contrôleur, un schéma Zod ou un dépôt. — `metier-dans-le-domaine`
- N'invente aucune règle ni aucun message : ce qui ne se traduit pas reste en commentaire, précédé de « À reprendre : » et de la raison. — `pas-d-invention`
- Un vert ne compte que si le garde-fou mord : ne désactive, n'ignore ni ne contourne aucune règle ; si une règle bloque à tort, arrête-toi et pose la question. — `garde-fou-vert`

## Interdits dans le code

- Le temps s'injecte (ClockPort, ou `now` en paramètre) : new Date() rend la règle impossible à tester. (zones : api.domaine, api.application, web.entites) — `domaine-sans-date`
- Un tirage non injecté est non testable : passer par un port. (zones : api.domaine, api.application) — `domaine-sans-hasard`
- Pas de setter public dans le domaine : muter par une méthode d'intention. (zones : api.domaine) — `domaine-sans-setter`
- process.env ne se lit que dans src/core/config/env.ts : injecter la configuration. (zones : api.domaine, api.application, api.infrastructure, api.presentation) — `configuration-confinee`
- Une règle métier lève une BusinessError (core/errors) : le filtre HTTP la traduit en statut. (zones : api.domaine, api.application) — `controleur-sans-exception-http-metier`
- Un dialogue vient du socle d'interface (shared/ui : Dialogue, QuestionOuiNon, DialogueSaisie) : jamais de <dialog> écrit dans un écran. S'il en manque un, le demander au lead front. (zones : web.pages) — `ui-commune-dialogue`
- Un montant, un nombre ou une date se formate avec le socle d'interface (shared/ui : formatMontant, formatNombre, formatDate). (zones : web.pages) — `ui-commune-format`

## Imports interdits

- Le domaine ne dépend pas du framework : une erreur métier étend BusinessError (core/errors), pas HttpException. (zones : api.domaine) — `domaine-sans-framework`
- Le pilote de base reste dans l'infrastructure : passer par le port du dépôt (application/ports). (zones : api.domaine, api.application, api.presentation) — `domaine-sans-base`
- Un module n'importe pas les couches d'un autre module : passer par sa surface public/ (port local + gateway). (zones : api.domaine, api.application, api.infrastructure, api.presentation) — `modules-isoles`
- Une page ou une fonctionnalité utilise le port d'une entité (useGateway), jamais son adaptateur : seul app/ branche les adaptateurs. (zones : web.pages, web.widgets, web.features) — `interface-sans-adaptateur`

## Lint bloquant

- `acelys/no-hardcoded-credentials` — `mot-de-passe-en-dur`
- `acelys/max-function-nesting` — `imbrication`
- `acelys/sort-requires-comparator` — `tri-avec-comparateur`
- `acelys/regex-anchor-precedence` — `regex-ancres`
- `acelys/no-mutating-array-order` — `tableau-non-mute`
- `acelys/upload-size-limit` — `televersement-plafonne`
- `acelys/jsx-ambiguous-spacing` — `jsx-espaces`
- `sonarjs/cognitive-complexity` — `complexite-cognitive`
- `sonarjs/code-eval` — `pas-d-eval`
- `sonarjs/slow-regex` — `regex-lente`
- `sonarjs/pseudo-random` — `hasard-previsible`
- `sonarjs/no-nested-conditional` — `conditions-imbriquees`
- `sonarjs/no-identical-functions` — `fonctions-identiques`

## Commandes refusées aux agents

- Suppression récursive de la racine refusée. — `pas-de-suppression-massive`
- Destruction de données refusée : passer par une migration relue par un humain. — `pas-de-base-detruite`
- Commande git destructive refusée : l'intégration se fait par Studio, sur validation humaine. — `pas-de-git-force`
- Sauter une vérification pour obtenir un vert est interdit : corriger le code, ou demander une décision humaine. — `pas-de-verification-sautee`

## Fichiers protégés

- Fichier sensible : lecture et écriture refusées aux agents. — `fichiers-sensibles`
- Le harnais ne se modifie pas par un agent : il se gère depuis Studio (onglet Harnais), avec une raison et un historique. — `harnais-protege`

## Contenus refusés aux agents

- Affaiblir un garde-fou dans le code (désactivation de règle, test sauté ou isolé) est interdit : corriger le code, ou demander une décision humaine. — `pas-de-garde-fou-affaibli`

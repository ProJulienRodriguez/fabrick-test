# AGENTS.md — ClientX (application cible)

Contexte qui fait autorité pour tout agent (humain ou IA) qui modifie ce dépôt. Les règles
précises sont dans `harnais/REGLES.md` (généré) ; leur source est `harnais/regles.json`, gérée
depuis Studio (onglet Harnais), jamais à la main par un agent.

## Architecture

### API (NestJS, hexagonale)

```
api/src/
├── main.ts, app.module.ts           racine
├── core/                            socle : config/env.ts (seul lecteur de process.env),
│                                    errors/ (BusinessError + filtre HTTP), validation.ts (Zod),
│                                    persistence/ (port générique, base, mémoire), time/clock.ts
└── modules/<lot>/
    ├── <lot>.module.ts              câblage (seul à connaître les adaptateurs)
    ├── domain/                      entités, rules/ (règles pures) — sans framework
    ├── application/                 ports/ (dépôts), services (orchestration)
    ├── infrastructure/persistence/  adaptateurs (base, mémoire)
    ├── presentation/                http/ (contrôleurs minces), schemas/ (Zod)
    └── public/                      surface pour les autres modules (port + gateway)
```

Dépendances permises : domain → core ; application → domain, core, public ;
infrastructure → domain, application, core, public ; presentation → domain, application, core.

### Interface (React, Feature-Sliced Design + hexagonal)

```
web/src/
├── app/                    composition root : routes, adaptateurs branchés (gateways.ts)
├── pages/<lot>/            écrans du lot (ui/), surface index.ts
├── widgets/, features/     blocs et actions réutilisables (à créer au besoin)
├── entities/<table>/       model/ (domaine), api/ (port + jeton), infrastructure/ (adaptateur
│                           HTTP, branché par app/ seulement), index.ts (surface publique)
└── shared/                 api (client HTTP), di (ports, useGateway), router, ui (socle),
                            ds (design system : composants du kit, catalogue.json)
```

Une couche n'importe que les couches inférieures (app → pages → widgets → features → entities →
shared) ; un slice ne s'importe que par son `index.ts` ; les écrans utilisent le port d'une entité
(`useGateway`), jamais son adaptateur.

Les composants communs (dialogues Oui/Non et de saisie, messages, en-tête de page, formats de
montant et de date) sont dans le socle d'interface `shared/ui` : un écran les utilise et ne les
recrée jamais (le harnais refuse un `<dialog>` ou un formatage de montant écrit dans un écran). Le
socle et le cadre (`app/`) appartiennent au lead front : un composant qui manque se demande à lui.

Le design system `shared/ds` (page vivante : `#/design-system`) donne un composant typé par
élément du kit (`Bouton`, `Champ`, `Carte`, `Tableau`, `Badge`, `Icone`…), qui pose les classes
du kit et transmet toute prop HTML (`data-testid`, `onClick`, `value`…) : un écran les utilise
plutôt que d'écrire les classes à la main. Il est généré (`catalogue.json`) : ne pas le modifier.

## À FAIRE

- Écrire chaque règle de gestion dans `domain/rules/` (fonction pure, testée) et l'appeler depuis
  le service applicatif ; lever une `BusinessError` (catégorie : invalid, not_found, conflict…).
- Recevoir le temps (`ClockPort`) et la configuration (`core/config/env.ts`) en paramètre.
- Valider toute entrée par son schéma Zod (`parseOrBadRequest`).
- Écrire un test par règle traduite, à côté du fichier testé.
- Lancer `pnpm dod` (ou `./verifier` dans un espace d'agent) après chaque modification.

## À NE PAS FAIRE

- ❌ Règle métier dans un contrôleur, un schéma Zod, un dépôt ou un composant d'écran.
- ❌ Importer les internals d'un autre module (API) ou d'un autre slice (interface) : passer par
  sa surface publique (`public/`, `index.ts`).
- ❌ `new Date()`, `Math.random()`, `process.env` dans le domaine ou l'application.
- ❌ Affaiblir un garde-fou pour obtenir un vert : commentaire de désactivation (ignoré de toute
  façon : `noInlineConfig`), test sauté ou isolé, entrée ajoutée à une liste de dette, règle
  désactivée. Si une règle bloque à tort : s'arrêter et poser la question.
- ❌ Modifier le harnais (`harnais/`, `.claude/`, `tooling/eslint/`, configurations de lint,
  `scripts/dod.sh`, `scripts/cliquet.mjs`) : refusé par les hooks.
- ❌ Inventer une règle ou un message absent de l'application d'origine.

## Garde-fous (bloquants)

| Outil | Ce qu'il garde |
| --- | --- |
| `eslint-plugin-boundaries` | direction des dépendances entre couches (API) et entre couches FSD (interface) |
| `no-restricted-syntax` / `no-restricted-imports` | interdits du harnais, par zone (`harnais/regles.json`) |
| `.dependency-cruiser.cjs` | frontières de modules et de slices (surface publique seule), absence de cycle |
| règles `acelys/*` et sonarjs | qualité bloquante (complexité, regex, secrets, tri…) |
| `scripts/cliquet.mjs` | la dette ne fait que décroître ; aucune règle supprimée ni désactivée sans raison |
| `scripts/harnais.mjs --verifier` | `harnais/REGLES.md` à jour |
| `.claude/hooks/garde.mjs` | commandes, fichiers et contenus refusés aux agents |

`pnpm dod` enchaîne le tout. Rouge = pas d'intégration (Studio n'intègre un lot que sur
validation humaine).

## Attentes de comportement

- **Vérifier qu'un garde-fou mord** avant de croire un vert : réintroduire volontairement la
  violation, constater l'échec, restaurer.
- Signaler ce qui n'a pas été vérifié ; une `dod` verte ne prouve pas que l'application démarre.
- S'arrêter et poser une question (`QUESTION : …`) plutôt que contourner une règle.

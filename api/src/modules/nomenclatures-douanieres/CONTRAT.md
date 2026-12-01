# Contrat d'API du module `nomenclatures-douanieres` (L6)

La ressource `/api/zcodespostaux` (table ZCODESPOSTAUX, villes et codes postaux) garde les opérations d'`openapi.json`
(liste, lecture, création, modification, suppression), sans règle : aucun écran du lot n'a de règle sur ces écritures.
Ce document décrit l'opération ajoutée.

Les tables des écrans du lot (FAMILLES_PRODUITS_DOUANES, NOMENCLATURE_CEE, PRODUITS_DOUANES, TYPES_DROITS : module
`referentiel` ; SOUS_ENTREPOSITAIRES : module `apporteurs` ; VITI_RECETTES_DOUANES : module `imports-de-donnees`) ne
sont pas dans ce module : les pages générées (liste + fiche) utilisent les ressources de ces modules.

## `GET /api/zcodespostaux/par-code-postal?codePostal=<saisie>` — villes d'un code postal

Origine : `liste-des-recettes-douanes-fiche`, super-champ `SC_CP_Ville`, `SAI_CODEPOSTAL — Sortie du champ`
(docs/origine/fiche_viti_recettes_douanes.md l. 1043-1064) ; règles sans identifiant à l'origine,
`domain/rules/villes-par-code-postal.ts`.

- **Entrée** : `codePostal` (chaîne, 10 caractères au plus, facultatif). Au-delà : `400`.
- **Réponse** `200` : `{ villes: Zcodespostaux[], selection: Zcodespostaux | null }`.
  - Code postal vide ou fait d'espaces (`SAI_CODEPOSTAL ~= ""`) : `villes` vide, `selection` null — l'écran vide la ville.
  - Sinon : les villes dont le code postal **commence par** la saisie (`CodePostal like '<cp>*'`), dans l'ordre de la base.
  - Une seule ville trouvée (`HNbEnr = 1`) : elle est dans `selection`, l'écran la sélectionne et met le curseur sur la
    ville ; plusieurs ou aucune : `selection` null, l'écran ouvre la liste des villes.
- **Erreurs** : `400` (chaîne de requête invalide).

## `GET /api/zcodespostaux/controle-ville?ville=<ville affichée>&codePostal=<saisie>` — sortie du champ ville

Origine : `liste-des-recettes-douanes-fiche`, `COMBO_ZCODESPOSTAUX — Sortie du champ` (l. 943-978) ; règle sans
identifiant à l'origine, `controlerVille` dans `domain/rules/villes-par-code-postal.ts`. Lecture seule : rien n'est écrit.

- **Entrée** : `ville` (32 caractères au plus) et `codePostal` (10 au plus), facultatifs. Au-delà : `400`.
- **Réponse** `200`, selon `resultat` :
  - `{ resultat: "trouvee", codePostal, ville }` : ville référencée (égalité exacte sur `Ville`) ; l'écran met
    `codePostal` (celui de la première ligne trouvée) dans le champ code postal.
  - `{ resultat: "refusee", codePostal }` : ville non vide inconnue ; l'écran rouvre la liste des villes et garde le
    curseur sur la ville (`ComboOuvre` + `RepriseSaisie`), **sans message** (l'origine n'en affiche pas).
  - `{ resultat: "vide", codePostal: "" }` : ville vide ; l'écran vide le code postal et y place le curseur (l. 975-977).
- **Erreurs** : `400` (chaîne de requête invalide).
- **Hypothèse** (consigne de l'équipe) : `bAutoriseVilleSansCP` vaut faux (`AUTORISE_VILLE_SANS_CP = false`) ; la
  condition d'origine `PAS bAutoriseVilleSansCP OU code postal vide` est gardée. Une ville inconnue est donc toujours
  refusée ; aucune question d'ajout n'est posée.

## Non porté par le serveur (à reprendre)

- Liste de la combo ville à l'entrée dans le champ (requête `REQ_CP`, l. 896-921) : la requête n'est pas dans l'espace.
- Ajout d'une ville inconnue (l. 951-972) — option désactivée par hypothèse ; table ZCODESPOSTAUX sans lot propriétaire
  (docs/decisions-architecture.md l. 230) : question « La ville '%1' n'est pas référencée dans la table des villes
  existantes. Confirmez-vous votre saisie et son ajout dans la table des villes  ? », puis création avec
  `Département = Gauche(CodePostal, 2)`.
- Contrôle `Controle_Fiche_Local` de la fiche des produits douanes (code, libellé et catégorie obligatoires ; catégorie 1
  sans type de droit, autre catégorie avec un type de droit) : fait provisoirement côté écran ; le module `referentiel`
  (propriétaire de PRODUITS_DOUANES) doit l'exposer côté serveur.
- [IMP-R30], [IMP-R6], [IMP-R42] : confirmations des écrans d'import (lot L18 « Imports de données », module
  `imports-de-donnees`), pas des écrans de ce lot : aucun écran ni procédure de `docs/origine` de ce lot ne les
  contient. « L15 Imports » était l'ancien numéro (docs/plan-migration.md) ; DECISIONS.md « Quels numéros de lot font
  foi ? » retient L18, comme le module `dialogues-communs`.

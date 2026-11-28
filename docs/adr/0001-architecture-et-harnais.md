# ADR-0001 — Architecture hexagonale, FSD et harnais anti-dérive

- Statut : proposé — à valider par un expert
- Portée : ClientX, application cible générée par wdparse

## Contexte

L'application est réécrite en grande partie par des agents IA, lot par lot. Sans garde-fous
outillés, un agent dérive : règle métier dans un contrôleur, import entre modules, test sauté pour
obtenir un vert.

## Décision

- API en architecture hexagonale (domaine, application, infrastructure, présentation ; socle
  `core/`), reprise de l'Academy Acelys (ADR-0002 à 0008 de `ia-factory-poc`).
- Interface en Feature-Sliced Design, avec des segments hexagonaux dans les entités (modèle, port,
  adaptateur) et l'injection des adaptateurs dans `app/` seulement.
- Harnais : règles déclarées dans `harnais/regles.json`, appliquées par le lint, les tests
  d'architecture, les hooks des agents et le cliquet ; porte unique `pnpm dod`.

## Conséquences

- ✅ Une dérive échoue la `dod` au lieu d'apparaître en revue.
- ✅ Les règles se gèrent depuis Studio, avec historique ; le cliquet empêche d'élargir la dette.
- ⚠️ Plus de fichiers par ressource ; le gabarit est généré, pas écrit à la main.

# Harnais anti-dérive

- `regles.json` : les règles (interdits par zone, lint bloquant, commandes, fichiers et contenus
  refusés aux agents, consignes) et la dette tolérée. Lu à l'exécution par `eslint.config.mjs`,
  `.dependency-cruiser.cjs`, `.claude/hooks/garde.mjs` et `scripts/cliquet.mjs`.
- `cliquet.json` : référence du cliquet. La dette ne dépasse jamais cette référence ; une règle
  qui y figure ne disparaît pas (on la désactive, avec une raison dans `desactivation.raison`).
- `REGLES.md` : rendu lisible des règles actives (`node scripts/harnais.mjs`).

Les règles se gèrent depuis Studio (onglet Harnais) : chaque changement est tracé (auteur, date,
raison). Un agent ne modifie pas ce dossier (hook `harnais-protege`).

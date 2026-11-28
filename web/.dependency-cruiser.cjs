/*
 * Tests d'architecture de l'interface (harnais, ADR-0001) : slices FSD isolés (pas d'import entre
 * slices d'une même couche), surface publique seule (index.ts), modèle des entités pur, aucun
 * cycle. ESLint garde l'ordre des couches. La dette (« inter-slice ») ne fait que décroître.
 */
const { readFileSync } = require('node:fs');
const { join } = require('node:path');

const HARNAIS = JSON.parse(readFileSync(join(__dirname, '..', 'harnais', 'regles.json'), 'utf8'));
const DETTE_INTER_SLICE = HARNAIS.dette?.['inter-slice'] ?? [];
const SLICES = '(pages|widgets|features|entities)';

module.exports = {
  forbidden: [
    { name: 'no-circular', severity: 'error', comment: 'Aucune dépendance circulaire.', from: {}, to: { circular: true } },
    {
      name: 'slices-isoles',
      severity: 'error',
      comment: "Un slice n'importe pas un autre slice de la même couche (FSD) : passer par une couche inférieure.",
      from: { path: `^src/${SLICES}/([^/]+)/` },
      to: { path: '^src/$1/', pathNot: ['^src/$1/$2/', ...DETTE_INTER_SLICE] },
    },
    {
      name: 'surface-publique-des-slices',
      severity: 'error',
      comment: "Un slice ne s'importe que par son index.ts (surface publique).",
      from: { path: `^src/${SLICES}/([^/]+)/` },
      to: { path: `^src/${SLICES}/[^/]+/.`, pathNot: ['^src/$1/$2/', '/index\\.tsx?$', ...DETTE_INTER_SLICE] },
    },
    {
      name: 'surface-publique-depuis-app',
      severity: 'error',
      comment: "app/ et shared/ n'importent un slice que par son index.ts ; seul app/ branche les adaptateurs des entités.",
      from: { path: '^src/(app|shared)/' },
      to: { path: `^src/${SLICES}/[^/]+/.`, pathNot: ['/index\\.tsx?$', '^src/entities/[^/]+/infrastructure/'] },
    },
    {
      name: 'modele-pur',
      severity: 'error',
      comment: "Le modèle d'une entité (domaine) ne dépend ni de son port ni de son adaptateur.",
      from: { path: '^src/entities/[^/]+/model/' },
      to: { path: '^src/entities/[^/]+/(api|infrastructure)/' },
    },
  ],
  options: {
    doNotFollow: { path: 'node_modules' },
    exclude: { path: '\\.(spec|test)\\.tsx?$' },
    tsConfig: { fileName: 'tsconfig.json' },
    tsPreCompilationDeps: true,
    enhancedResolveOptions: { extensions: ['.ts', '.tsx', '.js', '.json'] },
  },
};

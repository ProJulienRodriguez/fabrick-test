/*
 * Tests d'architecture de l'API (harnais, ADR-0001) : frontières de modules et absence de cycle.
 * ESLint garde les COUCHES, dependency-cruiser garde les FRONTIÈRES.
 * La dette (harnais/regles.json, liste « inter-module ») ne fait que décroître.
 */
const { readFileSync } = require('node:fs');
const { join } = require('node:path');

const HARNAIS = JSON.parse(readFileSync(join(__dirname, '..', 'harnais', 'regles.json'), 'utf8'));
const DETTE_INTER_MODULE = HARNAIS.dette?.['inter-module'] ?? [];

module.exports = {
  forbidden: [
    { name: 'no-circular', severity: 'error', comment: 'Aucune dépendance circulaire.', from: {}, to: { circular: true } },
    {
      name: 'pas-import-inter-module',
      severity: 'error',
      comment:
        "Un module ne dépend que de la surface public/ d'un autre module, jamais de ses internals : " +
        'un port local dans application/ports/ et un adaptateur gateway dans infrastructure/.',
      from: { path: '^src/modules/([^/]+)/' },
      to: {
        path: '^src/modules/([^/]+)/',
        pathNot: ['^src/modules/$1/', '^src/modules/[^/]+/public/', '^src/modules/[^/]+/[^/]+\\.module\\.ts$', ...DETTE_INTER_MODULE],
      },
    },
  ],
  options: {
    doNotFollow: { path: 'node_modules' },
    exclude: { path: '(\\.spec\\.ts$|/testing/)' },
    tsConfig: { fileName: 'tsconfig.json' },
    tsPreCompilationDeps: true,
    // Sans extensions explicites, les imports TS restent non résolus et la règle ne voit rien.
    enhancedResolveOptions: { extensions: ['.ts', '.js', '.json', '.node'] },
  },
};

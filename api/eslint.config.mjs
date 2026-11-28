import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import boundaries from 'eslint-plugin-boundaries';
import sonarjs from 'eslint-plugin-sonarjs';
import { ACELYS, blocsDesZones, dette, reglesLint } from '../tooling/eslint/harnais.mjs';

/*
 * Garde-fous de l'API (harnais anti-dérive, ADR-0001) : erreurs bloquantes, pas des remarques de
 * revue. Les interdits et le lint viennent de harnais/regles.json ; la dette (cliquet) ne fait
 * que décroître.
 */
const ZONES = [
  { zone: 'api.domaine', files: ['src/modules/*/domain/**/*.ts'] },
  { zone: 'api.application', files: ['src/modules/*/application/**/*.ts'] },
  { zone: 'api.infrastructure', files: ['src/modules/*/infrastructure/**/*.ts'] },
  { zone: 'api.presentation', files: ['src/modules/*/presentation/**/*.ts'] },
];
const DETTE_COUCHES = dette('couches');

export default tseslint.config(
  { ignores: ['dist/**', 'node_modules/**', '**/*.js', '**/*.cjs', '**/*.mjs'] },
  // Les commentaires de désactivation sont ignorés : un garde-fou ne s'éteint pas dans le code.
  { linterOptions: { noInlineConfig: true } },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.ts'],
    rules: {
      'no-undef': 'off',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
    },
  },

  ...blocsDesZones(ZONES, dette('domaine')),

  // Direction des dépendances entre couches (hexagonal).
  {
    files: ['src/**/*.ts'],
    plugins: { boundaries },
    settings: {
      'import/resolver': { typescript: { alwaysTryTypes: true, project: './tsconfig.json' } },
      'boundaries/include': ['src/**/*'],
      'boundaries/elements': [
        { type: 'core', pattern: 'src/core' },
        { type: 'domain', pattern: 'src/modules/*/domain' },
        { type: 'application', pattern: 'src/modules/*/application' },
        { type: 'infrastructure', pattern: 'src/modules/*/infrastructure' },
        { type: 'presentation', pattern: 'src/modules/*/presentation' },
        { type: 'public', pattern: 'src/modules/*/public' },
        { type: 'module', pattern: 'src/modules/*/*.module.ts', mode: 'file' },
        { type: 'racine', pattern: 'src/*.ts', mode: 'file' },
      ],
    },
    rules: {
      // Un fichier hors des couches serait invisible à la règle de dépendances.
      'boundaries/no-unknown-files': 'error',
      'boundaries/no-unknown-dependencies': 'error',
      'boundaries/dependencies': [
        'error',
        {
          default: 'disallow',
          policies: [
            { from: { element: { types: 'domain' } }, allow: { to: { element: { types: { anyOf: ['domain', 'core'] } } } } },
            {
              from: { element: { types: 'application' } },
              allow: { to: { element: { types: { anyOf: ['domain', 'application', 'core', 'public'] } } } },
            },
            {
              from: { element: { types: 'infrastructure' } },
              allow: { to: { element: { types: { anyOf: ['domain', 'application', 'infrastructure', 'core', 'public'] } } } },
            },
            // La présentation n'atteint pas `public` : la surface publique sert aux AUTRES modules.
            {
              from: { element: { types: 'presentation' } },
              allow: { to: { element: { types: { anyOf: ['domain', 'application', 'presentation', 'core'] } } } },
            },
            {
              from: { element: { types: 'public' } },
              allow: { to: { element: { types: { anyOf: ['domain', 'application', 'core', 'public'] } } } },
            },
            // Câblage du module : ses couches, le socle, la racine des autres modules.
            {
              from: { element: { types: 'module' } },
              allow: {
                to: {
                  element: {
                    types: { anyOf: ['domain', 'application', 'infrastructure', 'presentation', 'public', 'core', 'module'] },
                  },
                },
              },
            },
            { from: { element: { types: 'racine' } }, allow: { to: { element: { types: { anyOf: ['module', 'core', 'racine'] } } } } },
            { from: { element: { types: 'core' } }, allow: { to: { element: { types: 'core' } } } },
          ],
        },
      ],
    },
  },
  ...(DETTE_COUCHES.length > 0 ? [{ files: DETTE_COUCHES, rules: { 'boundaries/dependencies': 'off' } }] : []),

  {
    files: ['**/*.spec.ts', 'test/**/*.ts'],
    rules: {
      'boundaries/dependencies': 'off',
      'no-restricted-syntax': 'off',
      '@typescript-eslint/no-non-null-assertion': 'off',
    },
  },

  // Lint bloquant du harnais (acelys/*, sonarjs), tests compris : en dernier, rien ne l'éteint.
  { files: ['**/*.ts'], plugins: { sonarjs, acelys: ACELYS }, rules: reglesLint('api') },
);

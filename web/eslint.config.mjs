import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import boundaries from 'eslint-plugin-boundaries';
import sonarjs from 'eslint-plugin-sonarjs';
import { ACELYS, blocsDesZones, dette, reglesLint } from '../tooling/eslint/harnais.mjs';

/*
 * Garde-fous de l'interface (harnais anti-dérive, ADR-0001) : Feature-Sliced Design (une couche
 * n'importe que les couches inférieures) et hexagonal (les adaptateurs des entités ne sont
 * branchés que par app/). Interdits et lint lus dans harnais/regles.json.
 */
const ZONES = [
  { zone: 'web.app', files: ['src/app/**/*.{ts,tsx}'] },
  { zone: 'web.pages', files: ['src/pages/**/*.{ts,tsx}'] },
  { zone: 'web.widgets', files: ['src/widgets/**/*.{ts,tsx}'] },
  { zone: 'web.features', files: ['src/features/**/*.{ts,tsx}'] },
  { zone: 'web.entites', files: ['src/entities/**/*.{ts,tsx}'] },
  { zone: 'web.shared', files: ['src/shared/**/*.{ts,tsx}'] },
];
const DETTE_COUCHES = dette('couches');
const vers = (...types) => ({ to: { element: { types: { anyOf: types } } } });

export default tseslint.config(
  { ignores: ['dist/**', 'node_modules/**', '**/*.js', '**/*.cjs', '**/*.mjs'] },
  { linterOptions: { noInlineConfig: true } },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    rules: {
      'no-undef': 'off',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
    },
  },

  ...blocsDesZones(ZONES, dette('domaine')),

  {
    files: ['src/**/*.{ts,tsx}'],
    plugins: { boundaries },
    settings: {
      'import/resolver': { typescript: { alwaysTryTypes: true, project: './tsconfig.json' } },
      'boundaries/include': ['src/**/*'],
      'boundaries/elements': [
        { type: 'app', pattern: 'src/app' },
        // Adaptateurs des entités, AVANT les entités : seul app/ les branche.
        { type: 'entite-infra', pattern: 'src/entities/*/infrastructure' },
        { type: 'pages', pattern: 'src/pages/*' },
        { type: 'widgets', pattern: 'src/widgets/*' },
        { type: 'features', pattern: 'src/features/*' },
        { type: 'entites', pattern: 'src/entities/*' },
        { type: 'shared', pattern: 'src/shared/*' },
      ],
    },
    rules: {
      'boundaries/no-unknown-files': 'error',
      'boundaries/no-unknown-dependencies': 'error',
      'boundaries/dependencies': [
        'error',
        {
          default: 'disallow',
          policies: [
            { from: { element: { types: 'app' } }, allow: vers('app', 'pages', 'widgets', 'features', 'entites', 'entite-infra', 'shared') },
            { from: { element: { types: 'pages' } }, allow: vers('pages', 'widgets', 'features', 'entites', 'shared') },
            { from: { element: { types: 'widgets' } }, allow: vers('widgets', 'features', 'entites', 'shared') },
            { from: { element: { types: 'features' } }, allow: vers('features', 'entites', 'shared') },
            { from: { element: { types: 'entites' } }, allow: vers('entites', 'shared') },
            { from: { element: { types: 'entite-infra' } }, allow: vers('entite-infra', 'entites', 'shared') },
            { from: { element: { types: 'shared' } }, allow: vers('shared') },
          ],
        },
      ],
    },
  },
  ...(DETTE_COUCHES.length > 0 ? [{ files: DETTE_COUCHES, rules: { 'boundaries/dependencies': 'off' } }] : []),

  { files: ['**/*.{ts,tsx}'], plugins: { sonarjs, acelys: ACELYS }, rules: reglesLint('web') },
);

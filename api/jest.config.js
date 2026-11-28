// Tests unitaires (src/, *.spec.ts) et de l'API (test/, *.e2e-spec.ts), sans base.
module.exports = {
  testEnvironment: 'node',
  testRegex: '(\\.spec|\\.e2e-spec)\\.ts$',
  transform: { '^.+\\.ts$': ['ts-jest', { tsconfig: 'tsconfig.spec.json' }] },
};

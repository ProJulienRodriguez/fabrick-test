/*
 * `.sort()` / `.toSorted()` sans fonction de comparaison — miroir de Sonar S2871 (High).
 *
 * Sans comparateur, le tri compare les représentations TEXTE en unités UTF-16 : `[10, 9]` reste
 * `[10, 9]`, et « Éric » passe après « Zoé ». Il faut dire l'ordre voulu : `(a, b) => a - b` pour
 * des nombres, `(a, b) => a.localeCompare(b)` pour du texte.
 *
 * Pourquoi une règle maison plutôt que `sonarjs/no-alphabetical-sort` : celle-ci a besoin des
 * informations de type (elle ne vise que les tableaux de chaînes), que nos configs ESLint
 * n'activent pas — elle ne verrait donc rien. Et `no-restricted-syntax` est exclu : le redéclarer
 * dans un bloc ÉCRASE la valeur des blocs précédents (piège consigné dans CLAUDE.md). Cette
 * règle-ci est plus stricte que Sonar : elle vise tout tableau, ce qui revient au même conseil.
 */
const SORTERS = new Set(['sort', 'toSorted']);

/** @type {import('eslint').Rule.RuleModule} */
export default {
  meta: {
    type: 'problem',
    docs: { description: 'Exige une fonction de comparaison pour sort/toSorted (Sonar S2871)' },
    messages: {
      missing:
        '`.{{name}}()` sans comparateur trie le TEXTE en UTF-16 (Sonar S2871) : `(a, b) => a - b` ou `(a, b) => a.localeCompare(b)`.',
    },
    schema: [],
  },
  create(context) {
    return {
      CallExpression(node) {
        const { callee } = node;
        if (callee.type !== 'MemberExpression' || callee.computed) return;
        if (callee.property.type !== 'Identifier' || !SORTERS.has(callee.property.name)) return;
        if (node.arguments.length === 0) {
          context.report({ node, messageId: 'missing', data: { name: callee.property.name } });
        }
      },
    };
  },
};

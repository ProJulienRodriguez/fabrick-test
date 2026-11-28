/*
 * Fonctions imbriquées sur plus de 4 niveaux — miroir local de Sonar S2004 (High).
 *
 * Pourquoi une règle maison plutôt que `sonarjs/no-nested-functions` : depuis la 3.x, le plugin
 * NE COMPTE PLUS les callbacks de framework de test (`describe`, `it`, `act`…), alors que le
 * serveur SonarQube les compte. Constaté : 1 signalement en local contre 29 sur le serveur, dont
 * 17 dans des specs. Un lint plus indulgent que Sonar ne protège de rien.
 *
 * Comptage : chaque fonction (déclaration, expression, flèche) ouvre un niveau ; la 5e imbriquée
 * est signalée, une seule fois par chaîne (comme le serveur).
 *
 * Pour s'en sortir, remonter le corps profond dans une fonction nommée au niveau du module ou du
 * `describe` : l'imbrication disparaît et le test se lit mieux.
 */
const DEFAULT_MAX = 4;

/** @type {import('eslint').Rule.RuleModule} */
export default {
  meta: {
    type: 'suggestion',
    docs: { description: 'Limite l’imbrication de fonctions (miroir de Sonar S2004, tests compris)' },
    messages: {
      tooDeep: 'Fonctions imbriquées sur plus de {{max}} niveaux (Sonar S2004) : extraire le corps profond dans une fonction nommée.',
    },
    schema: [{ type: 'object', properties: { max: { type: 'integer', minimum: 1 } }, additionalProperties: false }],
  },
  create(context) {
    const max = context.options[0]?.max ?? DEFAULT_MAX;
    let depth = 0;
    const enter = (node) => {
      depth += 1;
      if (depth === max + 1) context.report({ node, messageId: 'tooDeep', data: { max } });
    };
    const exit = () => {
      depth -= 1;
    };
    return {
      FunctionDeclaration: enter,
      'FunctionDeclaration:exit': exit,
      FunctionExpression: enter,
      'FunctionExpression:exit': exit,
      ArrowFunctionExpression: enter,
      'ArrowFunctionExpression:exit': exit,
    };
  },
};

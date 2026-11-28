/*
 * `.reverse()` / `.sort()` qui MUTENT un tableau existant — miroir de Sonar S4043 (Medium).
 *
 *     const recent = page.reverse();   // `page` est inversé AUSSI, à l'insu de l'appelant
 *
 * Exiger une copie explicite (`[...page].reverse()`, `.slice().sort(...)`) rend l'effet de bord
 * visible. Pourquoi une règle maison : `sonarjs/no-misleading-array-reverse` ne déclenche rien
 * sans informations de type, que nos configs n'activent pas — constaté : 0 contre 3 sur le serveur.
 *
 * Heuristique syntaxique, volontairement simple :
 * - `.reverse()` est signalé, sauf sur un tableau manifestement NEUF : littéral, résultat d'un
 *   appel direct (`x.filter(…).reverse()`, `f().sort(…)`) ;
 * - `.sort(…)` n'est signalé que si son RÉSULTAT est utilisé (un `arr.sort(cmp);` isolé assume
 *   la mutation), avec les mêmes exceptions.
 */
function isFreshArray(node) {
  if (node.type === 'ArrayExpression') return true;
  // Un résultat d'appel DIRECT est construit pour l'occasion (`filter()`, `slice()`, `f()`…). Une
  // variable, elle, peut être partagée : pas d'analyse de portée, comme le serveur — copier
  // explicitement (`[...x]`) ou chaîner l'appel rend l'absence d'effet de bord visible.
  return node.type === 'CallExpression';
}

/** @type {import('eslint').Rule.RuleModule} */
export default {
  meta: {
    type: 'problem',
    docs: { description: 'Interdit reverse/sort qui mute un tableau existant (Sonar S4043)' },
    messages: {
      mutates: '`.{{name}}()` MUTE le tableau d’origine (Sonar S4043) : trier/inverser une copie (`[...x].{{name}}(…)`).',
    },
    schema: [],
  },
  create(context) {
    return {
      CallExpression(node) {
        const { callee } = node;
        if (callee.type !== 'MemberExpression' || callee.computed || callee.property.type !== 'Identifier') return;
        const name = callee.property.name;
        if (name !== 'reverse' && name !== 'sort') return;
        if (isFreshArray(callee.object)) return;
        if (name === 'sort' && node.parent.type === 'ExpressionStatement') return;
        context.report({ node, messageId: 'mutates', data: { name } });
      },
    };
  },
};

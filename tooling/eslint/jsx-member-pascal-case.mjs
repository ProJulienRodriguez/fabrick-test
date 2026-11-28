/*
 * Composant JSX en notation pointée hors PascalCase — miroir de Sonar S6770 (Low).
 *
 *     <Ic.check />    // signalé : Sonar exige `<Ic.Check />`
 *
 * Seule la notation pointée est contrôlée : un nom simple en minuscule (`<div>`) est un élément
 * DOM, et React le traite comme tel. Pourquoi une règle maison : l'équivalent
 * (`react/jsx-pascal-case`) vit dans eslint-plugin-react, absent du dépôt — le front utilise
 * @eslint-react, qui ne la fournit pas.
 */

/** @type {import('eslint').Rule.RuleModule} */
export default {
  meta: {
    type: 'suggestion',
    docs: { description: 'Exige le PascalCase pour un composant JSX en notation pointée (Sonar S6770)' },
    messages: {
      pascal: 'Composant JSX `{{name}}` hors PascalCase (Sonar S6770) : renommer en `{{expected}}`.',
    },
    schema: [],
  },
  create(context) {
    return {
      JSXOpeningElement(node) {
        if (node.name.type !== 'JSXMemberExpression') return;
        const last = node.name.property.name;
        if (/^[A-Z]/.test(last)) return;
        const name = context.sourceCode.getText(node.name);
        const expected = name.slice(0, -last.length) + last[0].toUpperCase() + last.slice(1);
        context.report({ node: node.name, messageId: 'pascal', data: { name, expected } });
      },
    };
  },
};

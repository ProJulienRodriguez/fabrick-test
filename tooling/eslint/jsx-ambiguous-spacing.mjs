/*
 * Espacement JSX ambigu — miroir de Sonar S6772 (Medium).
 *
 * En JSX, un retour à la ligne entre du texte et un élément est SUPPRIMÉ au rendu :
 *     Bonjour
 *     <strong>Zoé</strong>      → « Bonjour<strong>Zoé</strong> », sans espace.
 * Le code a l'air d'en mettre un, le rendu n'en a pas : l'intention est illisible. On exige donc
 * de l'écrire : `{' '}` si l'espace est voulu, ou texte et élément sur la même ligne sinon.
 *
 * Pourquoi une règle maison : l'équivalent (`react/jsx-child-element-spacing`) vit dans
 * eslint-plugin-react, absent du dépôt — le front utilise @eslint-react, qui ne la fournit pas.
 */
/* Éléments EN LIGNE seulement, comme `react/jsx-child-element-spacing` dont dérive S6772 : devant
   un bloc (`<ul>`, `<div>`) ou un composant, l'espace supprimé ne change rien au rendu. */
const INLINE_ELEMENTS = new Set([
  'a', 'abbr', 'acronym', 'b', 'bdo', 'big', 'button', 'cite', 'code', 'dfn', 'em', 'i', 'img', 'input',
  'kbd', 'label', 'map', 'object', 'q', 'samp', 'script', 'select', 'small', 'span', 'strong', 'sub',
  'sup', 'textarea', 'tt', 'var',
]);

const isElement = (node) =>
  node?.type === 'JSXElement' &&
  node.openingElement.name.type === 'JSXIdentifier' &&
  INLINE_ELEMENTS.has(node.openingElement.name.name);

/** @type {import('eslint').Rule.RuleModule} */
export default {
  meta: {
    type: 'suggestion',
    docs: { description: 'Interdit un retour à la ligne entre texte et élément JSX (Sonar S6772)' },
    messages: {
      ambiguous:
        "Retour à la ligne entre texte et élément JSX : React supprime l'espace (Sonar S6772). Écrire `{' '}` ou tout mettre sur une ligne.",
    },
    schema: [],
  },
  create(context) {
    return {
      JSXText(node) {
        if (!/\S/.test(node.value)) return;
        const siblings = node.parent.children;
        const index = siblings.indexOf(node);
        const before = siblings[index - 1];
        const after = siblings[index + 1];
        // Texte qui COMMENCE par un saut de ligne juste après un élément.
        if (isElement(before) && /^[ \t]*\n\s*\S/.test(node.value)) {
          context.report({ node, messageId: 'ambiguous' });
          return;
        }
        // Texte qui FINIT par un saut de ligne juste avant un élément.
        if (isElement(after) && /\S[ \t]*\n\s*$/.test(node.value)) {
          context.report({ node, messageId: 'ambiguous' });
        }
      },
    };
  },
};

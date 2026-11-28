/*
 * Alternance de regex mêlée d'ancres — miroir de Sonar S5850 (Medium).
 *
 * `/^-|-$/` se lit « (^-) OU (-$) », mais beaucoup le lisent « ^(-|-)$ ». Sonar exige de grouper
 * pour rendre la précédence explicite : `/(?:^-)|(?:-$)/`.
 *
 * Pourquoi une règle maison : `sonarjs/anchor-precedence` (4.x) ne signale plus le cas où CHAQUE
 * branche porte une ancre (`/^-|-$/`), alors que le serveur SonarQube le signale toujours —
 * constaté : 0 détection locale contre 8 sur le serveur.
 */

/** Branches de premier niveau (hors groupes et classes), échappements respectés. */
function topLevelAlternatives(pattern) {
  const parts = [];
  let depth = 0;
  let inClass = false;
  let current = '';
  let escaped = false;
  for (const c of pattern) {
    // Le caractère qui suit `\` est littéral : ni `|`, ni crochet, ni parenthèse.
    if (escaped) {
      current += c;
      escaped = false;
      continue;
    }
    if (c === '\\') {
      current += c;
      escaped = true;
      continue;
    }
    if (inClass) {
      if (c === ']') inClass = false;
    } else if (c === '[') inClass = true;
    else if (c === '(') depth++;
    else if (c === ')') depth--;
    else if (c === '|' && depth === 0) {
      parts.push(current);
      current = '';
      continue;
    }
    current += c;
  }
  parts.push(current);
  return parts;
}

/** @type {import('eslint').Rule.RuleModule} */
export default {
  meta: {
    type: 'suggestion',
    docs: { description: 'Exige de grouper une alternance de regex qui porte des ancres (Sonar S5850)' },
    messages: {
      group: 'Alternance mêlée d’ancres (Sonar S5850) : grouper les branches, ex. `/(?:^a)|(?:b$)/`.',
    },
    schema: [],
  },
  create(context) {
    const check = (node, pattern) => {
      const parts = topLevelAlternatives(pattern);
      if (parts.length < 2) return;
      if (parts.some((p) => p.startsWith('^') || (p.endsWith('$') && !p.endsWith('\\$')))) {
        context.report({ node, messageId: 'group' });
      }
    };
    return {
      Literal(node) {
        if (node.regex) check(node, node.regex.pattern);
      },
    };
  },
};

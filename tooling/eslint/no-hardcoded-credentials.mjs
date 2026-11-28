/*
 * Mot de passe en dur — miroir local du hotspot Sonar S2068, partagé par `apps/api` et `apps/web`.
 *
 * Pourquoi une règle maison plutôt qu'`eslint-plugin-sonarjs` :
 * - la 4.x filtre par entropie et longueur : elle laisse passer `passwordHash: 'hashed:x'`, que le
 *   serveur SonarQube signale. Un lint plus indulgent que Sonar ne protège de rien ;
 * - la 3.x, qui a la sémantique du serveur, refuse ESLint 10 (celui du front).
 *
 * ⚠ Nommée `no-hardcoded-CREDENTIALS` et non `-passwords` : l'identifiant de règle sert de CLÉ
 * dans les configs (`'acelys/no-hardcoded-passwords': 'error'`), et une clé contenant « password »
 * qui reçoit une chaîne est précisément le motif S2068. Sonar signalait la règle elle-même.
 *
 * Sémantique reproduite : un identifiant (variable, propriété, membre affecté) dont le NOM contient
 * un des mots ci-dessous et qui reçoit un littéral chaîne non vide ; ou une chaîne `password=…`.
 * Une valeur calculée (`fakeHash('x')`, `randomUUID()`, une constante) ne déclenche rien : c'est
 * la voie attendue pour une donnée de test.
 */
const WORDS = ['password', 'pwd', 'passwd', 'passphrase'];
const INLINE = WORDS.map((w) => new RegExp(`${w}=.+`, 'i'));

const nameMatches = (text) => WORDS.some((w) => text.toLowerCase().includes(w));

function literalText(node) {
  if (!node) return null;
  if (node.type === 'Literal' && typeof node.value === 'string') return node.value;
  if (node.type === 'TemplateLiteral' && node.expressions.length === 0) return node.quasis[0].value.cooked;
  return null;
}

/** @type {import('eslint').Rule.RuleModule} */
export default {
  meta: {
    type: 'problem',
    docs: { description: 'Interdit les mots de passe en dur (miroir du hotspot Sonar S2068)' },
    messages: {
      hardcoded:
        'Mot de passe en dur (Sonar S2068). Générer la valeur (randomUUID) ou passer par un helper (fakeHash).',
    },
    schema: [],
  },
  create(context) {
    const src = context.sourceCode;
    const check = (target, value) => {
      const text = literalText(value);
      if (target && text && nameMatches(src.getText(target))) context.report({ node: value, messageId: 'hardcoded' });
    };
    return {
      VariableDeclarator: (n) => check(n.id, n.init),
      AssignmentExpression: (n) => check(n.left, n.right),
      Property: (n) => check(n.key, n.value),
      PropertyDefinition: (n) => check(n.key, n.value),
      Literal: (n) => {
        if (typeof n.value === 'string' && INLINE.some((r) => r.test(n.value))) {
          context.report({ node: n, messageId: 'hardcoded' });
        }
      },
    };
  },
};

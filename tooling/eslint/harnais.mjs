/*
 * Harnais anti-dérive : traduit harnais/regles.json en configuration ESLint (zones, interdits,
 * règles bloquantes). Lu à l'exécution : une règle modifiée depuis Studio s'applique sans
 * régénération. Ne pas modifier (hook « harnais-protege ») : les règles se gèrent depuis Studio.
 */
import { readFileSync } from 'node:fs';
import jsxAmbiguousSpacing from './jsx-ambiguous-spacing.mjs';
import jsxMemberPascalCase from './jsx-member-pascal-case.mjs';
import maxFunctionNesting from './max-function-nesting.mjs';
import noHardcodedCredentials from './no-hardcoded-credentials.mjs';
import noMutatingArrayOrder from './no-mutating-array-order.mjs';
import regexAnchorPrecedence from './regex-anchor-precedence.mjs';
import sortRequiresComparator from './sort-requires-comparator.mjs';
import uploadSizeLimit from './upload-size-limit.mjs';

export const HARNAIS = JSON.parse(readFileSync(new URL('../../harnais/regles.json', import.meta.url), 'utf8'));

/** Règles maison (plugin `acelys`), copiées de l'Academy. */
export const ACELYS = {
  rules: {
    'jsx-ambiguous-spacing': jsxAmbiguousSpacing,
    'jsx-member-pascal-case': jsxMemberPascalCase,
    'max-function-nesting': maxFunctionNesting,
    'no-hardcoded-credentials': noHardcodedCredentials,
    'no-mutating-array-order': noMutatingArrayOrder,
    'regex-anchor-precedence': regexAnchorPrecedence,
    'sort-requires-comparator': sortRequiresComparator,
    'upload-size-limit': uploadSizeLimit,
  },
};

const actives = HARNAIS.regles.filter((regle) => regle.active);
const concerne = (regle, zone) =>
  (regle.zones ?? []).some((z) => z === zone || z === `${zone.split('.')[0]}.tout`);

/** Liste de dette nommée (cliquet : elle ne fait que décroître). */
export function dette(liste) {
  return HARNAIS.dette?.[liste] ?? [];
}

/** Blocs ESLint des zones : syntaxe et imports interdits par les règles actives du harnais. */
export function blocsDesZones(zones, ignores = []) {
  return zones.flatMap(({ zone, files }) => {
    const syntaxe = actives
      .filter((regle) => regle.type === 'syntaxe-interdite' && concerne(regle, zone))
      .map((regle) => ({ selector: regle.motif, message: `${regle.message} [harnais : ${regle.id}]` }));
    const imports = actives
      .filter((regle) => regle.type === 'import-interdit' && concerne(regle, zone))
      .map((regle) => ({ group: [regle.motif].flat(), message: `${regle.message} [harnais : ${regle.id}]` }));
    const rules = {};
    if (syntaxe.length > 0) rules['no-restricted-syntax'] = ['error', ...syntaxe];
    if (imports.length > 0) rules['no-restricted-imports'] = ['error', { patterns: imports }];
    return Object.keys(rules).length > 0 ? [{ files, ignores, rules }] : [];
  });
}

/** Règles de lint du harnais pour un côté (`api`, `web`) : bloquantes, ou éteintes avec raison. */
export function reglesLint(cote) {
  const rules = {};
  for (const regle of HARNAIS.regles) {
    if (regle.type !== 'regle-lint' || !concerne(regle, `${cote}.-`)) continue;
    rules[regle.regle] = regle.active ? ['error', ...(regle.options ?? [])] : 'off';
  }
  return rules;
}

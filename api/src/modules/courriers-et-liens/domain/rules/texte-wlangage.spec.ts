import { sansEspace, supprimeCaractereInterdit } from './texte-wlangage';

describe('Fonctions du langage d’origine', () => {
  it('Supprime_Caractere_Interdit remplace " / \\ * ? < > | : et . par le caractère donné', () => {
    expect(supprimeCaractereInterdit('a"b/c\\d*e?f<g>h|i:j.k', '-')).toBe('a-b-c-d-e-f-g-h-i-j-k');
    expect(supprimeCaractereInterdit('Relevé 2026/11')).toBe('Relevé 202611');
  });

  it('SansEspace retire les espaces au début et à la fin, vide pour une valeur absente', () => {
    expect(sansEspace('  a b  ')).toBe('a b');
    expect(sansEspace(null)).toBe('');
  });
});

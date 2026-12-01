import { definitionConnue, MESSAGE_DEFINITION_INCONNUE, valeurEcrite } from './definition-parametre';

describe('ligne de SYS_PARAMS_VALEURS : définition et valeur écrite', () => {
  it('une définition inconnue est refusée (saisie invalide)', () => {
    expect(() => definitionConnue(undefined)).toThrow(MESSAGE_DEFINITION_INCONNUE);
  });

  it('une définition connue est rendue telle quelle', () => {
    expect(definitionConnue({ famille: 'FAM', clef: 'CLE' })).toEqual({ famille: 'FAM', clef: 'CLE' });
  });

  it('la valeur écrite est le texte de la rubrique, vide si elle est absente', () => {
    expect(valeurEcrite('12')).toBe('12');
    expect(valeurEcrite(12)).toBe('12');
    expect(valeurEcrite(null)).toBe('');
    expect(valeurEcrite(undefined)).toBe('');
  });
});

import { apportReparti, degreAModifier, MESSAGE_AUCUNE_LIGNE, verifierLignesSelectionnees } from './affectation-degre';

describe('Modification des degrés (Affecter_Degre_Selection)', () => {
  it('[APP-R50] aucune ligne sélectionnée : « Aucune ligne sélectionnée »', () => {
    expect(() => verifierLignesSelectionnees([])).toThrow(expect.objectContaining({ category: 'invalid', message: MESSAGE_AUCUNE_LIGNE }));
    expect(() => verifierLignesSelectionnees([100])).not.toThrow();
  });

  it('seul un apport dont le degré diffère du degré saisi est modifié', () => {
    expect(degreAModifier('12.500000', 12.5)).toBe(false);
    expect(degreAModifier(12, 12.5)).toBe(true);
    expect(degreAModifier(undefined, 0)).toBe(false);
  });

  it('apport réparti : ID_REPARTION non nul et apport non fictif', () => {
    expect(apportReparti({ ID_REPARTION: 4, FLAG_FICTIF: false })).toBe(true);
    expect(apportReparti({ ID_REPARTION: 4, FLAG_FICTIF: true })).toBe(false);
    expect(apportReparti({ ID_REPARTION: 0 })).toBe(false);
  });
});

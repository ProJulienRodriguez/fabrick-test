import { avertissementsCreation, dateValide, feuxRougesCreation, MESSAGE_MOIS_DIFFERENT, verifierCreationApport } from './creation-apport';

const SAISIE = { IDSITES_DISTILLERIES: 1, IDAPPORT_TYPE: 1, TypeMLV: 'V', DATE: '2025-05-02' };

describe('Création d’apports (FEN_CreationApports.controles_champs)', () => {
  it('saisie complète : aucun feu rouge', () => {
    expect(feuxRougesCreation(SAISIE)).toEqual([]);
  });

  it('site, type d’apport et date absents : messages d’origine dans l’ordre', () => {
    expect(feuxRougesCreation({})).toEqual(["Site d'apport obligatoire", "Type d'apport obligatoire", "Date d'apport obligatoire"]);
  });

  it('type de produit hors M, L, V, S, F : « Type de produit obligatoire »', () => {
    expect(feuxRougesCreation({ ...SAISIE, TypeMLV: 'X' })).toEqual(['Type de produit obligatoire']);
  });

  it('date inexistante : « Date d’apport obligatoire »', () => {
    expect(dateValide('2025-02-29')).toBe(false);
    expect(dateValide('2024-02-29')).toBe(true);
    expect(() => verifierCreationApport({ ...SAISIE, DATE: '2025-13-01' })).toThrow(expect.objectContaining({ category: 'invalid', message: "Date d'apport obligatoire" }));
  });

  it('mois de l’apport différent du mois en cours : avertissement orange, non bloquant', () => {
    expect(avertissementsCreation(SAISIE, '2025-06-01')).toEqual([MESSAGE_MOIS_DIFFERENT]);
    expect(avertissementsCreation(SAISIE, '2025-05-31')).toEqual([]);
  });
});

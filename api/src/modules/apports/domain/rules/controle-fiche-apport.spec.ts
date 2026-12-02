import { apportSolide, feuxRougesFiche, verifierFicheApport, type FicheApport } from './controle-fiche-apport';

const LIQUIDE: FicheApport = { TypeMLV: 'V', VOLUME: 10, IDAPPORTEURS: 1, IDZONE_VITICOLE: 1, IDTRANSPORTEURS: 1, IDPRODUITS: 1, NUM_DOC_ACCOMPAGNEMENT: 'DAE-1' };
const SOLIDE: FicheApport = { ...LIQUIDE, TypeMLV: 'M', POIDSBRUT: 1200, TARE: 200, POIDSNET: 1000 };

describe('Feux rouges de la fiche apport (Actualiser_Feux)', () => {
  it('marcs et autres solides sont des apports solides', () => {
    expect(apportSolide('M')).toBe(true);
    expect(apportSolide('S')).toBe(true);
    expect(apportSolide('V')).toBe(false);
  });

  it('fiche complète : aucun feu rouge', () => {
    expect(feuxRougesFiche(LIQUIDE)).toEqual([]);
    expect(feuxRougesFiche(SOLIDE)).toEqual([]);
  });

  it('apport solide : brut − tare différent du net → « Incohérence dans les poids saisis »', () => {
    expect(feuxRougesFiche({ ...SOLIDE, TARE: 100 })).toEqual(['Incohérence dans les poids saisis']);
  });

  it('champs obligatoires absents : messages d’origine dans l’ordre', () => {
    expect(feuxRougesFiche({ TypeMLV: 'V', VOLUME: 0 })).toEqual([
      'Apporteur obligatoire',
      'Zone obligatoire',
      'Transporteur obligatoire',
      'Produit obligatoire',
      "N° document d'accompagnement obligatoire",
      'Volume obligatoire',
    ]);
  });

  it('apport solide sans poids net : « Poids net obligatoire »', () => {
    expect(feuxRougesFiche({ ...SOLIDE, POIDSBRUT: 0, TARE: 0, POIDSNET: 0 })).toEqual(['Poids net obligatoire']);
  });

  it('un feu rouge refuse l’enregistrement avec le message d’origine', () => {
    expect(() => verifierFicheApport({ ...LIQUIDE, IDAPPORTEURS: 0 })).toThrow(expect.objectContaining({ category: 'invalid', message: 'Apporteur obligatoire' }));
  });
});

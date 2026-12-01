import { modificationImpacteApurementSv8, QUESTION_LIAISON_SV8 } from './liaison-sv8';

const enregistre = { IDAPPORT_TRANSFERT: 100, IDSITES_DISTILLERIES_ORIGINE: 1, IDPRODUITS: 1, POIDSNET: 12000, VOLUME: 0, LIBELLE: 'Avant' };

describe('Liaison à l’apurement SV8 (Fiche_apport_transfert.Validation_Local l. 23)', () => {
  it('Validation_Local l. 23 : un changement de site d’origine, produit, poids ou volume impacte l’apurement SV8', () => {
    expect(modificationImpacteApurementSv8(enregistre, { IDSITES_DISTILLERIES_ORIGINE: 2 })).toBe(true);
    expect(modificationImpacteApurementSv8(enregistre, { IDPRODUITS: 2 })).toBe(true);
    expect(modificationImpacteApurementSv8(enregistre, { POIDSNET: 11000 })).toBe(true);
    expect(modificationImpacteApurementSv8(enregistre, { VOLUME: '1.5' as unknown as number })).toBe(true);
  });

  it('Validation_Local l. 23 : un autre champ, ou la même valeur sous une autre forme, n’impacte pas l’apurement SV8', () => {
    expect(modificationImpacteApurementSv8(enregistre, { LIBELLE: 'Après', DEGRE: 9 })).toBe(false);
    expect(modificationImpacteApurementSv8(enregistre, { POIDSNET: '12000' as unknown as number, VOLUME: undefined })).toBe(false);
  });

  it('Validation_Local l. 23 : la question reprend les quatre lignes d’origine', () => {
    expect(QUESTION_LIAISON_SV8.split('\n')).toEqual([
      "Des éléments impactant les apports liés aux transferts dans l'apurement SV8 (site, produit, poids, volume) ont été modifiés.",
      'Cette modification entraine la suppression de la liaison entre les transferts et les apports.',
      "Vous devrez retourner dans l'apurement SV8 pour refaire cette liaison.",
      'Confirmez-vous votre choix ?',
    ]);
  });
});

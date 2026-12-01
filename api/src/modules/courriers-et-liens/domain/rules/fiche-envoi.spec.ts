import { BusinessError } from '../../../../core/errors/business-error';
import { MESSAGE_CHAMPS_OBLIGATOIRES, verifierDateRenseignee } from './fiche-envoi';

describe('Fiche envoi de courriel — Controle_Fiche_Local', () => {
  it('une date vide ou faite d’espaces est refusée avec le message d’origine', () => {
    expect(() => verifierDateRenseignee('')).toThrow(new BusinessError('invalid', MESSAGE_CHAMPS_OBLIGATOIRES));
    expect(() => verifierDateRenseignee('  ')).toThrow(MESSAGE_CHAMPS_OBLIGATOIRES);
    expect(() => verifierDateRenseignee(null)).toThrow(MESSAGE_CHAMPS_OBLIGATOIRES);
  });

  it('une date renseignée est acceptée', () => {
    expect(() => verifierDateRenseignee('2026-11-30')).not.toThrow();
  });
});

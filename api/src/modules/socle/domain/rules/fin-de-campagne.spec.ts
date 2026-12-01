import { BusinessError } from '../../../../core/errors/business-error';
import { CODE_CONFIRMATION_REQUISE } from '../../../../core/confirmation';
import {
  MESSAGE_DATE_CLOTURE_PARTS,
  QUESTION_FIN_DE_CAMPAGNE,
  QUESTION_FIN_DE_CAMPAGNE_IRREVERSIBLE,
  dureeEngagement,
  estDateValide,
  exigerConfirmationIrreversible,
  exigerConfirmationRecalculEngagement,
  exigerPremiereConfirmation,
  verifierDateCloturePartsRenseignee,
} from './fin-de-campagne';

function erreurDe(action: () => unknown): BusinessError {
  try {
    action();
  } catch (erreur) {
    return erreur as BusinessError;
  }
  throw new Error('aucune erreur levée');
}

describe('Fin de campagne : date de clôture des parts', () => {
  it('[COM-R183] refuse une date de clôture des parts absente avec le message d’origine', () => {
    expect(() => verifierDateCloturePartsRenseignee(undefined)).toThrow(new BusinessError('invalid', MESSAGE_DATE_CLOTURE_PARTS));
    expect(() => verifierDateCloturePartsRenseignee('')).toThrow(MESSAGE_DATE_CLOTURE_PARTS);
  });

  it('[COM-R183] refuse une date impossible et accepte une date valide', () => {
    expect(() => verifierDateCloturePartsRenseignee('20250230')).toThrow(MESSAGE_DATE_CLOTURE_PARTS);
    expect(() => verifierDateCloturePartsRenseignee('20250831')).not.toThrow();
    expect(estDateValide('20240229')).toBe(true);
    expect(estDateValide('20230229')).toBe(false);
  });
});

describe('Fin de campagne : confirmations', () => {
  it('[COM-R184] exige la première confirmation avec la question d’origine', () => {
    const erreur = erreurDe(() => exigerPremiereConfirmation(false));
    expect(erreur.message).toBe(QUESTION_FIN_DE_CAMPAGNE);
    expect(erreur.code).toBe(CODE_CONFIRMATION_REQUISE);
    expect(() => exigerPremiereConfirmation(true)).not.toThrow();
  });

  it('[COM-R185] exige la deuxième confirmation (irréversible) avec la question d’origine', () => {
    const erreur = erreurDe(() => exigerConfirmationIrreversible(false));
    expect(erreur.message).toBe(QUESTION_FIN_DE_CAMPAGNE_IRREVERSIBLE);
    expect(erreur.category).toBe('conflict');
    expect(() => exigerConfirmationIrreversible(true)).not.toThrow();
  });

  it('[COM-R187] demande la confirmation du recalcul avec la durée et la date du jour', () => {
    const erreur = erreurDe(() => exigerConfirmationRecalculEngagement(5, new Date(2025, 8, 1), false));
    expect(erreur.message).toBe(
      "Confirmez-vous le recalcul de la date de fin d'engagement des apporteurs ?\nDurée d'engagement : 5 an(s)\nEngagement sera validé au 01/09/2025",
    );
    expect(exigerConfirmationRecalculEngagement(5, new Date(2025, 8, 1), true)).toBe(true);
  });

  it('[COM-R187] saute le recalcul sans question si la durée d’engagement est inférieure à 1', () => {
    expect(exigerConfirmationRecalculEngagement(0, new Date(2025, 8, 1), false)).toBe(false);
    expect(dureeEngagement('')).toBe(0);
    expect(dureeEngagement('3')).toBe(3);
  });
});

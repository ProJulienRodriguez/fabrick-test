import { BusinessError } from '../../../../core/errors/business-error';
import { MESSAGE_TABULATIONS, verifierCorpsSansTabulation } from './redaction-email';

describe('Préparation d’un E-Mail — contrôle de la saisie', () => {
  it('[COU-R6] un corps qui contient une tabulation est refusé avec la question d’origine', () => {
    expect(() => verifierCorpsSansTabulation('Bonjour\tà tous')).toThrow(new BusinessError('invalid', MESSAGE_TABULATIONS));
  });

  it('[COU-R6] un corps sans tabulation est accepté, vide compris', () => {
    expect(() => verifierCorpsSansTabulation('Bonjour à tous')).not.toThrow();
    expect(() => verifierCorpsSansTabulation(undefined)).not.toThrow();
  });
});

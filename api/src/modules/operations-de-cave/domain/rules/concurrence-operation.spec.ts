import { BusinessError } from '../../../../core/errors/business-error';
import { CODE_CONFLIT_ECRITURE, erreurDeSuppression, MESSAGE_BLOCAGE, verifierOperationNonModifiee } from './concurrence-operation';

describe('Conflit d’écriture et échec de suppression (règles pures)', () => {
  it('[COM-R9] [COM-R10] opération qui n’est plus enregistrée : 409 avec le message de ZErreurBlocage', () => {
    expect(MESSAGE_BLOCAGE).toBe("L'enregistrement est en cours de modification sur un autre poste.");
    let refus: unknown;
    try {
      verifierOperationNonModifiee(false);
    } catch (erreur) {
      refus = erreur;
    }
    expect(refus).toMatchObject({ category: 'conflict', code: CODE_CONFLIT_ECRITURE, message: MESSAGE_BLOCAGE });
    expect(() => verifierOperationNonModifiee(true)).not.toThrow();
  });

  it('[COM-R107] refus d’écriture pendant la suppression : « Suppression d’opération » suivi du motif', () => {
    expect(erreurDeSuppression(new BusinessError('invalid', 'Valeur refusée.'))).toMatchObject({
      category: 'invalid',
      message: "Suppression d'opération\nValeur refusée.",
    });
  });

  it('[COM-R107] conflit ou erreur imprévue : relayés tels quels', () => {
    const conflit = new BusinessError('conflict', MESSAGE_BLOCAGE);
    const imprevue = new Error('panne');
    expect(erreurDeSuppression(conflit)).toBe(conflit);
    expect(erreurDeSuppression(imprevue)).toBe(imprevue);
  });
});

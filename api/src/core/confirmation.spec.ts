import { CODE_CONFIRMATION_REQUISE, ConfirmationRequise, estConfirme, executerApresConfirmation, exigerConfirmation } from './confirmation';
import { BusinessError } from './errors/business-error';

describe('confirmation d’une action', () => {
  it('refuse en conflit (409) avec la question tant que l’appelant n’a pas confirmé', () => {
    expect(() => exigerConfirmation(false, 'Confirmez-vous ?')).toThrow(ConfirmationRequise);
    try {
      exigerConfirmation(false, 'Confirmez-vous ?');
    } catch (erreur) {
      expect(erreur).toBeInstanceOf(BusinessError);
      expect((erreur as BusinessError).category).toBe('conflict');
      expect((erreur as BusinessError).message).toBe('Confirmez-vous ?');
      expect((erreur as BusinessError).code).toBe(CODE_CONFIRMATION_REQUISE);
    }
  });

  it('n’exécute l’action qu’après confirmation', async () => {
    const action = jest.fn(async () => 'fait');
    await expect(executerApresConfirmation(false, 'Confirmez-vous ?', action)).rejects.toBeInstanceOf(ConfirmationRequise);
    expect(action).not.toHaveBeenCalled();
    await expect(executerApresConfirmation(true, 'Confirmez-vous ?', action)).resolves.toBe('fait');
    expect(action).toHaveBeenCalledTimes(1);
  });

  it.each([
    [{ confirme: true }, true],
    [{ confirme: 1 }, true],
    [{ confirme: '1' }, true],
    [{ confirme: 'true' }, true],
    [{ confirme: false }, false],
    [{ confirme: '0' }, false],
    [{}, false],
    [null, false],
    ['confirme', false],
  ])('lit la confirmation de %p : %p', (source, attendu) => {
    expect(estConfirme(source)).toBe(attendu);
  });
});

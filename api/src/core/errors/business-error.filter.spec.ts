import type { ArgumentsHost } from '@nestjs/common';
import { BusinessError, type ErrorCategory } from './business-error';
import { BusinessErrorFilter, corpsDeReponse } from './business-error.filter';

function hote(): { host: ArgumentsHost; envoye: { statut?: number; corps?: unknown } } {
  const envoye: { statut?: number; corps?: unknown } = {};
  const reponse = {
    status(code: number) {
      envoye.statut = code;
      return { json: (corps: unknown) => (envoye.corps = corps) };
    },
  };
  const host = { switchToHttp: () => ({ getResponse: () => reponse }) } as unknown as ArgumentsHost;
  return { host, envoye };
}

describe('BusinessErrorFilter', () => {
  it.each<[ErrorCategory, number]>([
    ['invalid', 400],
    ['not_found', 404],
    ['conflict', 409],
    ['forbidden', 403],
    ['not_implemented', 501],
  ])('traduit la catégorie %s en statut %i, message inchangé', (categorie, statut) => {
    const { host, envoye } = hote();
    new BusinessErrorFilter().catch(new BusinessError(categorie, 'Message d’origine'), host);
    expect(envoye.statut).toBe(statut);
    expect(envoye.corps).toEqual({ statusCode: statut, message: 'Message d’origine', error: expect.any(String) });
  });

  it('ajoute le code seulement quand il existe', () => {
    expect(corpsDeReponse(new BusinessError('conflict', 'Question ?', 'confirmation_requise'))).toEqual({
      statusCode: 409,
      message: 'Question ?',
      error: 'Conflict',
      code: 'confirmation_requise',
    });
    expect(corpsDeReponse(new BusinessError('conflict', 'Doublon'))).not.toHaveProperty('code');
  });
});

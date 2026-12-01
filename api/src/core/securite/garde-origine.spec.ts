import type { ExecutionContext } from '@nestjs/common';
import { BusinessError } from '../errors/business-error';
import { GardeOrigine, MESSAGE_ORIGINE_REFUSEE, origineAdmise } from './garde-origine';

describe('origineAdmise', () => {
  it('laisse passer les lectures et les appels sans Origin', () => {
    expect(origineAdmise('GET', 'http://ailleurs.test', '127.0.0.1:3000', [])).toBe(true);
    expect(origineAdmise('POST', undefined, '127.0.0.1:3000', [])).toBe(true);
  });

  it('admet une écriture de même hôte ou d’une origine de la liste', () => {
    expect(origineAdmise('POST', 'http://127.0.0.1:3000', '127.0.0.1:3000', [])).toBe(true);
    expect(origineAdmise('PUT', 'http://127.0.0.1:5173', '127.0.0.1:3000', ['http://127.0.0.1:5173'])).toBe(true);
  });

  it('refuse une écriture d’une autre origine (mandataire qui réécrit Host, sans réglage)', () => {
    expect(origineAdmise('POST', 'http://127.0.0.1:5173', '127.0.0.1:3000', [])).toBe(false);
    expect(origineAdmise('DELETE', 'null', '127.0.0.1:3000', [])).toBe(false);
  });
});

describe('GardeOrigine', () => {
  function contexte(method: string, headers: Record<string, string>): ExecutionContext {
    return { switchToHttp: () => ({ getRequest: () => ({ method, headers }) }) } as unknown as ExecutionContext;
  }

  it('refuse en 403 (forbidden) avec son message', () => {
    const garde = new GardeOrigine();
    expect(garde.canActivate(contexte('GET', {}))).toBe(true);
    try {
      garde.canActivate(contexte('POST', { origin: 'http://ailleurs.test', host: '127.0.0.1:3000' }));
      throw new Error('aurait dû refuser');
    } catch (erreur) {
      expect(erreur).toBeInstanceOf(BusinessError);
      expect((erreur as BusinessError).category).toBe('forbidden');
      expect((erreur as BusinessError).message).toBe(MESSAGE_ORIGINE_REFUSEE);
    }
  });
});

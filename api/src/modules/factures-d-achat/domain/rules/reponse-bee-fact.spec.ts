import { BusinessError } from '../../../../core/errors/business-error';
import {
  controlerReponseBeeFact,
  MESSAGE_BEE_FACT_401,
  MESSAGE_BEE_FACT_405,
  MESSAGE_BEE_FACT_429,
  MESSAGE_BEE_FACT_INJOIGNABLE,
} from './reponse-bee-fact';

describe('Réponse de Bee-Fact (GBEEFACT_IN_Envoie_RequetteHTTP_Avec_Token, GBEEFACT_IN_Genere_Token)', () => {
  it('une réponse 200 est acceptée', () => {
    expect(() => controlerReponseBeeFact({ codeEtat: 200, contenu: [] })).not.toThrow();
  });

  it('[GBEEFACT_IN_Envoie_RequetteHTTP_Avec_Token l. 44] un 405 est refusé : « 405 / Requête refusée par Bee-Fact »', () => {
    expect(() => controlerReponseBeeFact({ codeEtat: 405 })).toThrow(new BusinessError('invalid', MESSAGE_BEE_FACT_405));
    expect(MESSAGE_BEE_FACT_405).toBe('405\nRequête refusée par Bee-Fact');
  });

  it('[GBEEFACT_IN_Envoie_RequetteHTTP_Avec_Token l. 46] un 429 est refusé : « 429 / Dépassement du nombre de requêtes envoyées par minute »', () => {
    expect(() => controlerReponseBeeFact({ codeEtat: 429 })).toThrow(new BusinessError('invalid', MESSAGE_BEE_FACT_429));
    expect(MESSAGE_BEE_FACT_429).toBe('429\nDépassement du nombre de requêtes envoyées par minute');
  });

  it('[GBEEFACT_IN_Genere_Token l. 38] un 401 est refusé : « 401 / Connexion à Bee-Fact refusée »', () => {
    expect(() => controlerReponseBeeFact({ codeEtat: 401 })).toThrow(new BusinessError('invalid', MESSAGE_BEE_FACT_401));
    expect(MESSAGE_BEE_FACT_401).toBe('401\nConnexion à Bee-Fact refusée');
  });

  it('un autre code affiche le titre, le statut et le détail renvoyés par Bee-Fact', () => {
    expect(() => controlerReponseBeeFact({ codeEtat: 404, contenu: { title: 'Not Found', status: 404, detail: 'Inconnue' } })).toThrow(
      new BusinessError('invalid', 'Not Found\n404\nInconnue'),
    );
    expect(() => controlerReponseBeeFact({ codeEtat: 500 })).toThrow(new BusinessError('invalid', '500'));
  });

  it('un échec de l’appel est refusé sans détail technique', () => {
    expect(() => controlerReponseBeeFact({ erreurDetectee: true, codeEtat: 0 })).toThrow(new BusinessError('invalid', MESSAGE_BEE_FACT_INJOIGNABLE));
  });
});

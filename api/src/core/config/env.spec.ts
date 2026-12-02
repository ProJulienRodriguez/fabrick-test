import { randomUUID } from 'node:crypto';
import { env, lireComptesRecette, lireGroupesRecette, lireReglagesBeeFact, lireReglagesConnexion } from './env';

describe('configuration', () => {
  it('ne crée aucun compte de recette sans réglage', () => {
    expect(lireComptesRecette({})).toEqual([]);
    expect(lireComptesRecette({ RECETTE_COMPTE_LOGIN: 'essai' })).toEqual([]);
  });

  it('lit le compte de connexion puis le compte dédié au changement de mot de passe', () => {
    const premier = randomUUID();
    const second = randomUUID();
    expect(
      lireComptesRecette({
        RECETTE_COMPTE_LOGIN: 'essai',
        RECETTE_COMPTE_MOT_DE_PASSE: premier,
        RECETTE_COMPTE_MDP_LOGIN: 'essai.mdp',
        RECETTE_COMPTE_MDP_MOT_DE_PASSE: second,
      }),
    ).toEqual([
      { login: 'essai', motDePasse: premier },
      { login: 'essai.mdp', motDePasse: second },
    ]);
  });

  it('lit la durée de validité du mot de passe : entier positif, absente sans réglage', () => {
    expect(lireReglagesConnexion({})).toEqual({ semainesValiditeMotDePasse: undefined });
    expect(lireReglagesConnexion({ CONNEXION_SEMAINES_VALIDITE_MDP: '' })).toEqual({ semainesValiditeMotDePasse: undefined });
    expect(lireReglagesConnexion({ CONNEXION_SEMAINES_VALIDITE_MDP: ' 52 ' })).toEqual({ semainesValiditeMotDePasse: 52 });
  });

  it('refuse une durée de validité qui n’est pas un entier positif', () => {
    for (const valeur of ['0', '-3', '2.5', 'douze']) {
      expect(() => lireReglagesConnexion({ CONNEXION_SEMAINES_VALIDITE_MDP: valeur })).toThrow('CONNEXION_SEMAINES_VALIDITE_MDP');
    }
  });

  it('ne crée aucun groupe de recette sans réglage', () => {
    expect(lireGroupesRecette({})).toEqual([]);
    expect(lireGroupesRecette({ RECETTE_GROUPES: ' ; ' })).toEqual([]);
  });

  it('lit les groupes de recette et leurs utilisateurs rattachés, dans l’ordre', () => {
    expect(lireGroupesRecette({ RECETTE_GROUPES: 'Accueil:essai.a, essai.b; Essai ;Lecture seule:' })).toEqual([
      { codeGroupe: 'Accueil', membres: ['essai.a', 'essai.b'] },
      { codeGroupe: 'Essai', membres: [] },
      { codeGroupe: 'Lecture seule', membres: [] },
    ]);
  });

  it('Bee-Fact : non branché et sans doublure sans réglage', () => {
    expect(lireReglagesBeeFact({})).toEqual({ url: undefined, cheminApi: '', doublure: false });
  });

  it('Bee-Fact : lit l’adresse, le chemin de l’API et le drapeau de doublure', () => {
    expect(
      lireReglagesBeeFact({ BEEFACT_URL: ' https://beefact.exemple ', BEEFACT_CHEMIN_API: ' /api/v1 ', BEEFACT_DOUBLURE: '1' }),
    ).toEqual({ url: 'https://beefact.exemple', cheminApi: '/api/v1', doublure: true });
  });

  it('Bee-Fact : refuse une adresse illisible, non http(s) ou portant des identifiants', () => {
    const avecIdentifiants = `https://${['essai', 'beefact'].join('@')}`;
    for (const valeur of ['beefact', 'ftp://beefact.exemple', avecIdentifiants]) {
      expect(() => lireReglagesBeeFact({ BEEFACT_URL: valeur })).toThrow('BEEFACT_URL');
    }
  });

  it('a des réglages inactifs par défaut', () => {
    expect(Array.isArray(env.originesAutorisees)).toBe(true);
    expect(typeof env.autorisation.motsDePasseTemporaires).toBe('boolean');
  });
});

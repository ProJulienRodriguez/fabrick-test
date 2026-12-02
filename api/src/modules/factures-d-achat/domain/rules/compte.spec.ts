import { BusinessError } from '../../../../core/errors/business-error';
import {
  controlerCompte,
  MESSAGE_COMPTE_ACTIF,
  MESSAGE_COMPTE_NON_VALIDE,
  MESSAGE_IDENTIFIANT_OBLIGATOIRE,
  MESSAGE_IP_PUBLIQUE_OBLIGATOIRE,
  MESSAGE_NOM_OBLIGATOIRE,
  MESSAGE_SECRET_OBLIGATOIRE,
  MESSAGE_SUPPRIME_PAR_AUTRE_POSTE,
  messageCompteIndisponible,
  resultatValiditeCompte,
  secretPourBeeFact,
  verifierCompteExistant,
} from './compte';

const complet = { Nom: 'Compte fictif', Identifiant: 'identifiant-fictif', Secret: 'valeur-fictive', IP_publique: '192.0.2.10' };

describe('Compte de facturation électronique (FENBEEFACT_Compte_fic, FENBEEFACT_Compte_Tab)', () => {
  it('[RAD_CONTROLE l. 8] une IP publique vide est refusée en premier', () => {
    expect(() => controlerCompte({ ...complet, IP_publique: '  ', Nom: '' })).toThrow(new BusinessError('invalid', MESSAGE_IP_PUBLIQUE_OBLIGATOIRE));
  });

  it('[RAD_CONTROLE l. 11] un secret vide est refusé', () => {
    expect(() => controlerCompte({ ...complet, Secret: ' ' })).toThrow(new BusinessError('invalid', MESSAGE_SECRET_OBLIGATOIRE));
  });

  it('[RAD_CONTROLE l. 14] un nom vide est refusé', () => {
    expect(() => controlerCompte({ ...complet, Nom: '' })).toThrow(new BusinessError('invalid', MESSAGE_NOM_OBLIGATOIRE));
  });

  it('[RAD_CONTROLE l. 17] un identifiant vide est refusé', () => {
    expect(() => controlerCompte({ ...complet, Identifiant: undefined })).toThrow(new BusinessError('invalid', MESSAGE_IDENTIFIANT_OBLIGATOIRE));
  });

  it('[RAD_CONTROLE] une fiche complète est acceptée', () => {
    expect(() => controlerCompte(complet)).not.toThrow();
  });

  it('[RAD_AFFICHE] le message d’un compte introuvable est celui d’origine', () => {
    expect(messageCompteIndisponible()).toBe("Le compte du   n'est pas disponible.\nNon enregistré.");
  });

  it('[RADBLOQUE l. 19] un compte disparu est refusé : « L’enregistrement vient d’être supprimé par un autre poste. »', () => {
    expect(() => verifierCompteExistant(undefined)).toThrow(new BusinessError('not_found', MESSAGE_SUPPRIME_PAR_AUTRE_POSTE));
    expect(verifierCompteExistant({ IDDF_COMPTE: 1 })).toEqual({ IDDF_COMPTE: 1 });
  });

  it('[GBEEFACT_IN_Validite_Compte] le secret envoyé est sans espace en tête ni en fin et sans tabulation', () => {
    expect(secretPourBeeFact(' ab\tcd\t ')).toBe('abcd');
  });

  it('[BTN_Controle_de_validité_de_compte] un jeton renvoyé : « Compte bien actif ! »', () => {
    expect(resultatValiditeCompte({ codeEtat: 200, contenu: { token: 'jeton-fictif' } })).toEqual({ valide: true, message: MESSAGE_COMPTE_ACTIF });
    expect(resultatValiditeCompte({ codeEtat: 200, contenu: { token: '' } })).toEqual({ valide: false, message: MESSAGE_COMPTE_NON_VALIDE });
  });

  it('[GBEEFACT_IN_Validite_Compte l. 41] un 401 alerte « 401 / Connexion à Bee-Fact refusée » puis « Compte non valide. »', () => {
    expect(resultatValiditeCompte({ codeEtat: 401 })).toEqual({
      valide: false,
      message: MESSAGE_COMPTE_NON_VALIDE,
      alerte: '401\nConnexion à Bee-Fact refusée',
    });
  });

  it('[GBEEFACT_IN_Validite_Compte] un autre code alerte avec le code et le contenu renvoyés', () => {
    expect(resultatValiditeCompte({ codeEtat: 500, contenu: 'Indisponible' }).alerte).toBe('500\nIndisponible');
  });
});

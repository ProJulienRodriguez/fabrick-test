import { BusinessError } from '../../../../core/errors/business-error';
import {
  MESSAGE_ECHEC_MISE_A_JOUR_GROUPE,
  MESSAGE_GROUPE_UTILISE,
  MESSAGE_NOM_GROUPE_DEJA_UTILISE,
  MESSAGE_NOM_GROUPE_VIDE,
  normaliserDroits,
  verifierGroupeSansUtilisateur,
  verifierMiseAJourGroupe,
  verifierNomGroupeLibre,
  verifierNomGroupeSaisi,
} from './groupes';

describe('Règles des groupes d’utilisateurs', () => {
  it('[COM-R312] refuse un nom de groupe déjà utilisé avec le message d’origine', () => {
    expect(() => verifierNomGroupeLibre('Comptables', true)).toThrow(new BusinessError('invalid', MESSAGE_NOM_GROUPE_DEJA_UTILISE));
  });

  it('[COM-R312] accepte un nom libre, et ne contrôle pas un nom vide', () => {
    expect(() => verifierNomGroupeLibre('Comptables', false)).not.toThrow();
    expect(() => verifierNomGroupeLibre('', true)).not.toThrow();
  });

  it('Créer — nom vide : aucun enregistrement (hypothèse, DEC-11)', () => {
    expect(() => verifierNomGroupeSaisi('')).toThrow(new BusinessError('invalid', MESSAGE_NOM_GROUPE_VIDE));
    expect(() => verifierNomGroupeSaisi(' ')).not.toThrow();
  });

  it('[COM-R309] refuse la suppression d’un groupe auquel des utilisateurs sont associés', () => {
    expect(() => verifierGroupeSansUtilisateur(true)).toThrow(new BusinessError('invalid', MESSAGE_GROUPE_UTILISE));
    expect(() => verifierGroupeSansUtilisateur(false)).not.toThrow();
  });

  it('[COM-R311] signale l’échec de la mise à jour d’un groupe trouvé', () => {
    expect(() => verifierMiseAJourGroupe('Comptables', true, false)).toThrow(new BusinessError('invalid', MESSAGE_ECHEC_MISE_A_JOUR_GROUPE));
    expect(() => verifierMiseAJourGroupe('Comptables', true, true)).not.toThrow();
    expect(() => verifierMiseAJourGroupe('', true, false)).not.toThrow();
    expect(() => verifierMiseAJourGroupe('Comptables', false, false)).not.toThrow();
  });

  it('VerifierEtatInterrupteurs : sans lecture, écriture et suppression sont remises à 0', () => {
    expect(normaliserDroits({ DroitLecture: false, DroitEcriture: true, DroitSuppression: true })).toEqual({
      DroitLecture: false,
      DroitEcriture: false,
      DroitSuppression: false,
    });
    expect(normaliserDroits({ DroitLecture: true, DroitEcriture: true, DroitSuppression: false })).toEqual({
      DroitLecture: true,
      DroitEcriture: true,
      DroitSuppression: false,
    });
  });
});

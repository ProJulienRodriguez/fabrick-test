import { BusinessError } from '../../../core/errors/business-error';
import { AutorisationEnMemoire } from '../../../core/securite/autorisation';
import { CODE_AUTORISATION_REQUISE } from '../domain/rules/verrouillage';
import { VerrouillageService } from './verrouillage.service';

/** Mots de passe fictifs de la doublure : niveau accordé fixé par mot de passe. */
const service = new VerrouillageService(
  new AutorisationEnMemoire([
    ['essai-niveau-1', 1],
    ['essai-niveau-3', 3],
  ]),
);

describe('VerrouillageService (FEN_Verrouiller_MDP › Verrouiller, Renouveler le verrouillage)', () => {
  it('[COM-R6] verrouille au niveau 3 pendant 30 minutes avec un mot de passe de niveau 3', async () => {
    await expect(service.verrouiller({ niveau: 3, motDePasse: 'essai-niveau-3' })).resolves.toEqual({ niveau: 3, dureeMs: 1800000 });
  });

  it('[COM-R6] accepte un niveau accordé plus fort (1) pour un verrouillage de niveau 2, pendant 5 minutes', async () => {
    await expect(service.verrouiller({ niveau: 2, motDePasse: 'essai-niveau-1' })).resolves.toEqual({ niveau: 2, dureeMs: 300000 });
  });

  it('[COM-R6] refuse un mot de passe de niveau insuffisant ou inconnu avec le message d’origine', async () => {
    await expect(service.verrouiller({ niveau: 2, motDePasse: 'essai-niveau-3' })).rejects.toThrow(
      new BusinessError('invalid', 'Accès protégé niveau 2 refusé.'),
    );
    await expect(service.verrouiller({ niveau: 3, motDePasse: 'inconnu' })).rejects.toThrow('Accès protégé niveau 3 refusé.');
  });

  it('[COM-R6] sans mot de passe, demande la saisie avec la question d’origine', async () => {
    await expect(service.verrouiller({ niveau: 3 })).rejects.toMatchObject({ code: CODE_AUTORISATION_REQUISE, message: 'Mot de passe :' });
  });
});

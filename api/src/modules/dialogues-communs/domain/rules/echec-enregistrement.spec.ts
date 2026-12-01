import { BusinessError } from '../../../../core/errors/business-error';
import { MESSAGES_REFUS_BASE } from '../../../../core/persistence/refus-base';
import { echecEnregistrement, MESSAGE_ECHEC_ENREGISTREMENT } from './echec-enregistrement';

describe('ZI_DR_SV8 › Voir : échec de HEnregistre', () => {
  it('[COM-R11] un refus de la base devient le message d’origine « [22] » (erreur de saisie)', () => {
    const erreur = echecEnregistrement(new BusinessError('invalid', MESSAGES_REFUS_BASE.invalide));
    expect(erreur).toBeInstanceOf(BusinessError);
    expect([(erreur as BusinessError).category, (erreur as BusinessError).message]).toEqual(['invalid', '[22]']);
    expect(MESSAGE_ECHEC_ENREGISTREMENT).toBe('[22]');
  });

  it('[COM-R11] les autres erreurs restent inchangées (introuvable, structure absente, panne)', () => {
    const introuvable = new BusinessError('not_found', 'SV8_VOLUME 9 introuvable');
    const absente = new BusinessError('not_implemented', 'Données indisponibles');
    const panne = new Error('panne');
    expect(echecEnregistrement(introuvable)).toBe(introuvable);
    expect(echecEnregistrement(absente)).toBe(absente);
    expect(echecEnregistrement(panne)).toBe(panne);
  });
});

import { BusinessError } from '../../../../core/errors/business-error';
import { MESSAGE_ACTION_OBLIGATOIRE, verifierActionObligatoire } from './journal-de-bord';

describe('Règle de la ligne de journal de bord', () => {
  it('[PAR-R7] refuse la création sans action avec le message d’origine', () => {
    expect(() => verifierActionObligatoire(true, '')).toThrow(new BusinessError('invalid', MESSAGE_ACTION_OBLIGATOIRE));
    expect(() => verifierActionObligatoire(true, undefined)).toThrow(MESSAGE_ACTION_OBLIGATOIRE);
  });

  it('[PAR-R7] accepte une création avec une action, et ne contrôle pas une modification', () => {
    expect(() => verifierActionObligatoire(true, 'Connexion')).not.toThrow();
    expect(() => verifierActionObligatoire(false, '')).not.toThrow();
  });
});

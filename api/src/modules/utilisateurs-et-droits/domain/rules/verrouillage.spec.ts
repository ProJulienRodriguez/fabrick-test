import { BusinessError } from '../../../../core/errors/business-error';
import { CODE_AUTORISATION_REQUISE, dureeVerrouillageMs, exigerMotDePasse, verifierNiveauAccorde } from './verrouillage';

describe('Règles du verrouillage du mot de passe', () => {
  it('[COM-R6] refuse un niveau accordé nul ou supérieur au niveau demandé avec le message d’origine', () => {
    expect(() => verifierNiveauAccorde(0, 3)).toThrow(new BusinessError('invalid', 'Accès protégé niveau 3 refusé.'));
    expect(() => verifierNiveauAccorde(3, 2)).toThrow('Accès protégé niveau 2 refusé.');
  });

  it('[COM-R6] accepte un niveau accordé entre 1 et le niveau demandé (bornes incluses)', () => {
    expect(() => verifierNiveauAccorde(1, 3)).not.toThrow();
    expect(() => verifierNiveauAccorde(3, 3)).not.toThrow();
  });

  it('[COM-R6] un mot de passe vide ou fait d’espaces repose la question « Mot de passe : » sans refus', () => {
    expect(() => exigerMotDePasse('   ')).toThrow(expect.objectContaining({ code: CODE_AUTORISATION_REQUISE, message: 'Mot de passe :' }));
    expect(() => exigerMotDePasse(undefined)).toThrow(expect.objectContaining({ category: 'conflict' }));
  });

  it('renouveller_verrou : 5 minutes aux niveaux 1 et 2, 30 minutes au niveau 3, durée inchangée sinon', () => {
    expect(dureeVerrouillageMs(1)).toBe(300000);
    expect(dureeVerrouillageMs(2)).toBe(300000);
    expect(dureeVerrouillageMs(3)).toBe(1800000);
    expect(dureeVerrouillageMs(4)).toBeNull();
  });
});

import { BusinessError } from '../../../../core/errors/business-error';
import type { Feu } from './controle-prefacture';
import { CODE_AVERTISSEMENTS, exigerFeuxPourFacturation, feuxSansRouge, MESSAGE_ERREURS_BLOQUANTES, QUESTION_AVERTISSEMENTS } from './feux-facturation';

const rouge: Feu = { cle: 'Pas_De_CAMPAGNE', niveau: 2, message: 'Campagne non renseignée' };
const orange: Feu = { cle: 'Prefacture_Montant_TTC_0', niveau: 1, message: 'Montant TTC à 0' };

function erreur(action: () => void): BusinessError {
  try {
    action();
  } catch (e) {
    if (e instanceof BusinessError) return e;
    throw e;
  }
  throw new Error('refus attendu');
}

describe('Controle_Feux(Faux, Faux) de « Edition facture »', () => {
  it('[FR-R6] un feu rouge arrête la facturation : « Il y a des erreurs bloquantes. » suivi du message du feu', () => {
    const refus = erreur(() => exigerFeuxPourFacturation([orange, rouge], true));
    expect(refus.category).toBe('invalid');
    expect(refus.message).toBe(`${MESSAGE_ERREURS_BLOQUANTES}\nCampagne non renseignée`);
  });

  it('[FR-R6] un feu orange demande « Il y a des avertissements. Valider ? » tant que l’utilisateur n’a pas répondu Oui', () => {
    const refus = erreur(() => exigerFeuxPourFacturation([orange], false));
    expect(refus).toMatchObject({ category: 'conflict', message: QUESTION_AVERTISSEMENTS, code: CODE_AVERTISSEMENTS });
    expect(() => exigerFeuxPourFacturation([orange], true)).not.toThrow();
    expect(() => exigerFeuxPourFacturation([], false)).not.toThrow();
  });

  it('Controle_Feux(Vrai) admet les avertissements et refuse le rouge', () => {
    expect(feuxSansRouge([orange])).toBe(true);
    expect(feuxSansRouge([rouge])).toBe(false);
  });
});

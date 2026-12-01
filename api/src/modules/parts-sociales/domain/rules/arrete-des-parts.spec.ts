import { BusinessError } from '../../../../core/errors/business-error';
import {
  dateArrete,
  MESSAGE_DATE_ARRETE_INVALIDE,
  mouvementsAValider,
  questionArrete,
  questionArreteAnterieur,
  valeurDateDernierArrete,
} from './arrete-des-parts';

describe('Arrêté des parts sociales', () => {
  it('[COM-R237] la question de confirmation reprend la date en chiffres et en lettres', () => {
    expect(questionArrete('2025-09-30')).toBe(
      "Confirmez-vous l'arrêté des mouvements de parts sociales en date du : 30/09/2025 (Mardi 30 Septembre 2025) ?",
    );
  });

  it('[COM-R238] un dernier arrêté postérieur à la date choisie demande confirmation avec le message d’origine', () => {
    expect(questionArreteAnterieur('20251231', '2025-09-30')).toBe(
      'Le dernier arrété des parts en date du : 31/12/2025 est postérieur à la date selectionnée.\n' +
        "Confirmez-vous l'arrété des parts au 30/09/2025",
    );
  });

  it('[COM-R238] un dernier arrêté à la même date demande aussi confirmation (borne incluse)', () => {
    expect(questionArreteAnterieur('20250930', '2025-09-30')).toBeDefined();
  });

  it('[COM-R238] un dernier arrêté antérieur, ou absent, ne demande rien', () => {
    expect(questionArreteAnterieur('20250630', '2025-09-30')).toBeUndefined();
    expect(questionArreteAnterieur('', '2025-09-30')).toBeUndefined();
  });

  it('l’arrêté valide les mouvements non validés datés au plus tard du jour choisi (borne incluse), de tous les apporteurs', () => {
    const mouvements = [
      { IDPARTS_HISTORIQUE: 1, DATE_MVT: '2025-09-30', MOUVEMENT_VALIDE: false, IDAPPORTEURS: 100 },
      { IDPARTS_HISTORIQUE: 2, DATE_MVT: '2025-06-30', MOUVEMENT_VALIDE: false, IDAPPORTEURS: 101 },
      { IDPARTS_HISTORIQUE: 3, DATE_MVT: '2025-10-01', MOUVEMENT_VALIDE: false, IDAPPORTEURS: 100 },
      { IDPARTS_HISTORIQUE: 4, DATE_MVT: '2025-03-31', MOUVEMENT_VALIDE: true, IDAPPORTEURS: 100 },
    ];
    expect(mouvementsAValider(mouvements, '2025-09-30')).toEqual(['1', '2']);
  });

  it('la date du dernier arrêté est écrite au format WinDev AAAAMMJJ', () => {
    expect(valeurDateDernierArrete('2025-09-30')).toBe('20250930');
  });

  it('une date d’arrêté illisible est refusée', () => {
    expect(() => dateArrete('')).toThrow(new BusinessError('invalid', MESSAGE_DATE_ARRETE_INVALIDE));
    expect(dateArrete('20250930')).toBe('2025-09-30');
  });
});

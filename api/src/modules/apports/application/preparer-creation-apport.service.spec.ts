import { FixedClock } from '../../../core/time/clock';
import { MESSAGE_MOIS_DIFFERENT } from '../domain/rules/creation-apport';
import { PreparerCreationApportService } from './preparer-creation-apport.service';

const service = new PreparerCreationApportService(new FixedClock(new Date(2025, 4, 2, 10, 0, 0)));
const SAISIE = { IDSITES_DISTILLERIES: 1, IDAPPORT_TYPE: 1, TypeMLV: 'L', DATE: '2025-05-02' };

describe('PreparerCreationApportService (Création d’apports › Valider)', () => {
  it('saisie valide : acceptée sans avertissement', () => {
    expect(service.preparer(SAISIE)).toEqual({ saisie: SAISIE, avertissements: [] });
  });

  it('saisie sans site : refusée avec le message d’origine', () => {
    expect(() => service.preparer({ ...SAISIE, IDSITES_DISTILLERIES: 0 })).toThrow(expect.objectContaining({ category: 'invalid', message: "Site d'apport obligatoire" }));
  });

  it('apport d’un autre mois que le mois en cours : accepté avec l’avertissement d’origine', () => {
    expect(service.preparer({ ...SAISIE, DATE: '2025-04-30' }).avertissements).toEqual([MESSAGE_MOIS_DIFFERENT]);
  });
});

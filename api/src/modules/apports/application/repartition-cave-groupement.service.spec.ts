import { VerrouEnMemoire } from '../../../core/persistence/verrou';
import { MESSAGE_VERROUILLAGE_APPORTS } from '../domain/rules/blocage-apport';
import { QUESTION_REPARTITION } from '../domain/rules/repartition-cave-groupement';
import { RepartitionCaveGroupementService, type DemandeRepartition } from './repartition-cave-groupement.service';

const demande = (d: Partial<DemandeRepartition> = {}): DemandeRepartition => ({
  IDAPPORT_TYPE: 1,
  typeRepartition: 0,
  groupements: [{ sel: true, libelleSite: 'Site essai', raisonSociale: 'Cave essai', idTransporteurs: 1 }],
  confirme: true,
  ...d,
});

describe('RepartitionCaveGroupementService (Répartition Cave-groupement › Valider)', () => {
  it('[APP-R46] feu rouge allumé : validation refusée avec le message du feu', async () => {
    const service = new RepartitionCaveGroupementService(new VerrouEnMemoire());
    await expect(service.generer(demande({ IDAPPORT_TYPE: 0 }))).rejects.toMatchObject({ category: 'invalid', message: "Type d'apport non sélectionné" });
  });

  it('[APP-R47] sans confirmation : question d’origine', async () => {
    const service = new RepartitionCaveGroupementService(new VerrouEnMemoire());
    await expect(service.generer(demande({ confirme: false }))).rejects.toMatchObject({ code: 'confirmation_requise', message: QUESTION_REPARTITION });
  });

  it('[APP-R48] apports verrouillés par un autre traitement : OuiNon d’origine', async () => {
    const verrou = new VerrouEnMemoire();
    await verrou.prendre('APPORTS');
    await expect(new RepartitionCaveGroupementService(verrou).generer(demande())).rejects.toMatchObject({ category: 'conflict', message: MESSAGE_VERROUILLAGE_APPORTS });
  });

  it('[APP-R48] verrou obtenu : génération pas encore traduite (501), verrou rendu', async () => {
    const verrou = new VerrouEnMemoire();
    await expect(new RepartitionCaveGroupementService(verrou).generer(demande())).rejects.toMatchObject({ category: 'not_implemented' });
    expect(verrou.estTenu('APPORTS')).toBe(false);
  });
});

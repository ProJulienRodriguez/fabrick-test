import { TransactionEnMemoire } from '../../../core/persistence/unite-de-travail';
import { VerrouEnMemoire } from '../../../core/persistence/verrou';
import { FixedClock } from '../../../core/time/clock';
import { MESSAGE_VERROUILLAGE_APPORTS } from '../domain/rules/blocage-apport';
import { InMemoryApportsRepository } from '../infrastructure/persistence/apports.repository';
import { InMemoryHistoBonificationRepository } from '../infrastructure/persistence/histo-bonification.repository';
import { VerrouEnregistrementEnMemoire } from '../infrastructure/verrou-enregistrement';
import { BonificationDegreService, type ApporteurABonifier } from './bonification-degre.service';

async function monter() {
  const apports = new InMemoryApportsRepository();
  const historiques = new InMemoryHistoBonificationRepository();
  const verrou = new VerrouEnMemoire();
  const service = new BonificationDegreService(
    apports,
    historiques,
    verrou,
    new VerrouEnregistrementEnMemoire(verrou),
    new TransactionEnMemoire(),
    new FixedClock(new Date('2025-05-02T08:00:00Z')),
  );
  await apports.create({ IDAPPORTS: 100, NUM_APPORT: 'A0100', DEGRE: 10, ALCP: 5, FLAGANALYSE: false, ID_REPARTION: 0 });
  await apports.create({ IDAPPORTS: 101, NUM_APPORT: 'A0101', DEGRE: 12, ALCP: 6, FLAGANALYSE: true });
  return { apports, historiques, verrou, service };
}

const apporteur = (a: Partial<ApporteurABonifier> = {}): ApporteurABonifier => ({
  codeApporteur: 'C01',
  raisonSociale: 'Cave essai',
  alcpTotal: 11,
  alcpBonif: 12,
  degreMoyen: 11,
  degreBonifMoyen: 11.5,
  apports: [
    { idApport: 100, degreBonif: 10.5 },
    { idApport: 101, degreBonif: 12.5 },
  ],
  ...a,
});

describe('BonificationDegreService (Appliquer la bonification de degré › Valider)', () => {
  it('[COM-R42] aucun apporteur dont l’alcool pur change : « Aucune bonification à appliquer »', async () => {
    const { service } = await monter();
    await expect(service.appliquer({ apporteurs: [apporteur({ alcpBonif: 11 })], confirme: true })).rejects.toMatchObject({
      category: 'invalid',
      message: 'Aucune bonification à appliquer',
    });
  });

  it('[COM-R43] confirmation : nombre d’apporteurs et d’apports non analysés', async () => {
    const { service } = await monter();
    await expect(service.appliquer({ apporteurs: [apporteur()] })).rejects.toMatchObject({
      code: 'confirmation_requise',
      message: 'Appliquer les bonifications à 1 apporteurs, sur 1 apports?',
    });
  });

  it('[COM-R44] apports verrouillés par un autre traitement : OuiNon d’origine, rien n’est écrit', async () => {
    const { service, verrou, apports } = await monter();
    await verrou.prendre('HISTO_BONIFICATION');
    await expect(service.appliquer({ apporteurs: [apporteur()], confirme: true })).rejects.toMatchObject({ category: 'conflict', message: MESSAGE_VERROUILLAGE_APPORTS });
    expect(await apports.findOne('100')).toMatchObject({ DEGRE: 10 });
    expect(verrou.estTenu('APPORTS')).toBe(false);
  });

  it('[COM-R45] apports non analysés bonifiés et historisés, apports analysés inchangés', async () => {
    const { service, apports, historiques, verrou } = await monter();
    const compteRendu = await service.appliquer({ apporteurs: [apporteur()], confirme: true });
    expect(await apports.findOne('100')).toMatchObject({ DEGRE: 10.5 });
    expect(await apports.findOne('101')).toMatchObject({ DEGRE: 12 });
    expect(await historiques.findAll()).toEqual([
      expect.objectContaining({ DegreAvant: 10, DegreApres: 10.5, ALCPAvant: 5, ALCPApres: 5, IDAPPORTS: 100, IDHISTO_BONIFICATION_PRECEDENTE: undefined }),
    ]);
    expect(compteRendu).toEqual({ bonificationsAppliquees: ['C01 -Cave essai\nAlc. P. de 11 à 12\nD° moyen de 11 à 11.5'], repartitionsARefaire: [] });
    expect(verrou.estTenu('APPORTS')).toBe(false);
  });

  it('[COM-R45] deuxième bonification : l’historique précédent est chaîné au nouveau', async () => {
    const { service, historiques } = await monter();
    await service.appliquer({ apporteurs: [apporteur()], confirme: true });
    await service.appliquer({ apporteurs: [apporteur({ apports: [{ idApport: 100, degreBonif: 11 }] })], confirme: true });
    const [premier, second] = await historiques.findAll();
    expect(second).toMatchObject({ DegreAvant: 10.5, DegreApres: 11, IDHISTO_BONIFICATION_PRECEDENTE: premier.IDHISTO_BONIFICATION });
    expect(premier).toMatchObject({ IDHISTO_BONIFICATION_SUIVANTE: second.IDHISTO_BONIFICATION });
  });

  it('[COM-R12] apport introuvable : la transaction est annulée, aucun apport n’est modifié', async () => {
    const { service, apports, historiques } = await monter();
    const demande = apporteur({ apports: [{ idApport: 100, degreBonif: 10.5 }, { idApport: 999, degreBonif: 9 }] });
    await expect(service.appliquer({ apporteurs: [demande], confirme: true })).rejects.toMatchObject({ category: 'conflict' });
    expect(await apports.findOne('100')).toMatchObject({ DEGRE: 10 });
    expect(await historiques.findAll()).toEqual([]);
  });

  it('[COM-R12] apport bloqué par un autre poste : conflit avec le message d’origine, transaction annulée', async () => {
    const { service, apports, verrou } = await monter();
    await apports.update('100', { DATE: '2025-03-14' });
    await verrou.prendre('APPORTS:100');
    await expect(service.appliquer({ apporteurs: [apporteur()], confirme: true })).rejects.toMatchObject({
      category: 'conflict',
      message: "L'apport n° A0100 du 14/03/2025 est en cours de modification sur un autre poste",
    });
    expect(await apports.findOne('100')).toMatchObject({ DEGRE: 10 });
    expect(verrou.estTenu('APPORTS')).toBe(false);
  });

  it('[COM-R46] apporteur dont un apport non analysé est réparti : « Répartitions à refaire »', async () => {
    const { service, apports } = await monter();
    await apports.update('100', { ID_REPARTION: 4 });
    const compteRendu = await service.appliquer({ apporteurs: [apporteur()], confirme: true });
    expect(compteRendu.repartitionsARefaire).toEqual(['C01 -Cave essai']);
  });
});

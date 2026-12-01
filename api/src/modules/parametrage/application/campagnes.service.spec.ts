import { BusinessError } from '../../../core/errors/business-error';
import { InMemoryCampagnesRepository } from '../infrastructure/persistence/campagnes.repository';
import { CampagnesService } from './campagnes.service';

async function preparer() {
  const depot = new InMemoryCampagnesRepository();
  await depot.create({ IDCAMPAGNES: 100, CAMPAGNE: 2024, DATEHEURE_MODIFICATION: '2024-09-01T08:00:00.000Z' });
  await depot.create({ IDCAMPAGNES: 101, CAMPAGNE: 2025, DATEHEURE_MODIFICATION: '2025-09-01T08:00:00.000Z' });
  return { depot, service: new CampagnesService(depot) };
}

describe('CampagnesService (Liste des campagnes, Fiche campagne)', () => {
  it('la liste renvoie les campagnes enregistrées', async () => {
    const { service } = await preparer();
    expect((await service.list()).map((ligne) => ligne.CAMPAGNE)).toEqual([2024, 2025]);
  });

  it('Fiche campagne › OK : une saisie valide est enregistrée', async () => {
    const { service, depot } = await preparer();
    const creee = await service.create({ CAMPAGNE: 2026 });
    expect(await depot.findOne(String(creee.IDCAMPAGNES))).toMatchObject({ CAMPAGNE: 2026 });
  });

  it(
    '[COM-R182] [COM-R183] [COM-R184] [COM-R185] [COM-R186] [COM-R187] [COM-R3] [COM-R4] [COM-R5] [COM-R6] [COM-R7] ' +
      'la création d’une campagne ne rejoue pas les contrôles de la fin de campagne (portés par le socle)',
    async () => {
      const { service } = await preparer();
      // Aucune confirmation, aucun mot de passe, aucun paramètre : la saisie d'une campagne n'est pas une fin de campagne.
      await expect(service.create({ CAMPAGNE: 2027 })).resolves.toMatchObject({ CAMPAGNE: 2027 });
    },
  );

  it('Modifier : une campagne modifiée est enregistrée', async () => {
    const { service, depot } = await preparer();
    await service.update('100', { CAMPAGNE: 2023 });
    expect(await depot.findOne('100')).toMatchObject({ CAMPAGNE: 2023 });
  });

  it('Supprimer : une campagne supprimée disparaît de la liste', async () => {
    const { service } = await preparer();
    await service.remove('100');
    expect((await service.list()).map((ligne) => ligne.CAMPAGNE)).toEqual([2025]);
  });

  it('Fiche campagne › OK : une campagne vide est refusée avec le message d’origine, rien n’est écrit', async () => {
    const { service } = await preparer();
    await expect(service.create({})).rejects.toMatchObject({ message: 'Saisie de la fiche incorrecte. Les champs * sont obligatoires.' });
    await expect(service.update('100', { CAMPAGNE: 0 })).rejects.toBeInstanceOf(BusinessError);
    expect((await service.list()).map((ligne) => ligne.CAMPAGNE)).toEqual([2024, 2025]);
  });

  it('une campagne inconnue est introuvable', async () => {
    const { service } = await preparer();
    await expect(service.get('999')).rejects.toBeInstanceOf(BusinessError);
  });
});

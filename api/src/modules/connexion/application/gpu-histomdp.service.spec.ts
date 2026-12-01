import { InMemoryGpuHistoMdpRepository } from '../infrastructure/persistence/gpu-histomdp.repository';
import { GpuHistoMdpService } from './gpu-histomdp.service';

describe('GpuHistoMdpService (ressource GPU_HistoMdp)', () => {
  async function preparer() {
    const depot = new InMemoryGpuHistoMdpRepository();
    await depot.create({ Login: 'essai.actif', Date_Maj: '2025-09-01', MotPasse1: 'h1', MotPasse2: 'h2', MotPasse3: 'h3' });
    await depot.create({ Login: 'essai.expire', Date_Maj: '2020-01-01', MotPasse1: '', MotPasse2: '', MotPasse3: '' });
    return { depot, service: new GpuHistoMdpService(depot) };
  }

  it('la liste renvoie les lignes de la base, sans les empreintes', async () => {
    const { service } = await preparer();
    const lignes = await service.list();
    expect(lignes.map((ligne) => ligne.Login)).toEqual(['essai.actif', 'essai.expire']);
    expect(lignes[0]).not.toHaveProperty('MotPasse1');
    expect(lignes[0]).toMatchObject({ Date_Maj: '2025-09-01' });
  });

  it('une ligne lue ne transmet pas ses empreintes', async () => {
    const { service } = await preparer();
    const ligne = await service.get('1');
    expect(ligne).toMatchObject({ Login: 'essai.actif' });
    expect(ligne).not.toHaveProperty('MotPasse2');
  });

  it('signale une ligne introuvable', async () => {
    const { service } = await preparer();
    await expect(service.get('999')).rejects.toMatchObject({ category: 'not_found' });
    await expect(service.remove('999')).rejects.toMatchObject({ category: 'not_found' });
  });

  it('une saisie valide est enregistrée', async () => {
    const { service, depot } = await preparer();
    await service.update('2', { Date_Maj: '2025-10-06' });
    expect((await depot.findOne('2'))?.Date_Maj).toBe('2025-10-06');
  });
});

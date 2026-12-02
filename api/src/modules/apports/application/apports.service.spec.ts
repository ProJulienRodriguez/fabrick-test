import { InMemoryApportsRepository } from '../infrastructure/persistence/apports.repository';
import { ApportsService } from './apports.service';

const FICHE = { TypeMLV: 'V', VOLUME: 10, IDAPPORTEURS: 1, IDZONE_VITICOLE: 1, IDTRANSPORTEURS: 1, IDPRODUITS: 1, NUM_DOC_ACCOMPAGNEMENT: 'DAE-1' };

async function monter() {
  const apports = new InMemoryApportsRepository();
  await apports.create({ IDAPPORTS: 100, NUM_APPORT: 'A0100', CAMPAGNE: 2025, ...FICHE });
  await apports.create({ IDAPPORTS: 101, NUM_APPORT: 'A0101', CAMPAGNE: 2024, ...FICHE });
  return { apports, service: new ApportsService(apports) };
}

describe('ApportsService (Liste des apports, Fiche apport)', () => {
  it('la liste renvoie les apports enregistrés', async () => {
    const { service } = await monter();
    expect((await service.list()).map((a) => a.NUM_APPORT)).toEqual(['A0100', 'A0101']);
  });

  it('la lecture paginée filtre les apports par campagne', async () => {
    const { service } = await monter();
    const page = await service.page({ page: 1, taille: 50, filtres: { CAMPAGNE: '2025' } });
    expect(page).toMatchObject({ total: 1, elements: [expect.objectContaining({ NUM_APPORT: 'A0100' })] });
  });

  it('une fiche valide est enregistrée', async () => {
    const { service, apports } = await monter();
    const cree = await service.create({ NUM_APPORT: 'A0102', ...FICHE });
    expect(await apports.findOne(String(cree.IDAPPORTS))).toMatchObject({ NUM_APPORT: 'A0102' });
  });

  it('fiche sans apporteur : « Apporteur obligatoire », rien n’est enregistré', async () => {
    const { service, apports } = await monter();
    await expect(service.create({ ...FICHE, IDAPPORTEURS: 0 })).rejects.toMatchObject({ category: 'invalid', message: 'Apporteur obligatoire' });
    expect(await apports.findAll()).toHaveLength(2);
  });

  it('fiche de marc dont brut − tare ≠ net : « Incohérence dans les poids saisis »', async () => {
    const { service } = await monter();
    await expect(service.create({ ...FICHE, TypeMLV: 'M', POIDSBRUT: 1000, TARE: 100, POIDSNET: 800 })).rejects.toMatchObject({
      message: 'Incohérence dans les poids saisis',
    });
  });

  it('modification : les feux sont contrôlés sur la fiche complétée par les valeurs enregistrées', async () => {
    const { service, apports } = await monter();
    await expect(service.update('100', { OBSERVATION: 'Contrôle' })).resolves.toMatchObject({ OBSERVATION: 'Contrôle' });
    await expect(service.update('100', { VOLUME: 0 })).rejects.toMatchObject({ category: 'invalid', message: 'Volume obligatoire' });
    expect(await apports.findOne('100')).toMatchObject({ VOLUME: 10 });
  });

  it('modification d’un apport introuvable : 404', async () => {
    const { service } = await monter();
    await expect(service.update('999', FICHE)).rejects.toMatchObject({ category: 'not_found' });
  });
});

import { InMemorySysCompteurJDBRepository } from '../infrastructure/persistence/sys-compteurjdb.repository';
import { SysCompteurJDBService } from './sys-compteurjdb.service';

describe('SysCompteurJDBService', () => {
  it('la liste renvoie les compteurs enregistrés, et un compteur inconnu est introuvable', async () => {
    const depot = new InMemorySysCompteurJDBRepository();
    const service = new SysCompteurJDBService(depot);
    await service.create({ IDSYS_CompteurJDB: 100, Libelle: 'Compteur du journal' });
    expect(await service.list()).toEqual([{ IDSYS_CompteurJDB: 100, Libelle: 'Compteur du journal' }]);
    await expect(service.get('999')).rejects.toMatchObject({ category: 'not_found' });
  });
});

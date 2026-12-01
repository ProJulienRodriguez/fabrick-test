import { BusinessError } from '../../../core/errors/business-error';
import { TransactionEnMemoire } from '../../../core/persistence/unite-de-travail';
import { MESSAGE_TRANSFERTS_NON_MODIFIES } from '../domain/rules/enregistrement-apurement-sv8';
import { InMemoryApportTransfertRepartitionRepository } from '../infrastructure/persistence/apport-transfert-repartition.repository';
import { LiaisonsApurementSv8Gateway } from '../public';
import { ApportTransfertRepartitionService } from './apport-transfert-repartition.service';

async function preparer() {
  const depot = new InMemoryApportTransfertRepartitionRepository();
  await depot.create({ IDAPPORT_TRANSFERT: 10, IDAPPORTS: 1, POIDSNET: 500, VOLUME: 0, ALCP: 1, ALCOOLOBTENU: 0 });
  await depot.create({ IDAPPORT_TRANSFERT: 10, IDAPPORTS: 2, POIDSNET: 300, VOLUME: 0, ALCP: 0.6, ALCOOLOBTENU: 0 });
  await depot.create({ IDAPPORT_TRANSFERT: 11, IDAPPORTS: 2, POIDSNET: 200, VOLUME: 0, ALCP: 0.4, ALCOOLOBTENU: 0 });
  return { depot, service: new ApportTransfertRepartitionService(depot, new TransactionEnMemoire()) };
}

const lie = (IDAPPORTS: number, POIDSNET: number) => ({ IDAPPORTS, POIDSNET, VOLUME: 0, ALCP: 0.5, ALCOOLOBTENU: 0 });

describe('ApportTransfertRepartitionService — transferts de l’apurement SV8', () => {
  it('la liste renvoie les liaisons enregistrées', async () => {
    const { service } = await preparer();
    expect(await service.list()).toHaveLength(3);
  });

  it('[DEC-R37] aucun transfert modifié : refus avec le message d’origine, rien n’est écrit', async () => {
    const { depot, service } = await preparer();
    await expect(service.enregistrerTransferts({ transferts: [] })).rejects.toThrow(new BusinessError('invalid', MESSAGE_TRANSFERTS_NON_MODIFIES));
    expect(await depot.findAll()).toHaveLength(3);
  });

  it('[DEC-R37] transfert modifié : la répartition est enregistrée (modification, suppression, ajout)', async () => {
    const { depot, service } = await preparer();
    const bilan = await service.enregistrerTransferts({ transferts: [{ IDAPPORT_TRANSFERT: 10, apportsLies: [lie(1, 450), lie(3, 350)] }] });
    expect(bilan).toEqual({ crees: 1, modifies: 1, supprimes: 1 });
    const lignes = await depot.findAll();
    expect(lignes.filter((l) => l.IDAPPORT_TRANSFERT === 10).map((l) => [l.IDAPPORTS, l.POIDSNET])).toEqual([
      [1, 450],
      [3, 350],
    ]);
    expect(lignes.filter((l) => l.IDAPPORT_TRANSFERT === 11)).toHaveLength(1);
  });

  it('surface publique : liaisons d’un transfert lues puis supprimées (Validation_Local du lot L1)', async () => {
    const { depot, service } = await preparer();
    const passerelle = new LiaisonsApurementSv8Gateway(service);
    expect(await passerelle.liaisonsExistent(10)).toBe(true);
    expect(await passerelle.supprimerLiaisons(10)).toBe(2);
    expect(await passerelle.liaisonsExistent(10)).toBe(false);
    expect(await depot.findAll()).toHaveLength(1);
  });
});

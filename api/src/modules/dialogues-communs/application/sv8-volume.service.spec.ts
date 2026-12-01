import { BusinessError } from '../../../core/errors/business-error';
import { MESSAGES_REFUS_BASE } from '../../../core/persistence/refus-base';
import type { Sv8Volume } from '../domain/sv8-volume';
import { InMemorySv8VolumeRepository } from '../infrastructure/persistence/sv8-volume.repository';
import { Sv8VolumeService } from './sv8-volume.service';

/** Dépôt en mémoire qui refuse l'écriture comme la base (refus traduit en erreur de saisie par le dépôt). */
class DepotQuiRefuse extends InMemorySv8VolumeRepository {
  refuser = false;

  private verifier(): void {
    if (this.refuser) throw new BusinessError('invalid', MESSAGES_REFUS_BASE.lienUtilise);
  }

  async create(row: Partial<Sv8Volume>): Promise<Sv8Volume> {
    this.verifier();
    return super.create(row);
  }

  async update(id: string, row: Partial<Sv8Volume>): Promise<Sv8Volume | undefined> {
    this.verifier();
    return super.update(id, row);
  }

  async remove(id: string): Promise<boolean> {
    this.verifier();
    return super.remove(id);
  }
}

async function refus(promesse: Promise<unknown>): Promise<BusinessError> {
  try {
    await promesse;
  } catch (erreur) {
    if (erreur instanceof BusinessError) return erreur;
    throw erreur;
  }
  throw new Error('refus attendu');
}

const LIGNE = { IDAPPORTEURS: 100, CAMPAGNE: 2024, IDSV8_PRODUIT: 100, IDZONE_VITICOLE: 100, HLPRO: 4 } as Partial<Sv8Volume>;

describe('Sv8VolumeService (SV8_VOLUME)', () => {
  it('[COM-R11] création : enregistrée si HEnregistre réussit, refusée avec « [22] » s’il échoue', async () => {
    const depot = new DepotQuiRefuse();
    const service = new Sv8VolumeService(depot);
    expect(await service.create(LIGNE)).toMatchObject({ IDAPPORTEURS: 100, CAMPAGNE: 2024 });
    depot.refuser = true;
    const erreur = await refus(service.create(LIGNE));
    expect([erreur.category, erreur.message]).toEqual(['invalid', '[22]']);
    expect(await depot.findAll()).toHaveLength(1);
  });

  it('[COM-R11] modification : enregistrée si HEnregistre réussit, refusée avec « [22] » s’il échoue', async () => {
    const depot = new DepotQuiRefuse();
    const service = new Sv8VolumeService(depot);
    const ligne = await service.create(LIGNE);
    expect(await service.update(String(ligne.IDSV8_VOLUME), { HLPRO: 5 })).toMatchObject({ HLPRO: 5 });
    depot.refuser = true;
    expect((await refus(service.update(String(ligne.IDSV8_VOLUME), { HLPRO: 6 }))).message).toBe('[22]');
  });

  it('[COM-R11] suppression : supprimée si l’écriture réussit, refusée avec « [22] » si elle échoue', async () => {
    const depot = new DepotQuiRefuse();
    const service = new Sv8VolumeService(depot);
    const gardee = await service.create(LIGNE);
    const supprimee = await service.create(LIGNE);
    await service.remove(String(supprimee.IDSV8_VOLUME));
    expect(await depot.findOne(String(supprimee.IDSV8_VOLUME))).toBeUndefined();
    depot.refuser = true;
    const erreur = await refus(service.remove(String(gardee.IDSV8_VOLUME)));
    expect([erreur.category, erreur.message]).toEqual(['invalid', '[22]']);
    expect(await depot.findOne(String(gardee.IDSV8_VOLUME))).toBeDefined();
  });

  it('une ligne absente reste introuvable (404), sans message « [22] »', async () => {
    const service = new Sv8VolumeService(new DepotQuiRefuse());
    expect((await refus(service.remove('999'))).category).toBe('not_found');
  });
});

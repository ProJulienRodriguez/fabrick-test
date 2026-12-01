import { BusinessError } from '../../../core/errors/business-error';
import { MESSAGES_REFUS_BASE } from '../../../core/persistence/refus-base';
import type { BasePaiementCollecte } from '../domain/base-paiement-collecte';
import { InMemoryBasePaiementCollecteRepository } from '../infrastructure/persistence/base-paiement-collecte.repository';
import { BasePaiementCollecteService } from './base-paiement-collecte.service';

/** Dépôt en mémoire qui refuse l'écriture comme la base (refus traduit en erreur de saisie par le dépôt). */
class DepotQuiRefuse extends InMemoryBasePaiementCollecteRepository {
  refuser = false;

  private verifier(): void {
    if (this.refuser) throw new BusinessError('invalid', MESSAGES_REFUS_BASE.lienUtilise);
  }

  async create(row: Partial<BasePaiementCollecte>): Promise<BasePaiementCollecte> {
    this.verifier();
    return super.create(row);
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

describe('BasePaiementCollecteService (BASE_PAIEMENT_COLLECTE)', () => {
  it('[COM-R11] création : enregistrée si l’écriture réussit, refusée avec « [22] » si elle échoue', async () => {
    const depot = new DepotQuiRefuse();
    const service = new BasePaiementCollecteService(depot);
    expect(await service.create({ IDAPPORTEURS: 100, CAMPAGNE: 2024 })).toMatchObject({ CAMPAGNE: 2024 });
    depot.refuser = true;
    expect((await refus(service.create({ IDAPPORTEURS: 100, CAMPAGNE: 2025 }))).message).toBe('[22]');
    expect(await depot.findAll()).toHaveLength(1);
  });

  it('[COM-R11] suppression : supprimée si l’écriture réussit, refusée avec « [22] » si elle échoue', async () => {
    const depot = new DepotQuiRefuse();
    const service = new BasePaiementCollecteService(depot);
    const gardee = await service.create({ IDAPPORTEURS: 100, CAMPAGNE: 2024 });
    const supprimee = await service.create({ IDAPPORTEURS: 100, CAMPAGNE: 2023 });
    await service.remove(String(supprimee.IDBASE_PAIEMENT_COLLECTE));
    expect(await depot.findOne(String(supprimee.IDBASE_PAIEMENT_COLLECTE))).toBeUndefined();
    depot.refuser = true;
    const erreur = await refus(service.remove(String(gardee.IDBASE_PAIEMENT_COLLECTE)));
    expect([erreur.category, erreur.message]).toEqual(['invalid', '[22]']);
    expect(await depot.findOne(String(gardee.IDBASE_PAIEMENT_COLLECTE))).toBeDefined();
  });
});

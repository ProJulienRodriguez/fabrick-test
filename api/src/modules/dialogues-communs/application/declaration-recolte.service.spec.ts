import { BusinessError } from '../../../core/errors/business-error';
import { MESSAGES_REFUS_BASE } from '../../../core/persistence/refus-base';
import type { DeclarationRecolte } from '../domain/declaration-recolte';
import { InMemoryDeclarationRecolteRepository } from '../infrastructure/persistence/declaration-recolte.repository';
import { DeclarationRecolteService } from './declaration-recolte.service';

/** Dépôt en mémoire qui refuse l'écriture comme la base (refus traduit en erreur de saisie par le dépôt). */
class DepotQuiRefuse extends InMemoryDeclarationRecolteRepository {
  refuser = false;

  private verifier(): void {
    if (this.refuser) throw new BusinessError('invalid', MESSAGES_REFUS_BASE.invalide);
  }

  async create(row: Partial<DeclarationRecolte>): Promise<DeclarationRecolte> {
    this.verifier();
    return super.create(row);
  }

  async update(id: string, row: Partial<DeclarationRecolte>): Promise<DeclarationRecolte | undefined> {
    this.verifier();
    return super.update(id, row);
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

describe('DeclarationRecolteService (DECLARATION_RECOLTE)', () => {
  it('[COM-R11] création : enregistrée si l’écriture réussit, refusée avec « [22] » si elle échoue', async () => {
    const depot = new DepotQuiRefuse();
    const service = new DeclarationRecolteService(depot);
    expect(await service.create({ IDAPPORTEURS: 100, CAMPAGNE: 2024, VOLUME: 120 })).toMatchObject({ IDAPPORTEURS: 100, CAMPAGNE: 2024 });
    depot.refuser = true;
    const erreur = await refus(service.create({ IDAPPORTEURS: 100, CAMPAGNE: 2025 }));
    expect([erreur.category, erreur.message]).toEqual(['invalid', '[22]']);
    expect(await depot.findAll()).toHaveLength(1);
  });

  it('[COM-R11] modification : enregistrée si l’écriture réussit, refusée avec « [22] » si elle échoue', async () => {
    const depot = new DepotQuiRefuse();
    const service = new DeclarationRecolteService(depot);
    const ligne = await service.create({ IDAPPORTEURS: 100, CAMPAGNE: 2024, VOLUME: 120 });
    expect(await service.update(String(ligne.IDDECLARATION_RECOLTE), { VOLUME: 130 })).toMatchObject({ VOLUME: 130 });
    depot.refuser = true;
    const erreur = await refus(service.update(String(ligne.IDDECLARATION_RECOLTE), { VOLUME: 140 }));
    expect([erreur.category, erreur.message]).toEqual(['invalid', '[22]']);
    expect(await depot.findOne(String(ligne.IDDECLARATION_RECOLTE))).toMatchObject({ VOLUME: 130 });
  });

  it('une ligne absente reste introuvable (404), sans message « [22] »', async () => {
    const service = new DeclarationRecolteService(new DepotQuiRefuse());
    expect((await refus(service.update('999', { VOLUME: 1 }))).category).toBe('not_found');
  });
});

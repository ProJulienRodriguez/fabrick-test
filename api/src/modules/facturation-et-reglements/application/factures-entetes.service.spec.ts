import { BusinessError } from '../../../core/errors/business-error';
import { InMemoryFacturesEntetesRepository } from '../infrastructure/persistence/factures-entetes.repository';
import { FacturesEntetesService } from './factures-entetes.service';

async function preparer() {
  const repository = new InMemoryFacturesEntetesRepository();
  await repository.create({ IDFACTURES_ENTETES: 100, IDPREFACTURES_ENTETES: 100, NUM_FACTURE: '000000100', DATE_FACTURE: '2025-09-01' });
  return { repository, service: new FacturesEntetesService(repository) };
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

/** CRUD de FACTURES_ENTETES ; les règles de facturation sont vérifiées dans facturation.service.spec.ts. */
describe('FacturesEntetesService', () => {
  it('liste les factures de la base', async () => {
    const { service } = await preparer();
    expect(await service.list()).toEqual([expect.objectContaining({ IDFACTURES_ENTETES: 100, NUM_FACTURE: '000000100' })]);
  });

  it('modifie une facture (Maj_Facture : DATE_FACTURE)', async () => {
    const { service } = await preparer();
    expect(await service.update('100', { DATE_FACTURE: '2025-09-30' })).toMatchObject({ DATE_FACTURE: '2025-09-30', NUM_FACTURE: '000000100' });
  });

  it('une facture introuvable est signalée en 404', async () => {
    const { service } = await preparer();
    expect(await refus(service.get('999'))).toMatchObject({ category: 'not_found' });
    expect(await refus(service.update('999', {}))).toMatchObject({ category: 'not_found' });
    expect(await refus(service.remove('999'))).toMatchObject({ category: 'not_found' });
  });
});

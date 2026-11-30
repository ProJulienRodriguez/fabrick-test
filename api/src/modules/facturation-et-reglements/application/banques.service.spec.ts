import { BusinessError } from '../../../core/errors/business-error';
import { InMemoryBanquesRepository } from '../infrastructure/persistence/banques.repository';
import { BanquesService } from './banques.service';

/** Banque fictive (valeurs masquées, aucune donnée réelle). */
const banque = {
  T4RIBBANQ: '99999',
  T4RIBGUI: '00001',
  T4RIBCPTE: '0000000000X',
  T4RIBCLE: '00',
  T4RIBTITU: 'Distillerie fictive',
  T4RIBNOMBANQ: 'Banque fictive',
  T4RIBADRBANQ: 'Adresse fictive',
  T4RIBNO: '001',
  NUM_CPT: '512000',
  CODE_JOURNAL_CPT: 'BQ',
  PREFIXE_CPT: 'B',
  COMPTEUR_CPT: 0,
};

async function refus(promesse: Promise<unknown>): Promise<BusinessError> {
  try {
    await promesse;
  } catch (erreur) {
    if (erreur instanceof BusinessError) return erreur;
    throw erreur;
  }
  throw new Error('refus attendu');
}

describe('BanquesService (Liste des banques, Fiche banques)', () => {
  it('la liste renvoie les banques de la base', async () => {
    const repository = new InMemoryBanquesRepository();
    await repository.create({ ...banque, IDBANQUES: 100 });
    expect(await new BanquesService(repository).list()).toEqual([expect.objectContaining({ IDBANQUES: 100, T4RIBNOMBANQ: 'Banque fictive' })]);
  });

  it('une saisie de la fiche est enregistrée, puis modifiée', async () => {
    const service = new BanquesService(new InMemoryBanquesRepository());
    const creee = await service.create(banque);
    const modifiee = await service.update(String(creee.IDBANQUES), { CODE_JOURNAL_CPT: 'BQ2' });
    expect(modifiee).toMatchObject({ T4RIBTITU: 'Distillerie fictive', CODE_JOURNAL_CPT: 'BQ2' });
  });

  it('une banque introuvable est signalée en 404 (consultation, modification, suppression)', async () => {
    const service = new BanquesService(new InMemoryBanquesRepository());
    expect(await refus(service.get('999'))).toMatchObject({ category: 'not_found' });
    expect(await refus(service.update('999', {}))).toMatchObject({ category: 'not_found' });
    expect(await refus(service.remove('999'))).toMatchObject({ category: 'not_found' });
  });
});

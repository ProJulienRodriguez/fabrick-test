import { BusinessError } from '../../../core/errors/business-error';
import { MESSAGE_SUPPRIME_PAR_AUTRE_POSTE } from '../domain/rules/compte';
import { MESSAGE_BEE_FACT_405 } from '../domain/rules/reponse-bee-fact';
import { BeeFactEnMemoire } from '../infrastructure/bee-fact/bee-fact.adapters';
import { InMemoryBannetteLocaleRepository } from '../infrastructure/persistence/comptes-et-bannettes.repository';
import { BannettesLocalesService, MESSAGE_SYNCHRONISATION_TERMINEE } from './bannettes-locales.service';

async function preparer(bannettesBeeFact: Array<{ uuid: string; name: string }>): Promise<{
  service: BannettesLocalesService;
  depot: InMemoryBannetteLocaleRepository;
  beeFact: BeeFactEnMemoire;
}> {
  const depot = new InMemoryBannetteLocaleRepository();
  await depot.create({ IDDF_BANNETTE: 100, Nom: 'Factures à traiter', UUID: 'b1', Type: 2 });
  await depot.create({ IDDF_BANNETTE: 101, Nom: 'Ancien nom', UUID: 'b2', Type: 1 });
  const beeFact = new BeeFactEnMemoire({ bannettes: bannettesBeeFact, factures: {} });
  return { service: new BannettesLocalesService(depot, beeFact), depot, beeFact };
}

describe('Liste des bannettes (BannettesLocalesService)', () => {
  it('la liste renvoie les bannettes enregistrées, triées par nom', async () => {
    const { service } = await preparer([]);
    expect((await service.list()).map((b) => b.Nom)).toEqual(['Ancien nom', 'Factures à traiter']);
  });

  it('[synchronieseBannette] renomme et ajoute les bannettes de Bee-Fact, avec le message d’origine', async () => {
    const { service, depot } = await preparer([
      { uuid: 'b1', name: 'Factures à traiter' },
      { uuid: 'b2', name: 'Nouveau nom' },
      { uuid: 'b3', name: 'Nouvelle' },
    ]);
    const resultat = await service.synchroniser();
    expect(resultat.message).toBe(MESSAGE_SYNCHRONISATION_TERMINEE);
    expect((await depot.findOne('101'))?.Nom).toBe('Nouveau nom');
    expect((await depot.findAll()).find((b) => b.UUID === 'b3')).toMatchObject({ Nom: 'Nouvelle', Type: 0 });
    expect(resultat.bannettes).toHaveLength(3);
  });

  it('[GBEEFACT_IN_Envoie_RequetteHTTP_Avec_Token l. 44] « Synchronisation » refusée (405) : message d’origine, rien n’est écrit', async () => {
    const { service, depot, beeFact } = await preparer([{ uuid: 'b3', name: 'Nouvelle' }]);
    beeFact.imposer({ codeEtat: 405 });
    await expect(service.synchroniser()).rejects.toThrow(new BusinessError('invalid', MESSAGE_BEE_FACT_405));
    expect(await depot.findAll()).toHaveLength(2);
  });

  it('[Type_DOc] le type choisi est enregistré ; une bannette disparue est refusée', async () => {
    const { service, depot } = await preparer([]);
    await service.modifierType('101', 2);
    expect((await depot.findOne('101'))?.Type).toBe(2);
    await expect(service.modifierType('999', 2)).rejects.toThrow(new BusinessError('not_found', MESSAGE_SUPPRIME_PAR_AUTRE_POSTE));
  });
});

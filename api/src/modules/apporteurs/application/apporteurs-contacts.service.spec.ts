import { CODE_CONFIRMATION_REQUISE } from '../../../core/confirmation';
import { InMemoryApporteursContactsRepository } from '../infrastructure/persistence/apporteurs-contacts.repository';
import { ApporteursContactsService } from './apporteurs-contacts.service';

async function preparer() {
  const repository = new InMemoryApporteursContactsRepository();
  await repository.create({ IDAPPORTEURS_CONTACTS: 100, IDAPPORTEURS: 1, IDCONTACTS: 1 });
  await repository.create({ IDAPPORTEURS_CONTACTS: 101, IDAPPORTEURS: 1, IDCONTACTS: 2 });
  await repository.create({ IDAPPORTEURS_CONTACTS: 102, IDAPPORTEURS: 2, IDCONTACTS: 1 });
  return { repository, service: new ApporteursContactsService(repository) };
}

describe('ApporteursContactsService (Fiche_APPORTEURS, onglet Contacts)', () => {
  it('Fiche apporteur, onglet Contacts : la liste renvoie les lignes de la base, filtrables par apporteur', async () => {
    const { service } = await preparer();
    expect((await service.list()).map((l) => l.IDAPPORTEURS_CONTACTS)).toEqual([100, 101, 102]);
    const page = await service.page({ page: 1, taille: 50, filtres: { IDAPPORTEURS: '1' } });
    expect(page.elements.map((l) => l.IDCONTACTS)).toEqual([1, 2]);
  });

  it('Ajouter_Selection_P1_3 : les contacts choisis sont associés à l’apporteur, sauf ceux qui le sont déjà', async () => {
    const { service, repository } = await preparer();
    const crees = await service.associer(1, [2, 3]);
    expect(crees).toEqual([expect.objectContaining({ IDAPPORTEURS: 1, IDCONTACTS: 3 })]);
    expect((await repository.findAll()).filter((l) => l.IDAPPORTEURS === 1).map((l) => l.IDCONTACTS)).toEqual([1, 2, 3]);
  });

  it('Ajouter_Selection_P1_3 : un contact associé à un autre apporteur peut l’être aussi à celui-ci', async () => {
    const { service } = await preparer();
    await expect(service.associer(2, [2])).resolves.toHaveLength(1);
  });

  it('[APP2-R39] la dissociation d’un contact demande « Dissocier ce contact de l’apporteur ? » (409) et ne supprime rien sans Oui', async () => {
    const { service, repository } = await preparer();
    await expect(service.supprimer('101', false)).rejects.toMatchObject({ code: CODE_CONFIRMATION_REQUISE, message: "Dissocier ce contact de l'apporteur ?" });
    expect(await repository.findOne('101')).toBeDefined();
  });

  it('[APP2-R39] sur Oui, le contact est dissocié ; une ligne inconnue est introuvable (404)', async () => {
    const { service, repository } = await preparer();
    await service.supprimer('101', true);
    expect(await repository.findOne('101')).toBeUndefined();
    await expect(service.supprimer('101', true)).rejects.toMatchObject({ category: 'not_found' });
  });
});

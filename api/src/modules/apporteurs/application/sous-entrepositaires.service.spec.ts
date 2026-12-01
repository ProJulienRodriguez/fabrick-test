import { CODE_CONFIRMATION_REQUISE } from '../../../core/confirmation';
import type { SousEntrepositaires } from '../domain/sous-entrepositaires';
import { InMemorySousEntrepositairesRepository } from '../infrastructure/persistence/sous-entrepositaires.repository';
import { SousEntrepositairesService } from './sous-entrepositaires.service';

const saisie: Partial<SousEntrepositaires> = { IDSITES_DISTILLERIES: 1, CODE_SOUS_ENTREPOSITAIRE: 'SE-ESSAI-1', LIBELLE: 'Sous-entrepositaire d’essai', NUM_ACCISE: 'ACCISE-ESSAI' };

async function preparer() {
  const repository = new InMemorySousEntrepositairesRepository();
  await repository.create({ ...saisie, IDSOUS_ENTREPOSITAIRES: 100 });
  await repository.create({ ...saisie, IDSOUS_ENTREPOSITAIRES: 101, IDSITES_DISTILLERIES: 2, CODE_SOUS_ENTREPOSITAIRE: 'SE-ESSAI-2' });
  return { repository, service: new SousEntrepositairesService(repository) };
}

describe('SousEntrepositairesService (Fiche_SITES_DISTILLERIES, sous-entrepositaires)', () => {
  it('Fiche site apporteur : la liste des sous-entrepositaires renvoie les lignes de la base, filtrables par site', async () => {
    const { service } = await preparer();
    expect((await service.list()).map((s) => s.IDSOUS_ENTREPOSITAIRES)).toEqual([100, 101]);
    const page = await service.page({ page: 1, taille: 50, filtres: { IDSITES_DISTILLERIES: '2' } });
    expect(page.elements.map((s) => s.IDSOUS_ENTREPOSITAIRES)).toEqual([101]);
  });

  it('Fiche site apporteur : un sous-entrepositaire saisi est enregistré', async () => {
    const { service, repository } = await preparer();
    const cree = await service.create({ ...saisie, CODE_SOUS_ENTREPOSITAIRE: 'SE-ESSAI-3' });
    expect(await repository.findOne(String(cree.IDSOUS_ENTREPOSITAIRES))).toMatchObject({ CODE_SOUS_ENTREPOSITAIRE: 'SE-ESSAI-3' });
  });

  it('[APP2-R50] la suppression demande « Supprimer ce sous entrepositaire ? » (409) et ne supprime rien sans Oui', async () => {
    const { service, repository } = await preparer();
    await expect(service.supprimer('100', false)).rejects.toMatchObject({ code: CODE_CONFIRMATION_REQUISE, message: 'Supprimer ce sous entrepositaire ?' });
    expect(await repository.findOne('100')).toBeDefined();
  });

  it('[APP2-R50] sur Oui, le sous-entrepositaire est supprimé ; une ligne inconnue est introuvable (404)', async () => {
    const { service, repository } = await preparer();
    await service.supprimer('100', true);
    expect(await repository.findOne('100')).toBeUndefined();
    await expect(service.supprimer('100', true)).rejects.toMatchObject({ category: 'not_found' });
  });
});

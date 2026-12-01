import { BusinessError } from '../../../core/errors/business-error';
import type { BonLivraison } from '../domain/bon-livraison';
import { MESSAGE_CHAMPS_OBLIGATOIRES } from '../domain/rules/controle-bon-livraison';
import { InMemoryBonLivraisonRepository } from '../infrastructure/persistence/bon-livraison.repository';
import { BonLivraisonService } from './bon-livraison.service';

const saisie: Partial<BonLivraison> = {
  CAMPAGNE: 2025,
  IDAPPORTEURS: 1,
  IDTRANSPORTEURS: 1,
  IDPRODUITS: 1,
  IDSITES_DISTILLERIES: 1,
  QUANTITE: 12.5,
  CODEPOSTAL: '99999',
  VILLE: 'Commune d’essai',
  NUM_ENVELOPPE: 100,
  DATE_ENVELOPPE: '2025-03-14',
};

async function preparer() {
  const repository = new InMemoryBonLivraisonRepository();
  await repository.create({ ...saisie, IDBON_LIVRAISON: 100 });
  await repository.create({ ...saisie, IDBON_LIVRAISON: 101, NUM_ENVELOPPE: 101, QUANTITE: 8 });
  return { repository, service: new BonLivraisonService(repository) };
}

describe('BonLivraisonService (Table_BON_LIVRAISON, Fiche_BON_LIVRAISON)', () => {
  it('Liste des bons de livraison : la liste renvoie les lignes de la base', async () => {
    const { service } = await preparer();
    expect((await service.list()).map((b) => b.IDBON_LIVRAISON)).toEqual([100, 101]);
  });

  it('Fiche bon de livraison : une saisie valide est enregistrée', async () => {
    const { service, repository } = await preparer();
    const cree = await service.create({ ...saisie, NUM_ENVELOPPE: 102 });
    expect(await repository.findOne(String(cree.IDBON_LIVRAISON))).toMatchObject({ NUM_ENVELOPPE: 102, QUANTITE: 12.5 });
  });

  it('Controle_Fiche_Local l. 16 : la création sans numéro d’enveloppe est refusée, sans rien enregistrer', async () => {
    const { service, repository } = await preparer();
    await expect(service.create({ ...saisie, NUM_ENVELOPPE: 0 })).rejects.toThrow(
      new BusinessError('invalid', `${MESSAGE_CHAMPS_OBLIGATOIRES} Numéro d'enveloppe`),
    );
    expect(await repository.findAll()).toHaveLength(2);
  });

  it('Controle_Fiche_Local l. 18 : la création sans apporteur est refusée', async () => {
    const { service } = await preparer();
    await expect(service.create({ ...saisie, IDAPPORTEURS: undefined })).rejects.toThrow(`${MESSAGE_CHAMPS_OBLIGATOIRES} Apporteur`);
  });

  it('Controle_Fiche_Local l. 21 : la modification qui vide la commune de dépôt est refusée, le bon reste inchangé', async () => {
    const { service, repository } = await preparer();
    await expect(service.update('100', { VILLE: '' })).rejects.toThrow(`${MESSAGE_CHAMPS_OBLIGATOIRES} Commune de dépôt`);
    expect((await repository.findOne('100'))?.VILLE).toBe(saisie.VILLE);
  });

  it('Controle_Fiche_Local l. 22 : la modification d’une seule rubrique est contrôlée sur le bon complet et enregistrée', async () => {
    const { service } = await preparer();
    await expect(service.update('100', { QUANTITE: 20 })).resolves.toMatchObject({ QUANTITE: 20, NUM_ENVELOPPE: 100 });
    await expect(service.update('100', { QUANTITE: 0 })).rejects.toThrow(`${MESSAGE_CHAMPS_OBLIGATOIRES} Quantité`);
  });

  it('Supprimer : un bon de livraison est supprimé sans contrôle (aucun cas BON_LIVRAISON dans Controle_Avant_Modifications)', async () => {
    const { service, repository } = await preparer();
    await service.remove('101');
    expect(await repository.findOne('101')).toBeUndefined();
    await expect(service.remove('101')).rejects.toMatchObject({ category: 'not_found' });
  });
});

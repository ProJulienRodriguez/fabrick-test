import { BusinessError } from '../../../core/errors/business-error';
import { MESSAGE_CHAMPS_OBLIGATOIRES } from '../domain/rules/fiche-envoi';
import { InMemoryEmailingEnteteRepository } from '../infrastructure/persistence/emailing-entete.repository';
import { EmailingEnteteService } from './emailing-entete.service';

async function preparer() {
  const repository = new InMemoryEmailingEnteteRepository();
  await repository.create({ IDEMAILING_ENTETE: 100, DATE: '2026-11-02', LIBELLE: 'Relevé des apports', STATUTENVOI: 'Envoi réussi' });
  await repository.create({ IDEMAILING_ENTETE: 101, DATE: '2026-11-15', LIBELLE: 'Convocation', STATUTENVOI: '' });
  return { repository, service: new EmailingEnteteService(repository) };
}

describe('EmailingEnteteService (Liste des envois de courriels, Fiche envoi de courriel)', () => {
  it('Liste des envois de courriels : la liste renvoie les lignes de la base', async () => {
    const { service } = await preparer();
    expect((await service.list()).map((ligne) => ligne.IDEMAILING_ENTETE)).toEqual([100, 101]);
  });

  it('Liste des envois de courriels : la page triée par date décroissante', async () => {
    const { service } = await preparer();
    const page = await service.page({ page: 1, taille: 50, filtres: {}, tri: { propriete: 'DATE', sens: 'desc' } });
    expect(page.elements.map((ligne) => ligne.IDEMAILING_ENTETE)).toEqual([101, 100]);
    expect(page.total).toBe(2);
  });

  it('Fiche envoi de courriel : une saisie valide est enregistrée', async () => {
    const { service, repository } = await preparer();
    const cree = await service.create({ DATE: '2026-12-01', LIBELLE: 'Information producteur' });
    expect(await repository.findOne(String(cree.IDEMAILING_ENTETE))).toMatchObject({ LIBELLE: 'Information producteur' });
  });

  it('Controle_Fiche_Local : une fiche sans date est refusée avec le message d’origine, sans rien enregistrer', async () => {
    const { service, repository } = await preparer();
    await expect(service.create({ DATE: ' ', LIBELLE: 'Sans date' })).rejects.toThrow(new BusinessError('invalid', MESSAGE_CHAMPS_OBLIGATOIRES));
    expect(await repository.findAll()).toHaveLength(2);
  });

  it('Controle_Fiche_Local : en modification, la fiche complète est contrôlée (date enregistrée conservée)', async () => {
    const { service } = await preparer();
    await expect(service.update('100', { LIBELLE: 'Relevé modifié' })).resolves.toMatchObject({ DATE: '2026-11-02', LIBELLE: 'Relevé modifié' });
    await expect(service.update('100', { DATE: '' })).rejects.toThrow(MESSAGE_CHAMPS_OBLIGATOIRES);
  });

  // BDD.Controle_Avant_Modifications (docs/origine/procedures.md l. 42-144) ne refuse que PARTS_HISTORIQUE_MVT,
  // APPORT_TRANSFERT et PREFACTURES_ENTETES ; bDemandePassWord reste à Faux : pour EMAILING_ENTETE, il renvoie Vrai.
  it('[COU-R1] Controle_Avant_Modifications (nAction = 1, Nouveau) : la création d’un envoi de courriel n’est pas interrompue', async () => {
    const { service, repository } = await preparer();
    await expect(service.create({ DATE: '2026-12-01', LIBELLE: 'Nouvel envoi' })).resolves.toMatchObject({ LIBELLE: 'Nouvel envoi' });
    expect(await repository.findAll()).toHaveLength(3);
  });

  it('[COU-R5] Controle_Avant_Modifications (nAction = 3, Supprimer) : la suppression d’un envoi de courriel n’est pas interrompue', async () => {
    const { service, repository } = await preparer();
    await expect(service.remove('101')).resolves.toBeUndefined();
    expect((await repository.findAll()).map((ligne) => ligne.IDEMAILING_ENTETE)).toEqual([100]);
  });

  it('Supprimer : un envoi de courriel inconnu est introuvable, rien n’est supprimé', async () => {
    const { service, repository } = await preparer();
    await expect(service.remove('999')).rejects.toThrow(new BusinessError('not_found', 'EMAILING_ENTETE 999 introuvable'));
    expect(await repository.findAll()).toHaveLength(2);
  });

  it('une fiche inconnue est introuvable', async () => {
    const { service } = await preparer();
    await expect(service.update('999', { DATE: '2026-12-01' })).rejects.toThrow(new BusinessError('not_found', 'EMAILING_ENTETE 999 introuvable'));
  });
});

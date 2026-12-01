import { CODE_CONFIRMATION_REQUISE } from '../../../core/confirmation';
import { InMemorySysParametresAffichagesRepository } from '../infrastructure/persistence/sys-parametres-affichages.repository';
import { InMemorySysParametresAffichagesDefautRepository } from '../infrastructure/persistence/sys-parametres-affichages-defaut.repository';
import { SysParametresAffichagesDefautService } from './sys-parametres-affichages-defaut.service';

async function preparer() {
  const affichages = new InMemorySysParametresAffichagesRepository();
  const defauts = new InMemorySysParametresAffichagesDefautRepository();
  await affichages.create({ IDParametres_Affichages: 100, Code_Parametres_Affichages: 'Standard', TableHF_Lie: 'APPORTEURS', Utilisateurs: 'TOUS' });
  await affichages.create({ IDParametres_Affichages: 101, Code_Parametres_Affichages: 'Par ville', TableHF_Lie: 'APPORTEURS', Utilisateurs: 'utilisateur.a' });
  await affichages.create({ IDParametres_Affichages: 105, Code_Parametres_Affichages: 'Apports du jour', TableHF_Lie: 'APPORTS', Utilisateurs: 'TOUS' });
  await defauts.create({ IDParametres_Affichages_Defaut: 100, IDParametres_Affichages: 101, Utilisateurs: 'utilisateur.a' });
  await defauts.create({ IDParametres_Affichages_Defaut: 101, IDParametres_Affichages: 105, Utilisateurs: 'utilisateur.a' });
  await defauts.create({ IDParametres_Affichages_Defaut: 102, IDParametres_Affichages: 101, Utilisateurs: 'utilisateur.b' });
  return { affichages, defauts, service: new SysParametresAffichagesDefautService(defauts, affichages) };
}

describe('SysParametresAffichagesDefautService (écran Affichage › Définit par défaut)', () => {
  it('liste les affichages par défaut enregistrés', async () => {
    const { service } = await preparer();
    expect(await service.list()).toHaveLength(3);
  });

  it('[COM-R316] demande la confirmation d’origine avant l’affectation par défaut, sans rien enregistrer', async () => {
    const { service, defauts } = await preparer();
    await expect(service.definirParDefaut('100', { login: 'utilisateur.a' })).rejects.toMatchObject({
      code: CODE_CONFIRMATION_REQUISE,
      message: "Confirmez vous l'affectation de l'affichage Standard comme affichage par défaut ?",
    });
    expect(await defauts.findAll()).toHaveLength(3);
  });

  it('[COM-R316] après confirmation, remplace l’affichage par défaut de l’utilisateur sur la même liste seulement', async () => {
    const { service, defauts } = await preparer();
    const cree = await service.definirParDefaut('100', { confirme: true, login: 'utilisateur.a' });
    expect(cree).toMatchObject({ IDParametres_Affichages: 100, Utilisateurs: 'utilisateur.a' });
    const restants = (await defauts.findAll()).map((d) => [d.IDParametres_Affichages, d.Utilisateurs]);
    expect(restants).toEqual(
      expect.arrayContaining([
        [105, 'utilisateur.a'],
        [101, 'utilisateur.b'],
        [100, 'utilisateur.a'],
      ]),
    );
    expect(restants).toHaveLength(3);
  });

  it('[COM-R319] demande la confirmation d’origine avant de retirer l’affichage par défaut', async () => {
    const { service, defauts } = await preparer();
    await expect(service.retirerParDefaut('100', {})).rejects.toMatchObject({
      code: CODE_CONFIRMATION_REQUISE,
      message: "Confirmez vous la suppression de l'affichage Par ville comme affichage par défaut ?",
    });
    expect(await defauts.findOne('100')).toBeDefined();
    await service.retirerParDefaut('100', { confirme: true });
    expect(await defauts.findOne('100')).toBeUndefined();
  });

  it('[COM-R317] [COM-R318] une erreur pendant l’affectation par défaut interrompt le traitement sans aucune écriture', async () => {
    const { service, affichages, defauts } = await preparer();
    jest.spyOn(affichages, 'findAll').mockRejectedValueOnce(new Error('panne du dépôt'));
    const ecritures = [jest.spyOn(defauts, 'create'), jest.spyOn(defauts, 'update'), jest.spyOn(defauts, 'remove')];
    await expect(service.definirParDefaut('100', { confirme: true, login: 'utilisateur.a' })).rejects.toThrow('panne du dépôt');
    for (const ecriture of ecritures) expect(ecriture).not.toHaveBeenCalled();
    expect(await defauts.findAll()).toHaveLength(3);
  });

  it('[COM-R317] [COM-R318] une erreur au retrait de l’ancien affichage par défaut interrompt l’affectation (aucune création)', async () => {
    const { service, defauts } = await preparer();
    jest.spyOn(defauts, 'remove').mockRejectedValueOnce(new Error('panne du dépôt'));
    const creation = jest.spyOn(defauts, 'create');
    await expect(service.definirParDefaut('100', { confirme: true, login: 'utilisateur.a' })).rejects.toThrow('panne du dépôt');
    expect(creation).not.toHaveBeenCalled();
    expect(await defauts.findOne('100')).toBeDefined();
  });

  it('[COM-R317] [COM-R318] une erreur pendant le retrait de l’affichage par défaut interrompt le traitement sans aucune écriture', async () => {
    const { service, affichages, defauts } = await preparer();
    jest.spyOn(affichages, 'findOne').mockRejectedValueOnce(new Error('panne du dépôt'));
    const ecritures = [jest.spyOn(defauts, 'create'), jest.spyOn(defauts, 'update'), jest.spyOn(defauts, 'remove')];
    await expect(service.retirerParDefaut('100', { confirme: true })).rejects.toThrow('panne du dépôt');
    for (const ecriture of ecritures) expect(ecriture).not.toHaveBeenCalled();
    expect(await defauts.findOne('100')).toBeDefined();
  });

  it('signale un affichage introuvable à l’affectation', async () => {
    const { service } = await preparer();
    await expect(service.definirParDefaut('999', { confirme: true })).rejects.toMatchObject({ category: 'not_found' });
  });
});

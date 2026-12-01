import { BusinessError } from '../../../core/errors/business-error';
import { CODE_CONFIRMATION_REQUISE } from '../../../core/confirmation';
import { InMemorySysParametresAffichagesRepository } from '../infrastructure/persistence/sys-parametres-affichages.repository';
import { InMemorySysParametresAffichagesDefautRepository } from '../infrastructure/persistence/sys-parametres-affichages-defaut.repository';
import { ValidationFiltrePort } from './ports/validation-filtre.port';
import { SysParametresAffichagesService } from './sys-parametres-affichages.service';

async function preparer() {
  const affichages = new InMemorySysParametresAffichagesRepository();
  const defauts = new InMemorySysParametresAffichagesDefautRepository();
  const base = { TableHF_Lie: 'APPORTEURS', Tris: '', Coeff_Hauteur_Ligne: 0, Couleurs: '', Filtre: '' };
  await affichages.create({ ...base, IDParametres_Affichages: 100, Code_Parametres_Affichages: 'Standard', Utilisateurs: 'TOUS', Colonnes: 'RAISON_SOCIALE[1]200', Regroupement: '' });
  await affichages.create({ ...base, IDParametres_Affichages: 101, Code_Parametres_Affichages: 'Par ville', Utilisateurs: 'TOUS', Colonnes: 'VILLE[1]120', Regroupement: 'VILLE[1]RAISON_SOCIALE' });
  await affichages.create({ ...base, IDParametres_Affichages: 102, Code_Parametres_Affichages: 'Détail', Utilisateurs: 'TOUS', Colonnes: 'VILLE[1]120', Regroupement: '' });
  await affichages.create({ ...base, IDParametres_Affichages: 103, Code_Parametres_Affichages: 'Avec détail', Utilisateurs: 'TOUS', Colonnes: 'VILLE[1]120', Regroupement: '102' });
  await affichages.create({ ...base, IDParametres_Affichages: 104, Code_Parametres_Affichages: 'Ancien', Utilisateurs: '<AUCUN>', Colonnes: 'VILLE[1]120', Regroupement: '' });
  await defauts.create({ IDParametres_Affichages_Defaut: 100, IDParametres_Affichages: 101, Utilisateurs: 'utilisateur.b' });
  await defauts.create({ IDParametres_Affichages_Defaut: 101, IDParametres_Affichages: 104, Utilisateurs: 'utilisateur.a' });
  const validationFiltre = new ValidationFiltreSimulee();
  return { affichages, defauts, validationFiltre, service: new SysParametresAffichagesService(affichages, defauts, validationFiltre) };
}

/** Port simulé du test HFiltre ([COM-R325]) : la réponse est fixée par le test, les appels sont relevés. */
class ValidationFiltreSimulee extends ValidationFiltrePort {
  reponse = true;
  readonly appels: [string, string][] = [];

  estValide(tableLiee: string, filtre: string): Promise<boolean> {
    this.appels.push([tableLiee, filtre]);
    return Promise.resolve(this.reponse);
  }
}

function espionnerEcritures(affichages: InMemorySysParametresAffichagesRepository, defauts: InMemorySysParametresAffichagesDefautRepository) {
  return [
    jest.spyOn(affichages, 'create'),
    jest.spyOn(affichages, 'update'),
    jest.spyOn(affichages, 'remove'),
    jest.spyOn(defauts, 'create'),
    jest.spyOn(defauts, 'update'),
    jest.spyOn(defauts, 'remove'),
  ];
}

describe('SysParametresAffichagesService (écran Affichage)', () => {
  it('liste les affichages enregistrés', async () => {
    const { service } = await preparer();
    expect((await service.list()).map((a) => a.Code_Parametres_Affichages)).toEqual(['Standard', 'Par ville', 'Détail', 'Avec détail', 'Ancien']);
  });

  it('enregistre une saisie valide des champs affichés', async () => {
    const { service, affichages } = await preparer();
    await service.enregistrerChamps('100', 'RAISON_SOCIALE[1]200|VILLE[0]0');
    expect((await affichages.findOne('100'))?.Colonnes).toBe('RAISON_SOCIALE[1]200|VILLE[0]0');
  });

  it('[COM-R323] refuse l’enregistrement d’un affichage sans champ affiché, sans rien modifier', async () => {
    const { service, affichages } = await preparer();
    await expect(service.enregistrerChamps('100', 'RAISON_SOCIALE[0]0')).rejects.toThrow(
      new BusinessError('invalid', 'Aucuns champs sélectionnés en affichage.\nOpération annulée.'),
    );
    expect((await affichages.findOne('100'))?.Colonnes).toBe('RAISON_SOCIALE[1]200');
  });

  it('[COM-R324] enregistre les couleurs d’une grille non vide, composées des lignes complètes', async () => {
    const { service, affichages } = await preparer();
    await service.enregistrerCouleurs('100', [
      { Champs: 'VILLE', Criteres: 2, Valeurs: 'Lyon', Textes: 255, Lignes: 0 },
      { Champs: 'VILLE', Criteres: 1, Valeurs: '', Textes: 0, Lignes: 0 },
    ]);
    expect((await affichages.findOne('100'))?.Couleurs).toBe('VILLE[2][Lyon][255]-1');
  });

  it('[COM-R324] refuse l’enregistrement des couleurs d’une grille vide, sans rien modifier', async () => {
    const { service, affichages } = await preparer();
    await affichages.update('100', { Couleurs: 'NOM[2][A][1]1' });
    await expect(service.enregistrerCouleurs('100', [])).rejects.toThrow(
      new BusinessError('invalid', 'Aucuns champs sélectionnés.\nOpération annulée.'),
    );
    expect((await affichages.findOne('100'))?.Couleurs).toBe('NOM[2][A][1]1');
  });

  it('[COM-R325] refuse un filtre que le test du filtre juge invalide, sans rien modifier', async () => {
    const { service, affichages, validationFiltre } = await preparer();
    validationFiltre.reponse = false;
    await expect(service.enregistrerFiltre('100', [{ Champs: 'VILLE', Conditions: 0, Criteres: 2, Valeurs: 'Lyon' }])).rejects.toThrow(
      new BusinessError('invalid', 'Le filtre généré est invalide.\nOpération annulée'),
    );
    expect(validationFiltre.appels).toEqual([['APPORTEURS', '0[VILLE][2]Lyon']]);
    expect((await affichages.findOne('100'))?.Filtre).toBe('');
  });

  it('[COM-R325] enregistre un filtre jugé valide', async () => {
    const { service, affichages } = await preparer();
    await service.enregistrerFiltre('100', [{ Champs: 'VILLE', Conditions: 0, Criteres: 2, Valeurs: 'Lyon' }]);
    expect((await affichages.findOne('100'))?.Filtre).toBe('0[VILLE][2]Lyon');
  });

  it('[COM-R325] enregistre un filtre vide (critères <AUCUN>) sans le tester', async () => {
    const { service, affichages, validationFiltre } = await preparer();
    await affichages.update('100', { Filtre: '0[VILLE][2]Lyon' });
    validationFiltre.reponse = false;
    await service.enregistrerFiltre('100', [{ Champs: 'VILLE', Conditions: 0, Criteres: 1, Valeurs: '' }]);
    expect(validationFiltre.appels).toEqual([]);
    expect((await affichages.findOne('100'))?.Filtre).toBe('');
  });

  it('[COM-R317] [COM-R318] une erreur pendant les contrôles interrompt la suppression sans aucune écriture', async () => {
    const { service, affichages, defauts } = await preparer();
    jest.spyOn(defauts, 'findAll').mockRejectedValueOnce(new Error('panne du dépôt'));
    const ecritures = espionnerEcritures(affichages, defauts);
    await expect(service.supprimer('104', { confirme: true, login: 'utilisateur.a' })).rejects.toThrow('panne du dépôt');
    for (const ecriture of ecritures) expect(ecriture).not.toHaveBeenCalled();
    expect(await affichages.findOne('104')).toBeDefined();
    expect(await defauts.findOne('101')).toBeDefined();
  });

  it('[COM-R317] [COM-R318] une erreur au retrait de l’affectation par défaut interrompt la suppression de l’affichage', async () => {
    const { service, affichages, defauts } = await preparer();
    jest.spyOn(defauts, 'remove').mockRejectedValueOnce(new Error('panne du dépôt'));
    const retraitAffichage = jest.spyOn(affichages, 'remove');
    await expect(service.supprimer('104', { confirme: true, login: 'utilisateur.a' })).rejects.toThrow('panne du dépôt');
    expect(retraitAffichage).not.toHaveBeenCalled();
    expect(await affichages.findOne('104')).toBeDefined();
  });

  it('[COM-R326] refuse un regroupement par champ sans option, et enregistre une sous grille', async () => {
    const { service, affichages } = await preparer();
    await expect(service.enregistrerRegroupement('100', 'VILLE[0]RAISON_SOCIALE')).rejects.toThrow("L'option de regroupement n'a pas été saisi.");
    expect((await affichages.findOne('100'))?.Regroupement).toBe('');
    await service.enregistrerRegroupement('100', '102');
    expect((await affichages.findOne('100'))?.Regroupement).toBe('102');
  });

  it('demande la confirmation d’origine avant de supprimer un affichage', async () => {
    const { service, affichages } = await preparer();
    await expect(service.supprimer('104', { login: 'utilisateur.a' })).rejects.toMatchObject({
      code: CODE_CONFIRMATION_REQUISE,
      message: "Confirmez vous la suppression de l'affichage Ancien ?",
    });
    expect(await affichages.findOne('104')).toBeDefined();
  });

  it('[COM-R327] refuse la suppression d’un affichage défini par défaut pour un autre utilisateur', async () => {
    const { service, affichages } = await preparer();
    await expect(service.supprimer('101', { confirme: true, login: 'utilisateur.a' })).rejects.toThrow(
      new BusinessError('invalid', "L'affichage : Par ville est définit par défaut pour l'utilisateur : utilisateur.b\nOpération annulée"),
    );
    await expect(service.remove('101')).rejects.toThrow("est définit par défaut pour l'utilisateur : utilisateur.b");
    expect(await affichages.findOne('101')).toBeDefined();
  });

  it('[COM-R328] refuse la suppression d’un affichage utilisé comme sous grille', async () => {
    const { service, affichages } = await preparer();
    await expect(service.supprimer('102', { confirme: true, login: 'utilisateur.a' })).rejects.toThrow(
      "L'affichage : Détail est définit comme sous grille dans l'affichage : Avec détail\nOpération annulée",
    );
    await expect(service.remove('102')).rejects.toThrow('est définit comme sous grille');
    expect(await affichages.findOne('102')).toBeDefined();
  });

  it('[COM-R327] supprime, après confirmation, un affichage par défaut pour l’utilisateur lui-même, avec son affectation', async () => {
    const { service, affichages, defauts } = await preparer();
    await service.supprimer('104', { confirme: true, login: 'utilisateur.a' });
    expect(await affichages.findOne('104')).toBeUndefined();
    expect(await defauts.findOne('101')).toBeUndefined();
  });

  it('signale un affichage introuvable', async () => {
    const { service } = await preparer();
    await expect(service.supprimer('999', { confirme: true })).rejects.toMatchObject({ category: 'not_found' });
  });
});

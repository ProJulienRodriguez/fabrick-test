import { CODE_CONFIRMATION_REQUISE } from '../../../core/confirmation';
import { BusinessError } from '../../../core/errors/business-error';
import type { Cccavet4 } from '../domain/cccavet4';
import {
  MESSAGE_CHAMPS_OBLIGATOIRES,
  QUESTION_BIC_INCOMPLET,
  QUESTION_CLE_IBAN,
  QUESTION_IBAN_INCOMPLET,
  questionCleRib,
} from '../domain/rules/controle-fiche-rib';
import { InMemoryCccavet4Repository } from '../infrastructure/persistence/cccavet4.repository';
import { Cccavet4Service } from './cccavet4.service';

// Coordonnées fictives (code banque 99999 inexistant), cohérentes entre elles.
const saisie: Partial<Cccavet4> = {
  IDAPPORTEURS: 1,
  T4RIBTITU: 'Titulaire fictif',
  T4RIBNO: '01',
  T4RIBNOMBANQ: 'Banque fictive',
  T4RIBADRBANQ: 'Adresse masquée',
  T4IBANCodePays: 'FR',
  T4IBANCle: '76',
  T4IBANBBAN: '99999000010000000000115',
  T4RIBBANQ: '99999',
  T4RIBGUI: '00001',
  T4RIBCPTE: '00000000001',
  T4RIBCLE: '15',
  T4BICCodeBANQ: 'ESSA',
  T4BICCodeIsoPays: 'FR',
  T4BICLocalisation: 'PP',
  T4BICBranchCode: '',
  AdresseSpecifique: false,
};

async function preparer() {
  const repository = new InMemoryCccavet4Repository();
  await repository.create({ ...saisie, IDCCCAVET4: 100 });
  await repository.create({ ...saisie, IDCCCAVET4: 101, IDAPPORTEURS: 2, T4RIBNO: '02' });
  return { repository, service: new Cccavet4Service(repository) };
}

describe('Cccavet4Service (Table_CCCAVET4, Fiche_CCCAVET4)', () => {
  it('Liste des RIB/IBAN : la liste renvoie les lignes de la base', async () => {
    const { service } = await preparer();
    expect((await service.list()).map((r) => r.IDCCCAVET4)).toEqual([100, 101]);
  });

  it('Fiche apporteur, onglet IBAN : la liste filtrée par apporteur ne renvoie que ses IBAN', async () => {
    const { service } = await preparer();
    const page = await service.page({ page: 1, taille: 50, filtres: { IDAPPORTEURS: '2' } });
    expect(page.elements.map((r) => r.IDCCCAVET4)).toEqual([101]);
    expect(page.total).toBe(1);
  });

  it('Fiche RIB/IBAN : une saisie valide est enregistrée sans question', async () => {
    const { service, repository } = await preparer();
    const cree = await service.creer({ ...saisie, T4RIBNO: '03' }, false);
    expect(await repository.findOne(String(cree.IDCCCAVET4))).toMatchObject({ T4RIBNO: '03', T4IBANCle: '76' });
  });

  it('Controle_Fiche_Local l. 26 : la création sans apporteur est refusée avec le message d’origine, sans rien enregistrer', async () => {
    const { service, repository } = await preparer();
    await expect(service.creer({ ...saisie, IDAPPORTEURS: 0 }, true)).rejects.toThrow(new BusinessError('invalid', MESSAGE_CHAMPS_OBLIGATOIRES));
    expect(await repository.findAll()).toHaveLength(2);
  });

  it('Controle_Fiche_Local l. 28 à 30 : une adresse spécifique sans ville est refusée', async () => {
    const { service } = await preparer();
    await expect(service.creer({ ...saisie, AdresseSpecifique: true, IDPAYS: 1, CodePostal: '99999', Ville: '' }, true)).rejects.toThrow(
      MESSAGE_CHAMPS_OBLIGATOIRES,
    );
  });

  it('Controle_Fiche_Local l. 28 à 30 : une adresse spécifique complète est enregistrée et relue (pays, ville, code postal)', async () => {
    const { service } = await preparer();
    const adresse = { AdresseSpecifique: true, IDPAYS: 1, Ville: 'Commune d’essai', CodePostal: '99999' };
    const cree = await service.creer({ ...saisie, ...adresse, T4RIBNO: '05' }, false);
    await expect(service.get(String(cree.IDCCCAVET4))).resolves.toMatchObject(adresse);
  });

  it('Controle_Fiche_Local l. 102 : une clé R.I.B. erronée demande confirmation (409), puis est enregistrée sur « Valider »', async () => {
    const { service, repository } = await preparer();
    const fiche = { ...saisie, T4RIBNO: '04', T4RIBCLE: '16' };
    await expect(service.creer(fiche, false)).rejects.toMatchObject({ code: CODE_CONFIRMATION_REQUISE, message: questionCleRib('16', '15') });
    expect(await repository.findAll()).toHaveLength(2);
    await expect(service.creer(fiche, true)).resolves.toMatchObject({ T4RIBCLE: '16' });
  });

  it('Controle_Fiche_Local l. 118 : un IBAN incomplet demande confirmation à la création depuis la fiche', async () => {
    const { service } = await preparer();
    await expect(service.creer({ ...saisie, T4IBANCle: '' }, false)).rejects.toMatchObject({ category: 'conflict', message: QUESTION_IBAN_INCOMPLET });
  });

  it('Controle_Fiche_Local l. 131 : en modification, une clé d’IBAN incorrecte demande confirmation sur la fiche complète', async () => {
    const { service, repository } = await preparer();
    await expect(service.modifier('100', { T4IBANCle: '00' }, false)).rejects.toMatchObject({ code: CODE_CONFIRMATION_REQUISE, message: QUESTION_CLE_IBAN });
    expect((await repository.findOne('100'))?.T4IBANCle).toBe('76');
    await expect(service.modifier('100', { T4IBANCle: '00' }, true)).resolves.toMatchObject({ T4IBANCle: '00', T4RIBTITU: 'Titulaire fictif' });
  });

  it('Controle_Fiche_Local l. 150 : un BIC incomplet est signalé par controler, après les autres questions', async () => {
    const { service } = await preparer();
    expect(service.controler({ ...saisie, T4IBANCle: '00', T4BICBranchCode: 'X' })).toEqual([QUESTION_CLE_IBAN, QUESTION_BIC_INCOMPLET]);
    expect(service.controler(saisie)).toEqual([]);
  });

  it('Controle_Fiche_Local : controler refuse une fiche sans apporteur (400) avant toute question', async () => {
    const { service } = await preparer();
    expect(() => service.controler({ ...saisie, IDAPPORTEURS: undefined })).toThrow(MESSAGE_CHAMPS_OBLIGATOIRES);
  });

  it('Modification d’une fiche inconnue : introuvable (404)', async () => {
    const { service } = await preparer();
    await expect(service.modifier('999', saisie, true)).rejects.toMatchObject({ category: 'not_found' });
  });

  it('MAJ_rib / Donne_Cle_BBAN / clé R.I.B. : calculs exposés par le service sans écran FEN_infos', async () => {
    const { service } = await preparer();
    expect(service.ribDuBban('FR', '99999000010000000000115')).toEqual({ T4RIBBANQ: '99999', T4RIBGUI: '00001', T4RIBCPTE: '00000000001', T4RIBCLE: '15' });
    expect(service.ribDuBban('DE', '99999000010000000000115').T4RIBBANQ).toBe('');
    expect(service.cleBban('FR', '99999000010000000000115')).toBe('76');
    expect(service.cleRib('99999', '00001', '00000000001')).toBe('15');
  });

  it('[APP2-R41] la suppression d’un IBAN demande « Supprimer cet IBAN ? » (409) et ne supprime rien sans Oui', async () => {
    const { service, repository } = await preparer();
    await expect(service.supprimer('101', false)).rejects.toMatchObject({ code: CODE_CONFIRMATION_REQUISE, message: 'Supprimer cet IBAN ?' });
    expect(await repository.findOne('101')).toBeDefined();
  });

  it('[APP2-R41] sur Oui, l’IBAN est supprimé ; un IBAN inconnu est introuvable (404) avant toute question', async () => {
    const { service, repository } = await preparer();
    await service.supprimer('101', true);
    expect(await repository.findOne('101')).toBeUndefined();
    await expect(service.supprimer('101', false)).rejects.toMatchObject({ category: 'not_found' });
  });
});

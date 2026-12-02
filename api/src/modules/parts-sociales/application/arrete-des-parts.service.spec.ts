import { CODE_CONFIRMATION_REQUISE } from '../../../core/confirmation';
import { TransactionEnMemoire } from '../../../core/persistence/unite-de-travail';
import { ParametresEnMemoire, type DefinitionParametre } from '../../../core/socle/ports-du-socle';
import { ecrireParametre } from '../../socle/public/ecriture-parametre';
import { InMemoryPartsHistoriqueMvtRepository } from '../infrastructure/persistence/parts-historique-mvt.repository';
import { ArreteDesPartsService } from './arrete-des-parts.service';
import { CLEF_DATE_DERNIER_ARRETE, FAMILLE_PARTS, lireParametre } from './lecture-parametre';

async function preparer(parametres = new ParametresEnMemoire([[FAMILLE_PARTS, CLEF_DATE_DERNIER_ARRETE, '']])) {
  const repository = new InMemoryPartsHistoriqueMvtRepository();
  await repository.create({ IDPARTS_HISTORIQUE: 100, NUM_ORDRE: '000000101', DATE_MVT: '2025-03-31', MOUVEMENT_VALIDE: true });
  await repository.create({ IDPARTS_HISTORIQUE: 101, NUM_ORDRE: '000000111', DATE_MVT: '2025-09-30', MOUVEMENT_VALIDE: false });
  await repository.create({ IDPARTS_HISTORIQUE: 102, NUM_ORDRE: '000000122', DATE_MVT: '2025-08-15', MOUVEMENT_VALIDE: false });
  await repository.create({ IDPARTS_HISTORIQUE: 103, NUM_ORDRE: '000000131', DATE_MVT: '2025-10-01', MOUVEMENT_VALIDE: false });
  return { repository, parametres, service: new ArreteDesPartsService(repository, parametres, new TransactionEnMemoire()) };
}

const valides = async (repository: InMemoryPartsHistoriqueMvtRepository): Promise<unknown[]> =>
  (await repository.findAll()).filter((m) => m.MOUVEMENT_VALIDE === true).map((m) => m.IDPARTS_HISTORIQUE);

describe('ArreteDesPartsService (Écran principal › Arrêté des parts sociales)', () => {
  it('[COM-R237] sans confirmation, la question d’origine est renvoyée et rien n’est validé', async () => {
    const { service, repository } = await preparer();
    await expect(service.arreter({ date: '2025-09-30', confirme: false, confirmeAnterieur: false })).rejects.toMatchObject({
      code: CODE_CONFIRMATION_REQUISE,
      message: "Confirmez-vous l'arrêté des mouvements de parts sociales en date du : 30/09/2025 (Mardi 30 Septembre 2025) ?",
    });
    expect(await valides(repository)).toEqual([100]);
  });

  it('[COM-R237] confirmé : les mouvements datés au plus tard du jour choisi sont validés et la date est écrite', async () => {
    const { service, repository, parametres } = await preparer();
    await expect(service.arreter({ date: '2025-09-30', confirme: true, confirmeAnterieur: false })).resolves.toEqual({ mouvementsValides: 2 });
    expect(await valides(repository)).toEqual([100, 101, 102]);
    expect(parametres.ecritures).toEqual([{ famille: 'Parts[Préférences]', clef: 'DateDernierArrete', valeur: '20250930' }]);
  });

  it('[COM-R238] un dernier arrêté postérieur demande une seconde confirmation, sans rien valider', async () => {
    const { service, repository } = await preparer(new ParametresEnMemoire([[FAMILLE_PARTS, CLEF_DATE_DERNIER_ARRETE, '20251231']]));
    await expect(service.arreter({ date: '2025-09-30', confirme: true, confirmeAnterieur: false })).rejects.toMatchObject({
      code: CODE_CONFIRMATION_REQUISE,
      message: expect.stringContaining('Le dernier arrété des parts en date du : 31/12/2025 est postérieur à la date selectionnée.'),
    });
    expect(await valides(repository)).toEqual([100]);
  });

  it('[COM-R238] confirmé (DEC-41), l’arrêté antérieur valide sans rien dévalider', async () => {
    const { service, repository } = await preparer(new ParametresEnMemoire([[FAMILLE_PARTS, CLEF_DATE_DERNIER_ARRETE, '20251231']]));
    await expect(service.arreter({ date: '2025-06-30', confirme: true, confirmeAnterieur: true })).resolves.toEqual({ mouvementsValides: 0 });
    expect(await valides(repository)).toEqual([100]);
  });

  it('[COM-R135] une écriture de la date refusée par ses contrôles annule toute la validation', async () => {
    const definition: DefinitionParametre = { titre: 'Date du dernier arrêté', typeDeValeur: 'N', nombreDecimale: 0, borneMin: '', borneMax: '1' };
    const parametres = new ParametresEnMemoire([], [], [[FAMILLE_PARTS, CLEF_DATE_DERNIER_ARRETE, definition]]);
    const { service, repository } = await preparer(parametres);
    await expect(service.arreter({ date: '2025-09-30', confirme: true, confirmeAnterieur: true })).rejects.toThrow(
      'Le paramètre Date du dernier arrêté a comme borne maximum : 1',
    );
    expect(await valides(repository)).toEqual([100]);
  });

  it('[COM-R111] l’arrêté porte sur tous les apporteurs (écran de sélection inconnu) ; un mouvement postérieur reste non validé', async () => {
    const { service, repository } = await preparer();
    await repository.create({ IDPARTS_HISTORIQUE: 104, NUM_ORDRE: '000000141', IDAPPORTEURS: 101, DATE_MVT: '2025-09-01', MOUVEMENT_VALIDE: false });
    await repository.create({ IDPARTS_HISTORIQUE: 105, NUM_ORDRE: '000000151', IDAPPORTEURS: 102, DATE_MVT: '2025-09-30', MOUVEMENT_VALIDE: false });
    await repository.create({ IDPARTS_HISTORIQUE: 106, NUM_ORDRE: '000000161', IDAPPORTEURS: 102, DATE_MVT: '2025-10-01', MOUVEMENT_VALIDE: false });
    await expect(service.arreter({ date: '2025-09-30', confirme: true, confirmeAnterieur: true })).resolves.toEqual({ mouvementsValides: 4 });
    expect(await valides(repository)).toEqual([100, 101, 102, 104, 105]);
  });

  it('[COM-R127] l’écriture de la date passe le contrôle de la famille Parts[Préférences] ; une famille vide est refusée', async () => {
    const { service, parametres } = await preparer();
    await service.arreter({ date: '2025-09-30', confirme: true, confirmeAnterieur: true });
    expect(parametres.ecritures.map((e) => e.famille)).toEqual(['Parts[Préférences]']);
    await expect(ecrireParametre(parametres, '', CLEF_DATE_DERNIER_ARRETE, '20250930')).rejects.toThrow(
      'Famille :  Clé : DateDernierArrete La famille doit être compris entre 0 et 50 caractéres',
    );
    expect(parametres.ecritures).toHaveLength(1);
  });

  it('[COM-R128] l’écriture de la date passe le contrôle de la clé DateDernierArrete ; une clé vide est refusée', async () => {
    const { service, parametres } = await preparer();
    await service.arreter({ date: '2025-09-30', confirme: true, confirmeAnterieur: true });
    expect(parametres.ecritures.map((e) => e.clef)).toEqual(['DateDernierArrete']);
    await expect(ecrireParametre(parametres, FAMILLE_PARTS, '', '20250930')).rejects.toThrow(
      'Famille : Parts[Préférences] Clé :  La clé doit être compris entre 0 et 50 caractéres',
    );
    expect(parametres.ecritures).toHaveLength(1);
  });

  it('[COM-R136] paramètre de type date : la date de l’arrêté (AAAAMMJJ) est acceptée, une date invalide est refusée', async () => {
    const definition: DefinitionParametre = { titre: 'Date du dernier arrêté', typeDeValeur: 'D', nombreDecimale: 0, borneMin: '', borneMax: '' };
    const parametres = new ParametresEnMemoire([], [], [[FAMILLE_PARTS, CLEF_DATE_DERNIER_ARRETE, definition]]);
    const { service, repository } = await preparer(parametres);
    await expect(service.arreter({ date: '2025-09-30', confirme: true, confirmeAnterieur: true })).resolves.toEqual({ mouvementsValides: 2 });
    expect(parametres.ecritures).toEqual([{ famille: 'Parts[Préférences]', clef: 'DateDernierArrete', valeur: '20250930' }]);
    await expect(ecrireParametre(parametres, FAMILLE_PARTS, CLEF_DATE_DERNIER_ARRETE, '20250231')).rejects.toThrow(
      'Le paramètre Date du dernier arrêté doit être une date',
    );
    expect(parametres.ecritures).toHaveLength(1);
    expect(await valides(repository)).toEqual([100, 101, 102]);
  });

  it('[COM-R5] [COM-R7] la date du dernier arrêté non définie dans les paramètres est refusée', async () => {
    const { service } = await preparer(new ParametresEnMemoire());
    await expect(service.arreter({ date: '2025-09-30', confirme: true, confirmeAnterieur: true })).rejects.toThrow(
      "Le paramètre Parts[Préférences] DateDernierArrete n'est pas défini comme un paramètre valide",
    );
  });

  it('[COM-R3] [COM-R4] une famille ou une clé vide est refusée par Parametre_Lit', async () => {
    const parametres = new ParametresEnMemoire();
    await expect(lireParametre(parametres, '', 'Clef')).rejects.toThrow('La famille doit être compris entre 0 et 50 caractéres');
    await expect(lireParametre(parametres, 'Famille', '')).rejects.toThrow('La clé doit être compris entre 0 et 50 caractéres');
  });
});

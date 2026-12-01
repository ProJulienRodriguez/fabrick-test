import { BusinessError } from '../../../core/errors/business-error';
import { TransactionEnMemoire } from '../../../core/persistence/unite-de-travail';
import { ParametresEnMemoire } from '../../../core/socle/ports-du-socle';
import { type OperationDrm, TYPE_OPERATION_DRM as T, TYPE_REGIE } from '../domain/rules/generation-drm';
import { ligneEssai, operationEssai, PRODUIT_ESSAI } from '../domain/rules/generation-drm.fixtures';
import {
  ActualisationOperationsDrmEnMemoire,
  ActualisationOperationsDrmNonBranchee,
  CompteursMensuelsDrmSurDepot,
  LecturesDrmEnMemoire,
  MESSAGE_ACTUALISATION_DRM_NON_BRANCHEE,
  StockAuDrmEnMemoire,
} from '../infrastructure/persistence/donnees-drm.adapter';
import { InMemoryDrmCompteursAlcoolMensuelRepository } from '../infrastructure/persistence/drm-compteurs-alcool-mensuel.repository';
import { ReferentielsLusEnMemoire } from '../infrastructure/persistence/referentiels-lus.adapter';
import { DrmCompteursAlcoolMensuelService } from './drm-compteurs-alcool-mensuel.service';
import { GenerationDrmService } from './generation-drm.service';

/** Opérations d'essai du site 100 : stock de 10 en février, achat et vente en mars, achat en avril. */
const OPERATIONS: OperationDrm[] = [
  operationEssai(1, '2025-02-10T08:00:00', T.Achat, [ligneEssai({ QTE_ENTREE: 10 })]),
  operationEssai(2, '2025-02-28T23:59:59', T.Achat, [ligneEssai({ QTE_ENTREE: 1 })]),
  operationEssai(3, '2025-03-01T00:00:00', T.Achat, [ligneEssai({ QTE_ENTREE: 5 })], { IDCOMPTEURS_ALCOOL: 110, NUM_COMPTEUR: 'CPT-110', INDEX_VOLUME_APRES: 1500, INDEX_ALCOOL_APRES: 600 }),
  operationEssai(4, '2025-03-31T23:59:59', T.Vente, [ligneEssai({ PRODUIT_ENTREE: false, QTE_SORTIE: 4 })], { IDTYPE_SORTIE: 1, IDTYPE_REGIE: TYPE_REGIE.Dsae }),
  operationEssai(5, '2025-04-01T00:00:00', T.Achat, [ligneEssai({ QTE_ENTREE: 2 })]),
];

function monter(depot = '202502', actualisation: ActualisationOperationsDrmEnMemoire | ActualisationOperationsDrmNonBranchee = new ActualisationOperationsDrmEnMemoire()) {
  const repository = new InMemoryDrmCompteursAlcoolMensuelRepository();
  const parametres = new ParametresEnMemoire([['Dossier[Options]', 'DRMDEPOTAAAAMM', depot]]);
  const controles = new DrmCompteursAlcoolMensuelService(repository, new ReferentielsLusEnMemoire([[100, 7], [101, 0]]), parametres);
  const lectures = new LecturesDrmEnMemoire(OPERATIONS.map((op) => ({ ...op, lignes: op.lignes.map((l) => ({ ...l })) })), [PRODUIT_ESSAI]);
  const service = new GenerationDrmService(
    controles,
    lectures,
    new StockAuDrmEnMemoire(lectures),
    actualisation,
    new CompteursMensuelsDrmSurDepot(repository),
    new TransactionEnMemoire(),
  );
  return { service, repository, actualisation: actualisation as ActualisationOperationsDrmEnMemoire };
}

describe('GenerationDrmService (« Actualiser (F5) » / « Editer »)', () => {
  it('[COM-R273] génération refusée sans mois de DRM : « Année mois de DRM non saisi »', async () => {
    await expect(monter().service.generer({ AAAAMM: '', IDSITES_DISTILLERIES: 100 })).rejects.toThrow(new BusinessError('invalid', 'Année mois de DRM non saisi'));
  });

  it('[COM-R274] génération refusée sans site : « Site de distillerie non saisi »', async () => {
    await expect(monter().service.generer({ AAAAMM: '202503', IDSITES_DISTILLERIES: 0 })).rejects.toThrow(new BusinessError('invalid', 'Site de distillerie non saisi'));
  });

  it('[COM-R275] génération refusée pour un site sans recette douane', async () => {
    await expect(monter().service.generer({ AAAAMM: '202503', IDSITES_DISTILLERIES: 101 })).rejects.toThrow(
      new BusinessError('invalid', 'Site de distillerie sans recette douane'),
    );
  });

  it('DRM de mars : stock de début au 28/02 23:59:59, mouvements du 1er 00:00:00 au 31 23:59:59 inclus', async () => {
    const resultat = await monter().service.generer({ AAAAMM: '202503', IDSITES_DISTILLERIES: 100 });
    const q = resultat.lignes[0]?.quantites;
    expect(resultat.lignes).toHaveLength(1);
    expect(resultat.lignes[0]).toMatchObject({ IDPRODUITS_DOUANES: 500, LIBELLE_PRODUITS_DOUANES: 'Eau-de-vie essai', LIBELLE_UNITE_1: 'hl' });
    expect(q?.STOCK_DEBUT.qte).toBe(11);
    expect(q?.ACHAT.qte).toBe(5);
    expect(q?.DSA_SORTIE.qte).toBe(4);
    expect(q?.STOCK_FIN.qte).toBe(12);
    expect(resultat.elements).toEqual([]);
  });

  it('continuité : le stock de fin de mars est le stock de début d’avril', async () => {
    const { service } = monter();
    const mars = await service.generer({ AAAAMM: '202503', IDSITES_DISTILLERIES: 100 });
    const avril = await service.generer({ AAAAMM: '202504', IDSITES_DISTILLERIES: 100 });
    expect(avril.lignes[0]?.quantites.STOCK_DEBUT).toEqual(mars.lignes[0]?.quantites.STOCK_FIN);
    expect(avril.lignes[0]?.quantites.STOCK_FIN.qte).toBe(14);
  });

  it('DRM non déposée : les opérations du mois sont actualisées et les compteurs mensuels réécrits', async () => {
    const { service, repository, actualisation } = monter('202502');
    await repository.create({ IDSITES_DISTILLERIES: 100, IDCOMPTEURS_ALCOOL: 110, NUM_COMPTEUR: 'CPT-110', AAAAMM: '202503', INDEX_VOLUME: 1, INDEX_ALCOOL: 1 });
    const resultat = await service.generer({ AAAAMM: '202503', IDSITES_DISTILLERIES: 100 });
    expect(actualisation.appels).toEqual([{ entetes: [3, 4], lignes: [expect.any(Number), expect.any(Number)] }]);
    expect(resultat).toMatchObject({ compteursActualises: true, lignesOperationsActualisees: 2 });
    expect(await repository.findAll()).toEqual([expect.objectContaining({ AAAAMM: '202503', INDEX_VOLUME: 1500, INDEX_ALCOOL: 600 })]);
  });

  it('[COM-R276] DRM déposée : avertissement orange, aucune actualisation des opérations ni des compteurs existants', async () => {
    const { service, repository, actualisation } = monter('202503');
    await repository.create({ IDSITES_DISTILLERIES: 100, IDCOMPTEURS_ALCOOL: 110, NUM_COMPTEUR: 'CPT-110', AAAAMM: '202503', INDEX_VOLUME: 1, INDEX_ALCOOL: 1 });
    const resultat = await service.generer({ AAAAMM: '202503', IDSITES_DISTILLERIES: 100 });
    expect(resultat.elements).toEqual([{ cle: 'VALIDATIONDEPOT_DRM', niveau: 1, message: 'D.R.M de Mars 2025 déjà déposée' }]);
    expect(actualisation.appels).toHaveLength(0);
    expect(resultat.compteursActualises).toBe(false);
    expect(await repository.findAll()).toEqual([expect.objectContaining({ INDEX_VOLUME: 1 })]);
  });

  it('DRM déposée sans ligne mensuelle mais avec des index : les compteurs mensuels sont créés (réédition)', async () => {
    const { service, repository } = monter('202503');
    await expect(service.generer({ AAAAMM: '202503', IDSITES_DISTILLERIES: 100 })).resolves.toMatchObject({ compteursActualises: true });
    expect(await repository.findAll()).toHaveLength(1);
  });

  it('actualisation non branchée (surface public/ d’operations-de-cave absente) : 501, rien d’écrit', async () => {
    const { service, repository } = monter('202502', new ActualisationOperationsDrmNonBranchee());
    await expect(service.generer({ AAAAMM: '202503', IDSITES_DISTILLERIES: 100 })).rejects.toThrow(
      new BusinessError('not_implemented', MESSAGE_ACTUALISATION_DRM_NON_BRANCHEE),
    );
    expect(await repository.findAll()).toHaveLength(0);
  });
});

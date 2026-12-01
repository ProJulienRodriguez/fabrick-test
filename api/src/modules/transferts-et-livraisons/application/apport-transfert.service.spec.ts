import { CODE_CONFIRMATION_REQUISE } from '../../../core/confirmation';
import { BusinessError } from '../../../core/errors/business-error';
import { TransactionEnMemoire } from '../../../core/persistence/unite-de-travail';
import { ParametresEnMemoire } from '../../../core/socle/ports-du-socle';
import type { ApportTransfert } from '../domain/apport-transfert';
import {
  MESSAGE_ALCP_OBLIGATOIRE,
  MESSAGE_DEGRE_OBLIGATOIRE,
  MESSAGE_POIDS_OBLIGATOIRE,
  MESSAGE_POIDS_SUPERIEUR,
  MESSAGE_PRODUIT_NON_AUTORISE,
  MESSAGE_VOLUME_OBLIGATOIRE,
  MESSAGE_VOLUME_SUPERIEUR,
  MESSAGE_DATE_INCORRECTE,
  MESSAGE_LIBELLE_OBLIGATOIRE,
  MESSAGE_SITES_IDENTIQUES,
  MESSAGE_TIMBRE_ABSENT,
  MESSAGE_TYPE_APPORT_OBLIGATOIRE,
} from '../domain/rules/controle-transfert';
import { QUESTION_LIAISON_SV8 } from '../domain/rules/liaison-sv8';
import {
  CLEF_DEPOT_DRM,
  CLEF_TRANSFERT_RELOGEMENT_PROD,
  FAMILLE_OPTIONS,
  messageSuppressionDrmCloturee,
  messageSuppressionSansOperation,
} from '../domain/rules/suppression-transfert';
import { InMemoryApportTransfertRepository } from '../infrastructure/persistence/apport-transfert.repository';
import {
  ApurementSv8EnMemoire,
  ContexteTransfertEnMemoire,
  ProduitsDisponiblesEnMemoire,
  ProduitsDisponiblesInconnus,
  ProduitsDisponiblesReconstitues,
} from '../infrastructure/persistence/contexte-transfert.adapter';
import type { ProduitDisponible } from './ports/contexte-transfert.port';
import { ApportTransfertService } from './apport-transfert.service';

const saisie: Partial<ApportTransfert> = {
  CAMPAGNE: 2025,
  IDAPPORT_TYPE: 1,
  IDSITES_DISTILLERIES_ORIGINE: 1,
  IDSITES_DISTILLERIES_DESTINATION: 2,
  DATE_MVT: '2025-03-14T10:30:00',
  LIBELLE: 'Transfert d’apports de Marc du 14/03/2025',
  IDPRODUITS: 1,
  IDTRANSPORTEURS: 1,
  NUM_TIMBRE: 'TIMBRE-100',
  NUM_DOC_ACCOMPAGNEMENT: 'DA-100',
  POIDSNET: 12000,
  VOLUME: 0,
  DEGRE: 0,
  ALCP: 0,
};

interface Options {
  productionActive?: boolean;
  parametres?: ReadonlyArray<[string, string, string]>;
  operations?: ReadonlyMap<number, string>;
  liaisons?: number[];
  disponibles?: ProduitDisponible[];
}

/** Produit 1 : marc (M, pesé) ; produit 2 : vin (V, liquide). */
const TYPES_PRODUITS = new Map([
  [1, 'M'],
  [2, 'V'],
]);

async function preparer(options: Options = {}) {
  const repository = new InMemoryApportTransfertRepository();
  const apurement = new ApurementSv8EnMemoire(options.liaisons ?? []);
  const produits = options.disponibles === undefined ? new ProduitsDisponiblesInconnus() : new ProduitsDisponiblesEnMemoire(options.disponibles);
  const service = new ApportTransfertService(
    repository,
    new ContexteTransfertEnMemoire(options.productionActive ?? false, options.operations ?? new Map(), TYPES_PRODUITS),
    apurement,
    new ParametresEnMemoire(options.parametres ?? []),
    new TransactionEnMemoire(),
    produits,
  );
  const sansOperation = await repository.create({ ...saisie, IDAPPORT_TRANSFERT: 100, IDOPERATIONS_ENTETES_SORTIE: 0 });
  const avecOperation = await repository.create({ ...saisie, IDAPPORT_TRANSFERT: 101, IDOPERATIONS_ENTETES_SORTIE: 104 });
  return { repository, apurement, service, sansOperation, avecOperation };
}

const relogementActif: Options = {
  productionActive: true,
  parametres: [
    [FAMILLE_OPTIONS, CLEF_TRANSFERT_RELOGEMENT_PROD, '1'],
    [FAMILLE_OPTIONS, CLEF_DEPOT_DRM, '202503'],
  ],
  operations: new Map([[104, '202503']]),
};

describe('ApportTransfertService (Table_APPORT_TRANSFERT, Fiche_apport_transfert)', () => {
  it('Liste des transferts d’apports : la liste renvoie les lignes de la base', async () => {
    const { service } = await preparer();
    expect((await service.list()).map((t) => t.IDAPPORT_TRANSFERT)).toEqual([100, 101]);
  });

  it('Fiche transfert : une saisie valide est enregistrée', async () => {
    const { service, repository } = await preparer();
    const cree = await service.creer({ ...saisie, LIBELLE: 'Nouveau transfert' });
    expect(await repository.findOne(String(cree.IDAPPORT_TRANSFERT))).toMatchObject({ LIBELLE: 'Nouveau transfert' });
  });

  it('Actualiser_Feux l. 31 : la création sans libellé est refusée avec « Libellé obligatoire! », sans rien enregistrer', async () => {
    const { service, repository } = await preparer();
    await expect(service.creer({ ...saisie, LIBELLE: '' })).rejects.toThrow(new BusinessError('invalid', MESSAGE_LIBELLE_OBLIGATOIRE));
    expect(await repository.findAll()).toHaveLength(2);
  });

  it('Actualiser_Feux l. 34 : la création sans type d’apport est refusée avec le message d’origine', async () => {
    const { service } = await preparer();
    await expect(service.creer({ ...saisie, IDAPPORT_TYPE: 0 })).rejects.toThrow(MESSAGE_TYPE_APPORT_OBLIGATOIRE);
  });

  it('Actualiser_Feux l. 37 : la modification avec une date invalide est refusée, l’enregistrement reste inchangé', async () => {
    const { service, repository } = await preparer();
    await expect(service.modifier('100', { DATE_MVT: 'pas une date' }, false)).rejects.toThrow(MESSAGE_DATE_INCORRECTE);
    expect((await repository.findOne('100'))?.DATE_MVT).toBe(saisie.DATE_MVT);
  });

  it('Actualiser_Feux l. 47 : la modification qui rend les deux sites identiques est refusée', async () => {
    const { service } = await preparer();
    await expect(service.modifier('100', { IDSITES_DISTILLERIES_DESTINATION: 1 }, false)).rejects.toThrow(MESSAGE_SITES_IDENTIQUES);
  });

  it('Actualiser_Feux l. 101 : sans numéro de timbre, le transfert est enregistré (feu orange) et « controler » montre le feu', async () => {
    const { service } = await preparer();
    await expect(service.creer({ ...saisie, NUM_TIMBRE: '' })).resolves.toMatchObject({ NUM_TIMBRE: '' });
    expect((await service.controler({ ...saisie, NUM_TIMBRE: '' })).map((f) => f.message)).toEqual([MESSAGE_TIMBRE_ABSENT]);
  });

  it('Actualiser_Feux l. 72 : la création d’un transfert de marc sans poids net est refusée avec « Poids net obligatoire! »', async () => {
    const { service } = await preparer();
    await expect(service.creer({ ...saisie, POIDSNET: 0 })).rejects.toThrow(new BusinessError('invalid', MESSAGE_POIDS_OBLIGATOIRE));
  });

  it('Actualiser_Feux l. 82 et l. 93 : un transfert de vin exige un volume, puis un degré', async () => {
    const { service } = await preparer();
    const vin = { ...saisie, IDPRODUITS: 2, POIDSNET: 0, VOLUME: 0, DEGRE: 8.5, ALCP: 2.1675 };
    await expect(service.creer(vin)).rejects.toThrow(MESSAGE_VOLUME_OBLIGATOIRE);
    await expect(service.creer({ ...vin, VOLUME: 25.5, DEGRE: 0 })).rejects.toThrow(MESSAGE_DEGRE_OBLIGATOIRE);
    await expect(service.creer({ ...vin, VOLUME: 25.5 })).resolves.toMatchObject({ VOLUME: 25.5 });
  });

  it('Actualiser_Feux l. 96 : la modification qui met l’alcool pur d’un vin à 0 est refusée', async () => {
    const { service, repository } = await preparer();
    const cree = await service.creer({ ...saisie, IDPRODUITS: 2, POIDSNET: 0, VOLUME: 25.5, DEGRE: 8.5, ALCP: 2.1675 });
    await expect(service.modifier(String(cree.IDAPPORT_TRANSFERT), { ALCP: 0 }, false)).rejects.toThrow(MESSAGE_ALCP_OBLIGATOIRE);
    expect((await repository.findOne(String(cree.IDAPPORT_TRANSFERT)))?.ALCP).toBe(2.1675);
  });

  it('Actualiser_Feux l. 65 : un produit absent des produits disponibles est refusé avec « Produit non autorisé… »', async () => {
    const { service } = await preparer({ disponibles: [] });
    await expect(service.creer(saisie)).rejects.toThrow(new BusinessError('invalid', MESSAGE_PRODUIT_NON_AUTORISE));
  });

  it('Actualiser_Feux l. 76 : un poids supérieur au disponible demande le déverrouillage (409), puis enregistre', async () => {
    const disponibles = [{ IDPRODUITS: 1, CODE_PRODUIT: 'MARC', LIBELLE: 'Marc', TypeMLV: 'M', POIDSNET: 10000, VOLUME: 0 }];
    const { service, repository } = await preparer({ disponibles });
    await expect(service.creer(saisie)).rejects.toMatchObject({ category: 'conflict', code: CODE_CONFIRMATION_REQUISE, message: MESSAGE_POIDS_SUPERIEUR });
    expect(await repository.findAll()).toHaveLength(2);
    await expect(service.creer(saisie, true)).resolves.toMatchObject({ POIDSNET: 12000 });
  });

  it('Actualiser_Feux l. 86 : en modification, le disponible est lu pour ce transfert et un volume supérieur demande le déverrouillage', async () => {
    const disponibles = [{ IDPRODUITS: 2, CODE_PRODUIT: 'VIN', LIBELLE: 'Vin', TypeMLV: 'V', POIDSNET: 0, VOLUME: '20.0000' }];
    const { service } = await preparer({ disponibles });
    const vin = { IDPRODUITS: 2, POIDSNET: 0, VOLUME: 25.5, DEGRE: 8.5, ALCP: 2.1675 };
    await expect(service.modifier('100', vin, false)).rejects.toMatchObject({ code: CODE_CONFIRMATION_REQUISE, message: MESSAGE_VOLUME_SUPERIEUR });
    await expect(service.modifier('100', vin, false, true)).resolves.toMatchObject({ VOLUME: 25.5 });
  });

  it('Actualiser_tableProduitsDispo : la table des produits disponibles reçoit les critères de la fiche', async () => {
    const disponibles = [{ IDPRODUITS: 1, CODE_PRODUIT: 'MARC', LIBELLE: 'Marc', TypeMLV: 'M', POIDSNET: 10000, VOLUME: 0 }];
    const { service } = await preparer({ disponibles });
    expect(await service.produitsDisponibles({ idApportType: 1, idSiteOrigine: 1, idTransfert: 100 })).toEqual(disponibles);
    const inconnus = await preparer();
    expect(await inconnus.service.produitsDisponibles({ idApportType: 1, idSiteOrigine: 1 })).toBeUndefined();
  });

  it('REQ_ProduitsPoidsVolumeDispo reconstituée : poids égal au disponible accepté, au-dessus à déverrouiller, transfert modifié non retranché', async () => {
    const repository = new InMemoryApportTransfertRepository();
    const apports = [{ CAMPAGNE: 2025, IDAPPORT_TYPE: 1, IDSITES_DISTILLERIES: 1, IDPRODUITS: 1, POIDSNET: 20000, VOLUME: 0 }];
    const produitsLus = [{ IDPRODUITS: 1, CODE_PRODUIT: 'MARC', LIBELLE: 'Marc', TypeMLV: 'M' }];
    const service = new ApportTransfertService(
      repository,
      new ContexteTransfertEnMemoire(false, new Map(), TYPES_PRODUITS),
      new ApurementSv8EnMemoire(),
      new ParametresEnMemoire([]),
      new TransactionEnMemoire(),
      new ProduitsDisponiblesReconstitues(() => repository.findAll(), apports, produitsLus, 2025),
    );
    await repository.create({ ...saisie, IDAPPORT_TRANSFERT: 100, POIDSNET: 8000 });
    // Disponible en création : 20 000 − 8 000 = 12 000.
    await expect(service.controler({ ...saisie, POIDSNET: 12000 })).resolves.not.toContainEqual(expect.objectContaining({ message: MESSAGE_POIDS_SUPERIEUR }));
    await expect(service.creer({ ...saisie, POIDSNET: 12001 })).rejects.toMatchObject({ code: CODE_CONFIRMATION_REQUISE, message: MESSAGE_POIDS_SUPERIEUR });
    // En modification du transfert 100, ses 8 000 kg ne sont pas retranchés : 20 000 disponibles.
    await expect(service.modifier('100', { POIDSNET: 20000 }, false)).resolves.toMatchObject({ POIDSNET: 20000 });
    await expect(service.creer({ ...saisie, IDPRODUITS: 2 })).rejects.toThrow(new BusinessError('invalid', MESSAGE_PRODUIT_NON_AUTORISE));
  });

  it('Fiche transfert : une modification valide qui ne touche pas l’apurement SV8 est enregistrée sans question', async () => {
    const { service } = await preparer({ liaisons: [100] });
    await expect(service.modifier('100', { LIBELLE: 'Libellé corrigé' }, false)).resolves.toMatchObject({ LIBELLE: 'Libellé corrigé' });
  });

  it('écritures génériques du contrat (create, update) : enregistrées telles quelles, les règles de la fiche passant par creer et modifier', async () => {
    const { service, repository } = await preparer();
    const cree = await service.create({ ...saisie, IDSITES_DISTILLERIES_DESTINATION: 1 });
    expect(await repository.findOne(String(cree.IDAPPORT_TRANSFERT))).toMatchObject({ IDSITES_DISTILLERIES_DESTINATION: 1 });
    await expect(service.update('999', { LIBELLE: 'x' })).rejects.toMatchObject({ category: 'not_found' });
  });

  it('Validation_Local l. 23 : changer le poids d’un transfert lié à l’apurement SV8 demande confirmation, sans rien enregistrer', async () => {
    const { service, repository, apurement } = await preparer({ liaisons: [100] });
    const refus = service.modifier('100', { POIDSNET: 11000 }, false);
    await expect(refus).rejects.toThrow(QUESTION_LIAISON_SV8);
    await expect(service.modifier('100', { POIDSNET: 11000 }, false)).rejects.toMatchObject({ category: 'conflict', code: CODE_CONFIRMATION_REQUISE });
    expect((await repository.findOne('100'))?.POIDSNET).toBe(12000);
    expect(apurement.transferts.has(100)).toBe(true);
  });

  it('Validation_Local l. 23 : confirmé, la liaison à l’apurement SV8 est supprimée et la modification enregistrée', async () => {
    const { service, repository, apurement } = await preparer({ liaisons: [100] });
    await service.modifier('100', { POIDSNET: 11000 }, true);
    expect((await repository.findOne('100'))?.POIDSNET).toBe(11000);
    expect(apurement.transferts.has(100)).toBe(false);
  });

  it('Validation_Local l. 23 : sans liaison à l’apurement SV8, changer le poids ne demande rien', async () => {
    const { service } = await preparer();
    await expect(service.modifier('100', { POIDSNET: 11000 }, false)).resolves.toMatchObject({ POIDSNET: 11000 });
  });

  it('[COM-R1] Supprimer : avec relogement automatique, un transfert sans opération de sortie est refusé et conservé', async () => {
    const { service, repository } = await preparer(relogementActif);
    await expect(service.remove('100')).rejects.toThrow(new BusinessError('invalid', messageSuppressionSansOperation(100)));
    expect(await repository.findOne('100')).toBeDefined();
  });

  it('[COM-R2] Supprimer : avec relogement automatique, une opération de sortie sur un mois de DRM déposée est refusée', async () => {
    const { service, repository } = await preparer(relogementActif);
    await expect(service.remove('101')).rejects.toThrow(new BusinessError('invalid', messageSuppressionDrmCloturee(101)));
    expect(await repository.findOne('101')).toBeDefined();
  });

  it('[COM-R2] Supprimer : une opération de sortie postérieure au dernier dépôt de DRM laisse supprimer', async () => {
    const { service, repository } = await preparer({ ...relogementActif, operations: new Map([[104, '202504']]) });
    await service.remove('101');
    expect(await repository.findOne('101')).toBeUndefined();
  });

  it('[COM-R1] [COM-R2] Supprimer : sans module production, la suppression est permise sans lire de paramètre', async () => {
    const parametres = new ParametresEnMemoire([[FAMILLE_OPTIONS, CLEF_TRANSFERT_RELOGEMENT_PROD, '1']]);
    const repository = new InMemoryApportTransfertRepository();
    await repository.create({ ...saisie, IDAPPORT_TRANSFERT: 100, IDOPERATIONS_ENTETES_SORTIE: 0 });
    const service = new ApportTransfertService(
      repository,
      new ContexteTransfertEnMemoire(false),
      new ApurementSv8EnMemoire(),
      parametres,
      new TransactionEnMemoire(),
      new ProduitsDisponiblesInconnus(),
    );
    await service.remove('100');
    expect(await repository.findAll()).toEqual([]);
    expect(parametres.lectures).toEqual([]);
  });

  it('Supprimer : un transfert inconnu répond « introuvable »', async () => {
    const { service } = await preparer();
    await expect(service.remove('999')).rejects.toMatchObject({ category: 'not_found' });
  });
});

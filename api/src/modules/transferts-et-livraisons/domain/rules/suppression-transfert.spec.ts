import { BusinessError } from '../../../../core/errors/business-error';
import {
  controleDepotDrm,
  messageSuppressionDrmCloturee,
  messageSuppressionSansOperation,
  transfertAvecRelogementProd,
  verifierSuppressionTransfert,
  type ContexteSuppressionTransfert,
} from './suppression-transfert';

const base: ContexteSuppressionTransfert = {
  idTransfert: 100,
  relogementProd: true,
  idOperationSortie: 104,
  aaaammOperationSortie: '202503',
  drmDeposeeAAAAMM: '202502',
};

describe('Suppression d’un transfert d’apports (BDD.Controle_Avant_Modifications, cas APPORT_TRANSFERT)', () => {
  it('[COM-R1] avec relogement automatique, un transfert sans opération de sortie ne se supprime pas', () => {
    expect(() => verifierSuppressionTransfert({ ...base, idOperationSortie: 0 })).toThrow(
      new BusinessError('invalid', messageSuppressionSansOperation(100)),
    );
    expect(messageSuppressionSansOperation(100)).toBe(
      "Transfert N° 100\nLa suppression des transferts d'apports n'est pas possible (opérations de relogements créées automatiquement)",
    );
  });

  it('[COM-R2] avec relogement automatique, un transfert dont l’opération de sortie est sur un mois de DRM déposée ne se supprime pas', () => {
    expect(() => verifierSuppressionTransfert({ ...base, drmDeposeeAAAAMM: '202503' })).toThrow(
      new BusinessError('invalid', messageSuppressionDrmCloturee(100)),
    );
    expect(() => verifierSuppressionTransfert({ ...base, drmDeposeeAAAAMM: '202504' })).toThrow(messageSuppressionDrmCloturee(100));
  });

  it('[COM-R2] le mois de l’opération postérieur au dernier dépôt, ou une opération introuvable, laissent supprimer', () => {
    expect(() => verifierSuppressionTransfert(base)).not.toThrow();
    expect(() => verifierSuppressionTransfert({ ...base, aaaammOperationSortie: undefined, drmDeposeeAAAAMM: '209912' })).not.toThrow();
  });

  it('[COM-R1] [COM-R2] sans relogement automatique, aucun contrôle : la suppression est permise', () => {
    expect(() => verifierSuppressionTransfert({ ...base, relogementProd: false, idOperationSortie: 0 })).not.toThrow();
    expect(() => verifierSuppressionTransfert({ ...base, relogementProd: false, drmDeposeeAAAAMM: '209912' })).not.toThrow();
  });

  it('Controle_DepotDRM : sans mois de dépôt tout est permis ; sinon le mois déposé doit être strictement antérieur', () => {
    expect(controleDepotDrm(undefined, '202503')).toBe(true);
    expect(controleDepotDrm('', '202503')).toBe(true);
    expect(controleDepotDrm('202502', '202503')).toBe(true);
    expect(controleDepotDrm('202503', '202503')).toBe(false);
  });

  it('Transfert_Avec_Relogement_Prod : vrai seulement si le module production est actif et le paramètre vaut 1, lu après le module', async () => {
    const lecture = jest.fn(async () => '1');
    expect(await transfertAvecRelogementProd(false, lecture)).toBe(false);
    expect(lecture).not.toHaveBeenCalled();
    expect(await transfertAvecRelogementProd(true, lecture)).toBe(true);
    expect(await transfertAvecRelogementProd(true, async () => '0')).toBe(false);
    expect(await transfertAvecRelogementProd(true, async () => undefined)).toBe(false);
  });
});

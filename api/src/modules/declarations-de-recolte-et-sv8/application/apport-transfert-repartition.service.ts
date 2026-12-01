import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import { TransactionPort } from '../../../core/persistence/unite-de-travail';
import type { ApportTransfertRepartition } from '../domain/apport-transfert-repartition';
import { type ApportLie, planifierRepartition, verifierTransfertsModifies } from '../domain/rules/enregistrement-apurement-sv8';
import { ApportTransfertRepartitionRepository } from './ports/apport-transfert-repartition.repository';

export interface DemandeEnregistrementTransferts {
  /** Transferts modifiés (bTransfertModifie), avec tous leurs apports liés. */
  transferts: Array<{ IDAPPORT_TRANSFERT: number; apportsLies: ApportLie[] }>;
}

export interface BilanEnregistrementTransferts {
  crees: number;
  modifies: number;
  supprimes: number;
}

/**
 * Cas d'usage de la ressource APPORT_TRANSFERT_REPARTITION (écran Apurement SV8, onglet transferts). Règles d'origine :
 * - [DEC-R37] (Enreg_Transferts) : domain/rules/enregistrement-apurement-sv8.ts, opération enregistrerTransferts ;
 * - [DEC-R6] à [DEC-R35], [COM-R3] à [COM-R7] : feux et paramètres de l'écran, traduits dans AlcoolObtenuService.
 * Les écritures génériques n'ont aucune règle à l'origine.
 */
@Injectable()
export class ApportTransfertRepartitionService {
  constructor(
    private readonly repository: ApportTransfertRepartitionRepository,
    private readonly transaction: TransactionPort,
  ) {}

  list(): Promise<ApportTransfertRepartition[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<ApportTransfertRepartition> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `APPORT_TRANSFERT_REPARTITION ${id} introuvable`);
    return row;
  }

  create(input: Partial<ApportTransfertRepartition>): Promise<ApportTransfertRepartition> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<ApportTransfertRepartition>): Promise<ApportTransfertRepartition> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `APPORT_TRANSFERT_REPARTITION ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `APPORT_TRANSFERT_REPARTITION ${id} introuvable`);
  }

  /**
   * Enreg_Transferts → clApurementSV8.Enregistre_Transferts → Enregistrer_Repartition de chaque transfert : [DEC-R37]
   * refus si aucun transfert n'est modifié ; sinon, une seule transaction (modifications, suppressions, ajouts).
   */
  async enregistrerTransferts(demande: DemandeEnregistrementTransferts): Promise<BilanEnregistrementTransferts> {
    verifierTransfertsModifies(demande.transferts.length);
    return this.transaction.executer(async () => {
      const bilan: BilanEnregistrementTransferts = { crees: 0, modifies: 0, supprimes: 0 };
      for (const transfert of demande.transferts) {
        const plan = planifierRepartition(transfert.IDAPPORT_TRANSFERT, await this.repository.findAll(), transfert.apportsLies);
        for (const { id, valeurs } of plan.aModifier) await this.repository.update(id, valeurs);
        for (const id of plan.aSupprimer) await this.repository.remove(id);
        for (const valeurs of plan.aCreer) await this.repository.create(valeurs);
        bilan.modifies += plan.aModifier.length;
        bilan.supprimes += plan.aSupprimer.length;
        bilan.crees += plan.aCreer.length;
      }
      return bilan;
    });
  }

  /** HLitRecherche(APPORT_TRANSFERT_REPARTITION, IDAPPORT_TRANSFERT, id) : le transfert est-il lié à des apports ? */
  async liaisonsExistent(idTransfert: number): Promise<boolean> {
    return (await this.repository.findAll()).some((l) => Number(l.IDAPPORT_TRANSFERT) === idTransfert);
  }

  /** DELETE FROM APPORT_TRANSFERT_REPARTITION WHERE IDAPPORT_TRANSFERT = id (Fiche transfert d'apports.Validation_Local, lot L1). */
  async supprimerLiaisons(idTransfert: number): Promise<number> {
    return this.transaction.executer(async () => {
      const liees = (await this.repository.findAll()).filter((l) => Number(l.IDAPPORT_TRANSFERT) === idTransfert);
      for (const ligne of liees) await this.repository.remove(String(ligne.IDAPPORT_TRANSFERT_REPARTITION));
      return liees.length;
    });
  }
}

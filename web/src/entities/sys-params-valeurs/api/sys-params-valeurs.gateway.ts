import { token } from '../../../shared/di';
import type { SysParamsValeurs } from '../model/sys-params-valeurs';
import type { DemandeRecalcul, InventaireRecalcul, ResultatRecalcul } from '../model/recalcul-stocks';

/** Port d'accès aux lignes de SYS_PARAMS_VALEURS : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface SysParamsValeursGateway {
  list(): Promise<SysParamsValeurs[]>;
  create(input: Record<string, unknown>): Promise<SysParamsValeurs>;
  update(id: string, input: Record<string, unknown>): Promise<SysParamsValeurs>;
  remove(id: string): Promise<void>;
  /** Inventaires proposés au recalcul des stocks (CONTRAT-LOT.md, GET /api/recalcul_stocks/inventaires). */
  inventairesRecalcul(): Promise<InventaireRecalcul[]>;
  /**
   * Validation du recalcul des stocks (CONTRAT-LOT.md, POST /api/recalcul_stocks/valider) : renvoie le point de
   * départ retenu, ou la question de confirmation à poser ; toute autre erreur est relancée avec son message.
   */
  validerRecalcul(demande: DemandeRecalcul): Promise<ResultatRecalcul>;
}

export const sysParamsValeursGateway = token<SysParamsValeursGateway>("sys-params-valeurs");

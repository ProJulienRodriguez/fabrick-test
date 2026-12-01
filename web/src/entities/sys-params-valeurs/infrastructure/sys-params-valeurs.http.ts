import { http } from '../../../shared/api';
import type { SysParamsValeurs } from '../model/sys-params-valeurs';
import type { InventaireRecalcul, ResultatRecalcul } from '../model/recalcul-stocks';
import type { SysParamsValeursGateway } from '../api/sys-params-valeurs.gateway';

/**
 * Début de la question d'origine du recalcul des stocks (CONTRAT-LOT.md, POST /api/recalcul_stocks/valider), rendue
 * en 409 `confirmation_requise`. Le client HTTP du socle ne transmet que le message : la question se reconnaît à son texte.
 */
const QUESTION_RECALCUL = 'Confirmez-vous le recalcul des stocks depuis : ';

/** Adaptateur HTTP du port : ressource /sys_params_valeurs de l'API et opérations du recalcul des stocks. */
export const sysParamsValeursHttp: SysParamsValeursGateway = {
  list: () => http.get<SysParamsValeurs[]>("/sys_params_valeurs"),
  create: (input) => http.post<SysParamsValeurs>("/sys_params_valeurs", input),
  update: (id, input) => http.put<SysParamsValeurs>(`/sys_params_valeurs/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/sys_params_valeurs/${encodeURIComponent(id)}`),
  inventairesRecalcul: () => http.get<InventaireRecalcul[]>('/recalcul_stocks/inventaires'),
  validerRecalcul: async (demande) => {
    try {
      const retour = await http.post<{ IDOPERATIONS_ENTETES: number }>('/recalcul_stocks/valider', demande);
      return { statut: 'fait', IDOPERATIONS_ENTETES: retour.IDOPERATIONS_ENTETES } satisfies ResultatRecalcul;
    } catch (cause) {
      if (cause instanceof Error && cause.message.startsWith(QUESTION_RECALCUL)) {
        return { statut: 'confirmation_requise', question: cause.message } satisfies ResultatRecalcul;
      }
      throw cause;
    }
  },
};

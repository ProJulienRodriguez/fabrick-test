import { http } from '../../../shared/api';
import type { ApportTransfertRepartition } from '../model/apport-transfert-repartition';
import type { ResultatEnregistrementTransferts } from '../model/enregistrement-transferts';
import type { ApportTransfertRepartitionGateway } from '../api/apport-transfert-repartition.gateway';

/** Adaptateur HTTP du port : ressource /apport_transfert_repartition de l'API. */
export const apportTransfertRepartitionHttp: ApportTransfertRepartitionGateway = {
  list: () => http.get<ApportTransfertRepartition[]>("/apport_transfert_repartition"),
  create: (input) => http.post<ApportTransfertRepartition>("/apport_transfert_repartition", input),
  update: (id, input) => http.put<ApportTransfertRepartition>(`/apport_transfert_repartition/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/apport_transfert_repartition/${encodeURIComponent(id)}`),
  enregistrerTransferts: (demande) => http.post<ResultatEnregistrementTransferts>("/apport_transfert_repartition/enregistrer", demande),
};

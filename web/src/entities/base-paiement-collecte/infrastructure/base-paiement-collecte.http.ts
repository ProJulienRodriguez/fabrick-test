import { http } from '../../../shared/api';
import type { BasePaiementCollecte } from '../model/base-paiement-collecte';
import type { BasePaiementCollecteGateway } from '../api/base-paiement-collecte.gateway';

/** Adaptateur HTTP du port : ressource /base_paiement_collecte de l'API. */
export const basePaiementCollecteHttp: BasePaiementCollecteGateway = {
  list: () => http.get<BasePaiementCollecte[]>("/base_paiement_collecte"),
  create: (input) => http.post<BasePaiementCollecte>("/base_paiement_collecte", input),
  update: (id, input) => http.put<BasePaiementCollecte>(`/base_paiement_collecte/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/base_paiement_collecte/${encodeURIComponent(id)}`),
};

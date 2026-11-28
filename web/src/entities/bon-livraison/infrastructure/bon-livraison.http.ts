import { http } from '../../../shared/api';
import type { BonLivraison } from '../model/bon-livraison';
import type { BonLivraisonGateway } from '../api/bon-livraison.gateway';

/** Adaptateur HTTP du port : ressource /bon_livraison de l'API. */
export const bonLivraisonHttp: BonLivraisonGateway = {
  list: () => http.get<BonLivraison[]>("/bon_livraison"),
  create: (input) => http.post<BonLivraison>("/bon_livraison", input),
  update: (id, input) => http.put<BonLivraison>(`/bon_livraison/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/bon_livraison/${encodeURIComponent(id)}`),
};

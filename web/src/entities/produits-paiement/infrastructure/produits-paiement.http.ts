import { http } from '../../../shared/api';
import type { ProduitsPaiement } from '../model/produits-paiement';
import type { ProduitsPaiementGateway } from '../api/produits-paiement.gateway';

/** Adaptateur HTTP du port : ressource /produits_paiement de l'API. */
export const produitsPaiementHttp: ProduitsPaiementGateway = {
  list: () => http.get<ProduitsPaiement[]>("/produits_paiement"),
  create: (input) => http.post<ProduitsPaiement>("/produits_paiement", input),
  update: (id, input) => http.put<ProduitsPaiement>(`/produits_paiement/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/produits_paiement/${encodeURIComponent(id)}`),
};

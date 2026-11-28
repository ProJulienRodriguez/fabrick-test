import { http } from '../../../shared/api';
import type { FamillesProduitsPaiement } from '../model/familles-produits-paiement';
import type { FamillesProduitsPaiementGateway } from '../api/familles-produits-paiement.gateway';

/** Adaptateur HTTP du port : ressource /familles_produits_paiement de l'API. */
export const famillesProduitsPaiementHttp: FamillesProduitsPaiementGateway = {
  list: () => http.get<FamillesProduitsPaiement[]>("/familles_produits_paiement"),
  create: (input) => http.post<FamillesProduitsPaiement>("/familles_produits_paiement", input),
  update: (id, input) => http.put<FamillesProduitsPaiement>(`/familles_produits_paiement/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/familles_produits_paiement/${encodeURIComponent(id)}`),
};

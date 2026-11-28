import { http } from '../../../shared/api';
import type { Sv8Produit } from '../model/sv8-produit';
import type { Sv8ProduitGateway } from '../api/sv8-produit.gateway';

/** Adaptateur HTTP du port : ressource /sv8_produit de l'API. */
export const sv8ProduitHttp: Sv8ProduitGateway = {
  list: () => http.get<Sv8Produit[]>("/sv8_produit"),
  create: (input) => http.post<Sv8Produit>("/sv8_produit", input),
  update: (id, input) => http.put<Sv8Produit>(`/sv8_produit/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/sv8_produit/${encodeURIComponent(id)}`),
};

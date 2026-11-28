import { http } from '../../../shared/api';
import type { ApporttypeProduitZonevitiTypevin } from '../model/apporttype-produit-zoneviti-typevin';
import type { ApporttypeProduitZonevitiTypevinGateway } from '../api/apporttype-produit-zoneviti-typevin.gateway';

/** Adaptateur HTTP du port : ressource /apporttype_produit_zoneviti_typevin de l'API. */
export const apporttypeProduitZonevitiTypevinHttp: ApporttypeProduitZonevitiTypevinGateway = {
  list: () => http.get<ApporttypeProduitZonevitiTypevin[]>("/apporttype_produit_zoneviti_typevin"),
  create: (input) => http.post<ApporttypeProduitZonevitiTypevin>("/apporttype_produit_zoneviti_typevin", input),
  update: (id, input) => http.put<ApporttypeProduitZonevitiTypevin>(`/apporttype_produit_zoneviti_typevin/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/apporttype_produit_zoneviti_typevin/${encodeURIComponent(id)}`),
};

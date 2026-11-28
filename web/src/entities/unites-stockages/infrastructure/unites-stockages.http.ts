import { http } from '../../../shared/api';
import type { UnitesStockages } from '../model/unites-stockages';
import type { UnitesStockagesGateway } from '../api/unites-stockages.gateway';

/** Adaptateur HTTP du port : ressource /unites_stockages de l'API. */
export const unitesStockagesHttp: UnitesStockagesGateway = {
  list: () => http.get<UnitesStockages[]>("/unites_stockages"),
  create: (input) => http.post<UnitesStockages>("/unites_stockages", input),
  update: (id, input) => http.put<UnitesStockages>(`/unites_stockages/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/unites_stockages/${encodeURIComponent(id)}`),
};

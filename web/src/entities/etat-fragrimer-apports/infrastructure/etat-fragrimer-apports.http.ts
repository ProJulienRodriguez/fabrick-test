import { http } from '../../../shared/api';
import type { EtatFragrimerApports } from '../model/etat-fragrimer-apports';
import type { EtatFragrimerApportsGateway } from '../api/etat-fragrimer-apports.gateway';

/** Adaptateur HTTP du port : ressource /etat_fragrimer_apports de l'API. */
export const etatFragrimerApportsHttp: EtatFragrimerApportsGateway = {
  list: () => http.get<EtatFragrimerApports[]>("/etat_fragrimer_apports"),
  create: (input) => http.post<EtatFragrimerApports>("/etat_fragrimer_apports", input),
  update: (id, input) => http.put<EtatFragrimerApports>(`/etat_fragrimer_apports/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/etat_fragrimer_apports/${encodeURIComponent(id)}`),
};

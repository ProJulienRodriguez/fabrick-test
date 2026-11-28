import { http } from '../../../shared/api';
import type { EtatFragrimerApporteurs } from '../model/etat-fragrimer-apporteurs';
import type { EtatFragrimerApporteursGateway } from '../api/etat-fragrimer-apporteurs.gateway';

/** Adaptateur HTTP du port : ressource /etat_fragrimer_apporteurs de l'API. */
export const etatFragrimerApporteursHttp: EtatFragrimerApporteursGateway = {
  list: () => http.get<EtatFragrimerApporteurs[]>("/etat_fragrimer_apporteurs"),
  create: (input) => http.post<EtatFragrimerApporteurs>("/etat_fragrimer_apporteurs", input),
  update: (id, input) => http.put<EtatFragrimerApporteurs>(`/etat_fragrimer_apporteurs/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/etat_fragrimer_apporteurs/${encodeURIComponent(id)}`),
};

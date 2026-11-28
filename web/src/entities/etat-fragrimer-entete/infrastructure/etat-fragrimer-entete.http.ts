import { http } from '../../../shared/api';
import type { EtatFragrimerEntete } from '../model/etat-fragrimer-entete';
import type { EtatFragrimerEnteteGateway } from '../api/etat-fragrimer-entete.gateway';

/** Adaptateur HTTP du port : ressource /etat_fragrimer_entete de l'API. */
export const etatFragrimerEnteteHttp: EtatFragrimerEnteteGateway = {
  list: () => http.get<EtatFragrimerEntete[]>("/etat_fragrimer_entete"),
  create: (input) => http.post<EtatFragrimerEntete>("/etat_fragrimer_entete", input),
  update: (id, input) => http.put<EtatFragrimerEntete>(`/etat_fragrimer_entete/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/etat_fragrimer_entete/${encodeURIComponent(id)}`),
};

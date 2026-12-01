import { http } from '../../../shared/api';
import { parametresExpeditions, type EtatFragrimerEntete, type ExpeditionAlcool } from '../model/etat-fragrimer-entete';
import type { EtatFragrimerEnteteGateway } from '../api/etat-fragrimer-entete.gateway';

/** Adaptateur HTTP du port : ressource /etat_fragrimer_entete de l'API. */
export const etatFragrimerEnteteHttp: EtatFragrimerEnteteGateway = {
  list: () => http.get<EtatFragrimerEntete[]>("/etat_fragrimer_entete"),
  create: (input) => http.post<EtatFragrimerEntete>("/etat_fragrimer_entete", input),
  update: (id, input) => http.put<EtatFragrimerEntete>(`/etat_fragrimer_entete/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/etat_fragrimer_entete/${encodeURIComponent(id)}`),
  // Opération demandée au lead back (lecture « expéditions d'alcool ») : chemin à confirmer dans CONTRAT-LOT.md.
  expeditionsAlcool: (criteres) => http.get<ExpeditionAlcool[]>(`/etat_fragrimer_entete/expeditions-alcool?${parametresExpeditions(criteres)}`),
};

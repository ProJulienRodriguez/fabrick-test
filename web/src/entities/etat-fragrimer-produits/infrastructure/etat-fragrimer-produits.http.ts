import { http } from '../../../shared/api';
import type { EtatFragrimerProduits } from '../model/etat-fragrimer-produits';
import type { EtatFragrimerProduitsGateway } from '../api/etat-fragrimer-produits.gateway';

/** Adaptateur HTTP du port : ressource /etat_fragrimer_produits de l'API. */
export const etatFragrimerProduitsHttp: EtatFragrimerProduitsGateway = {
  list: () => http.get<EtatFragrimerProduits[]>("/etat_fragrimer_produits"),
  create: (input) => http.post<EtatFragrimerProduits>("/etat_fragrimer_produits", input),
  update: (id, input) => http.put<EtatFragrimerProduits>(`/etat_fragrimer_produits/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/etat_fragrimer_produits/${encodeURIComponent(id)}`),
};

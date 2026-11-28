import { http } from '../../../shared/api';
import type { GestionGroupesUtilisateurs } from '../model/gestion-groupes-utilisateurs';
import type { GestionGroupesUtilisateursGateway } from '../api/gestion-groupes-utilisateurs.gateway';

/** Adaptateur HTTP du port : ressource /gestion_groupes_utilisateurs de l'API. */
export const gestionGroupesUtilisateursHttp: GestionGroupesUtilisateursGateway = {
  list: () => http.get<GestionGroupesUtilisateurs[]>("/gestion_groupes_utilisateurs"),
  create: (input) => http.post<GestionGroupesUtilisateurs>("/gestion_groupes_utilisateurs", input),
  update: (id, input) => http.put<GestionGroupesUtilisateurs>(`/gestion_groupes_utilisateurs/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/gestion_groupes_utilisateurs/${encodeURIComponent(id)}`),
};

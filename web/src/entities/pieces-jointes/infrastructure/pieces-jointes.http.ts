import { http } from '../../../shared/api';
import type { FicheDeVersion } from '../model/fiche-de-version';
import type { PiecesJointes } from '../model/pieces-jointes';
import type { PiecesJointesGateway } from '../api/pieces-jointes.gateway';

/** Adaptateur HTTP du port : ressource /pieces_jointes de l'API (et /fiches_de_version). */
export const piecesJointesHttp: PiecesJointesGateway = {
  list: () => http.get<PiecesJointes[]>("/pieces_jointes"),
  create: (input) => http.post<PiecesJointes>("/pieces_jointes", input),
  update: (id, input) => http.put<PiecesJointes>(`/pieces_jointes/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/pieces_jointes/${encodeURIComponent(id)}`),
  fichesDeVersion: () => http.get<FicheDeVersion[]>("/fiches_de_version"),
};

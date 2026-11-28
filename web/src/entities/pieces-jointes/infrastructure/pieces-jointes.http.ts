import { http } from '../../../shared/api';
import type { PiecesJointes } from '../model/pieces-jointes';
import type { PiecesJointesGateway } from '../api/pieces-jointes.gateway';

/** Adaptateur HTTP du port : ressource /pieces_jointes de l'API. */
export const piecesJointesHttp: PiecesJointesGateway = {
  list: () => http.get<PiecesJointes[]>("/pieces_jointes"),
  create: (input) => http.post<PiecesJointes>("/pieces_jointes", input),
  update: (id, input) => http.put<PiecesJointes>(`/pieces_jointes/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/pieces_jointes/${encodeURIComponent(id)}`),
};

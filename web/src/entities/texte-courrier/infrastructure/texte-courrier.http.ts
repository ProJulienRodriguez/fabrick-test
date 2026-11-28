import { http } from '../../../shared/api';
import type { TexteCourrier } from '../model/texte-courrier';
import type { TexteCourrierGateway } from '../api/texte-courrier.gateway';

/** Adaptateur HTTP du port : ressource /texte_courrier de l'API. */
export const texteCourrierHttp: TexteCourrierGateway = {
  list: () => http.get<TexteCourrier[]>("/texte_courrier"),
  create: (input) => http.post<TexteCourrier>("/texte_courrier", input),
  update: (id, input) => http.put<TexteCourrier>(`/texte_courrier/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/texte_courrier/${encodeURIComponent(id)}`),
};

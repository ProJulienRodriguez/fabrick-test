import { http } from '../../../shared/api';
import type { CompteursAlcool } from '../model/compteurs-alcool';
import type { CompteursAlcoolGateway } from '../api/compteurs-alcool.gateway';

/** Adaptateur HTTP du port : ressource /compteurs_alcool de l'API. */
export const compteursAlcoolHttp: CompteursAlcoolGateway = {
  list: () => http.get<CompteursAlcool[]>("/compteurs_alcool"),
  create: (input) => http.post<CompteursAlcool>("/compteurs_alcool", input),
  update: (id, input) => http.put<CompteursAlcool>(`/compteurs_alcool/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/compteurs_alcool/${encodeURIComponent(id)}`),
};

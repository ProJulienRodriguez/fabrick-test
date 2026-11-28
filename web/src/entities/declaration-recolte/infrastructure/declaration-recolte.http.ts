import { http } from '../../../shared/api';
import type { DeclarationRecolte } from '../model/declaration-recolte';
import type { DeclarationRecolteGateway } from '../api/declaration-recolte.gateway';

/** Adaptateur HTTP du port : ressource /declaration_recolte de l'API. */
export const declarationRecolteHttp: DeclarationRecolteGateway = {
  list: () => http.get<DeclarationRecolte[]>("/declaration_recolte"),
  create: (input) => http.post<DeclarationRecolte>("/declaration_recolte", input),
  update: (id, input) => http.put<DeclarationRecolte>(`/declaration_recolte/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/declaration_recolte/${encodeURIComponent(id)}`),
};

import { http } from '../../../shared/api';
import type { DeclarationRecolte } from '../model/declaration-recolte';
import type { DeclarationEnregistree, LigneDeclarationSaisie, ReglagesDrSv8 } from '../model/saisie-declarations';
import type { DeclarationRecolteGateway } from '../api/declaration-recolte.gateway';

/** Adaptateur HTTP du port : ressource /declaration_recolte de l'API. */
export const declarationRecolteHttp: DeclarationRecolteGateway = {
  list: () => http.get<DeclarationRecolte[]>("/declaration_recolte"),
  create: (input) => http.post<DeclarationRecolte>("/declaration_recolte", input),
  update: (id, input) => http.put<DeclarationRecolte>(`/declaration_recolte/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/declaration_recolte/${encodeURIComponent(id)}`),
  reglagesSaisie: () => http.get<ReglagesDrSv8>('/declaration_recolte/saisie/reglages'),
  lignesSaisie: ({ IDAPPORTEURS, CAMPAGNE }) =>
    http.get<LigneDeclarationSaisie[]>(`/declaration_recolte/saisie?IDAPPORTEURS=${IDAPPORTEURS}&CAMPAGNE=${CAMPAGNE}`),
  enregistrerSaisie: (saisie) => http.post<DeclarationEnregistree>('/declaration_recolte/saisie', saisie),
  // La question d'origine est posée par l'écran avant l'appel : la demande part confirmée.
  supprimerSaisie: (id) => http.post<void>(`/declaration_recolte/${encodeURIComponent(String(id))}/supprimer`, { confirme: true }),
};

import { http } from '../../../shared/api';
import type { ApporttypeProduitZonevitiTypevin, LigneComposition, ProduitPropose } from '../model/apporttype-produit-zoneviti-typevin';
import type { ApporttypeProduitZonevitiTypevinGateway } from '../api/apporttype-produit-zoneviti-typevin.gateway';

const RESSOURCE = '/apporttype_produit_zoneviti_typevin';

/** Adaptateur HTTP du port : ressource /apporttype_produit_zoneviti_typevin de l'API et opérations du lot (CONTRAT-LOT.md). */
export const apporttypeProduitZonevitiTypevinHttp: ApporttypeProduitZonevitiTypevinGateway = {
  list: () => http.get<ApporttypeProduitZonevitiTypevin[]>(RESSOURCE),
  create: (input) => http.post<ApporttypeProduitZonevitiTypevin>(RESSOURCE, input),
  update: (id, input) => http.put<ApporttypeProduitZonevitiTypevin>(`${RESSOURCE}/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`${RESSOURCE}/${encodeURIComponent(id)}`),
  composition: async (idApportType) =>
    (await http.get<{ elements: LigneComposition[] }>(`${RESSOURCE}/composition?IDAPPORT_TYPE=${encodeURIComponent(String(idApportType))}`)).elements,
  produitsProposes: async () => (await http.get<{ elements: ProduitPropose[] }>(`${RESSOURCE}/produits-proposes`)).elements,
  enregistrerComposition: async (demande, confirme = false) =>
    (await http.post<{ elements: LigneComposition[] }>(`${RESSOURCE}/enregistrer-composition${confirme ? '?confirme=true' : ''}`, demande)).elements,
};

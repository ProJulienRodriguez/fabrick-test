import { http } from '../../../shared/api';
import type { ZoneViticole } from '../model/zone-viticole';
import type { ZoneViticoleGateway } from '../api/zone-viticole.gateway';

/** Adaptateur HTTP du port : ressource /zone_viticole de l'API. */
export const zoneViticoleHttp: ZoneViticoleGateway = {
  list: () => http.get<ZoneViticole[]>("/zone_viticole"),
  create: (input) => http.post<ZoneViticole>("/zone_viticole", input),
  update: (id, input) => http.put<ZoneViticole>(`/zone_viticole/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/zone_viticole/${encodeURIComponent(id)}`),
};

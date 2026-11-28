import { http } from '../../../shared/api';
import type { Clients } from '../model/clients';
import type { ClientsGateway } from '../api/clients.gateway';

/** Adaptateur HTTP du port : ressource /clients de l'API. */
export const clientsHttp: ClientsGateway = {
  list: () => http.get<Clients[]>("/clients"),
  create: (input) => http.post<Clients>("/clients", input),
  update: (id, input) => http.put<Clients>(`/clients/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/clients/${encodeURIComponent(id)}`),
};

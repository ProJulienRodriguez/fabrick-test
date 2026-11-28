import { http } from '../../../shared/api';
import type { Cuves } from '../model/cuves';
import type { CuvesGateway } from '../api/cuves.gateway';

/** Adaptateur HTTP du port : ressource /cuves de l'API. */
export const cuvesHttp: CuvesGateway = {
  list: () => http.get<Cuves[]>("/cuves"),
  create: (input) => http.post<Cuves>("/cuves", input),
  update: (id, input) => http.put<Cuves>(`/cuves/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/cuves/${encodeURIComponent(id)}`),
};

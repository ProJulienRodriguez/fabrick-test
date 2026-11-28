import { http } from '../../../shared/api';
import type { PartsTypes } from '../model/parts-types';
import type { PartsTypesGateway } from '../api/parts-types.gateway';

/** Adaptateur HTTP du port : ressource /parts_types de l'API. */
export const partsTypesHttp: PartsTypesGateway = {
  list: () => http.get<PartsTypes[]>("/parts_types"),
  create: (input) => http.post<PartsTypes>("/parts_types", input),
  update: (id, input) => http.put<PartsTypes>(`/parts_types/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/parts_types/${encodeURIComponent(id)}`),
};

import { http } from '../../../shared/api';
import type { Sv8Volume } from '../model/sv8-volume';
import type { Sv8VolumeGateway } from '../api/sv8-volume.gateway';

/** Adaptateur HTTP du port : ressource /sv8_volume de l'API. */
export const sv8VolumeHttp: Sv8VolumeGateway = {
  list: () => http.get<Sv8Volume[]>("/sv8_volume"),
  create: (input) => http.post<Sv8Volume>("/sv8_volume", input),
  update: (id, input) => http.put<Sv8Volume>(`/sv8_volume/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/sv8_volume/${encodeURIComponent(id)}`),
};

import { http } from '../../../shared/api';
import type { Messageseditions } from '../model/messageseditions';
import type { MessageseditionsGateway } from '../api/messageseditions.gateway';

/** Adaptateur HTTP du port : ressource /messageseditions de l'API. */
export const messageseditionsHttp: MessageseditionsGateway = {
  list: () => http.get<Messageseditions[]>("/messageseditions"),
  create: (input) => http.post<Messageseditions>("/messageseditions", input),
  update: (id, input) => http.put<Messageseditions>(`/messageseditions/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/messageseditions/${encodeURIComponent(id)}`),
};

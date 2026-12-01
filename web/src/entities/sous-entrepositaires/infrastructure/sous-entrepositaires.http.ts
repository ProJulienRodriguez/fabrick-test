import { http } from '../../../shared/api';
import type { SousEntrepositaires } from '../model/sous-entrepositaires';
import type { SousEntrepositairesGateway } from '../api/sous-entrepositaires.gateway';

const chemin = (id: string) => `/sous_entrepositaires/${encodeURIComponent(id)}`;

/** Adaptateur HTTP du port : ressource /sous_entrepositaires de l'API et ses cas d'usage (CONTRAT-LOT.md). */
export const sousEntrepositairesHttp: SousEntrepositairesGateway = {
  list: () => http.get<SousEntrepositaires[]>("/sous_entrepositaires"),
  create: (input) => http.post<SousEntrepositaires>("/sous_entrepositaires", input),
  update: (id, input) => http.put<SousEntrepositaires>(chemin(id), input),
  remove: (id) => http.remove(chemin(id)),
  duSite: async (idSite) => {
    // À reprendre : taille de page par défaut du serveur (cœur commun `lecture.ts`, absent de l'espace) ; au-delà, les
    // sous-entrepositaires suivants ne sont pas lus.
    const parametres = new URLSearchParams({ IDSITES_DISTILLERIES: String(idSite) });
    return (await http.get<{ elements: SousEntrepositaires[] }>(`/sous_entrepositaires/page?${parametres.toString()}`)).elements;
  },
  supprimer: (id) => http.post<void>(`${chemin(id)}/supprimer?confirme=true`, {}),
};

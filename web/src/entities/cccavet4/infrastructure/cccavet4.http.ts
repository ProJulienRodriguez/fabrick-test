import { http } from '../../../shared/api';
import type { Cccavet4, PageCccavet4, RibDuBban } from '../model/cccavet4';
import type { ResultatSelectionRapide } from '../model/selection-rapide';
import type { Cccavet4Gateway } from '../api/cccavet4.gateway';

const chemin = (id: string) => `/cccavet4/${encodeURIComponent(id)}`;
const confirmation = (confirme: boolean) => (confirme ? '?confirme=true' : '');

/** Adaptateur HTTP du port : ressource /cccavet4 de l'API et ses cas d'usage (CONTRAT-LOT.md). */
export const cccavet4Http: Cccavet4Gateway = {
  list: () => http.get<Cccavet4[]>("/cccavet4"),
  create: (input) => http.post<Cccavet4>("/cccavet4", input),
  update: (id, input) => http.put<Cccavet4>(chemin(id), input),
  remove: (id) => http.remove(chemin(id)),
  get: (id) => http.get<Cccavet4>(chemin(id)),
  deLApporteur: async (idApporteur) => {
    const parametres = new URLSearchParams({ IDAPPORTEURS: String(idApporteur), tri: 'T4RIBNO', sens: 'asc' });
    return (await http.get<PageCccavet4>(`/cccavet4/page?${parametres.toString()}`)).elements;
  },
  controler: async (fiche) => (await http.post<{ questions: string[] }>('/cccavet4/controler', fiche)).questions,
  creer: (fiche, confirme) => http.post<Cccavet4>(`/cccavet4/creer${confirmation(confirme)}`, fiche),
  modifier: (id, fiche, confirme) => http.post<Cccavet4>(`${chemin(id)}/modifier${confirmation(confirme)}`, fiche),
  supprimer: (id) => http.post<void>(`${chemin(id)}/supprimer?confirme=true`, {}),
  ribDuBban: (codePays, bban) => http.post<RibDuBban>('/cccavet4/maj-rib', { T4IBANCodePays: codePays, T4IBANBBAN: bban }),
  simulerSelectionRapide: (etat) => http.post<ResultatSelectionRapide>('/apporteurs/selection-rapide', etat),
  validerSelectionRapide: (etat) => http.post<ResultatSelectionRapide>('/apporteurs/selection-rapide/valider', etat),
};

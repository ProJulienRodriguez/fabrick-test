import { http } from '../../../shared/api';
import type { PartsHistoriqueMvt } from '../model/parts-historique-mvt';
import type { LigneControleSurDr, ReponseExportAg } from '../model/traitements';
import type { PartsHistoriqueMvtGateway } from '../api/parts-historique-mvt.gateway';

/*
 * À reprendre : le client HTTP du socle ne transmet que le message de l'erreur, pas son statut ni son `code` ;
 * les réponses 409 du contrat (CONTRAT-LOT.md, « Conventions ») se reconnaissent donc à leur message.
 */

/** Question d'origine de la suppression de la sélection (409 `confirmation_requise`). */
const QUESTION_SUPPRESSION = 'Confirmez vous la suppression des lignes sélectionnées ?';
/** Question de la demande d'autorisation (409 `autorisation_requise`). */
const QUESTION_MOT_DE_PASSE = 'Mot de passe :';

function messageDe(cause: unknown): string {
  return cause instanceof Error ? cause.message.replace(/\r\n/g, '\n') : '';
}

/** Adaptateur HTTP du port : ressource /parts_historique_mvt de l'API. */
export const partsHistoriqueMvtHttp: PartsHistoriqueMvtGateway = {
  list: () => http.get<PartsHistoriqueMvt[]>("/parts_historique_mvt"),
  create: (input) => http.post<PartsHistoriqueMvt>("/parts_historique_mvt", input),
  update: (id, input) => http.put<PartsHistoriqueMvt>(`/parts_historique_mvt/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/parts_historique_mvt/${encodeURIComponent(id)}`),
  creer: (input) => http.post<PartsHistoriqueMvt>('/parts_historique_mvt/creer', input),
  modifier: (id, input) => http.post<PartsHistoriqueMvt>(`/parts_historique_mvt/${encodeURIComponent(id)}/modifier`, input),
  supprimerSelection: async (ids, confirme) => {
    try {
      await http.post<void>('/parts_historique_mvt/supprimer', confirme ? { ids: ids.map(String), confirme: true } : { ids: ids.map(String) });
      return { statut: 'fait' };
    } catch (cause) {
      const message = messageDe(cause);
      if (message.startsWith(QUESTION_SUPPRESSION)) return { statut: 'confirmation_requise', question: message };
      throw cause;
    }
  },
  devalider: async (id, motDePasse) => {
    try {
      const mouvement = await http.post<PartsHistoriqueMvt>(`/parts_historique_mvt/${encodeURIComponent(id)}/devalider`, { motDePasse });
      return { statut: 'fait', mouvement };
    } catch (cause) {
      const message = messageDe(cause);
      if (message.startsWith(QUESTION_MOT_DE_PASSE)) return { statut: 'autorisation_requise', question: message };
      throw cause;
    }
  },
  controleSurDr: ({ nombreRecoltes, partPourVolume, apporteurs }) => {
    const parametres = new URLSearchParams({ nombreRecoltes: String(nombreRecoltes), partPourVolume: String(partPourVolume) });
    if (apporteurs.length > 0) parametres.set('apporteurs', apporteurs.join(','));
    return http.get<LigneControleSurDr[]>(`/parts_historique_mvt/controle-sur-dr?${parametres.toString()}`);
  },
  exportAg: (campagne) => http.get<ReponseExportAg>(campagne ? `/parts_historique_mvt/export-ag?campagne=${encodeURIComponent(String(campagne))}` : '/parts_historique_mvt/export-ag'),
};

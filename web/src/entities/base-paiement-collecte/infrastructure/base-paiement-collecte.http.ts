import { http } from '../../../shared/api';
import type { BasePaiementCollecte } from '../model/base-paiement-collecte';
import type { LigneCollecteSaisie, ResultatSuppressionCollecte } from '../model/saisie-collecte';
import type { BasePaiementCollecteGateway } from '../api/base-paiement-collecte.gateway';

/**
 * Début de la question d'origine de Supp_COLLECTE (docs/origine/zi_collecte.md l. 415), rendue en 409
 * `confirmation_requise`. Le client HTTP du socle ne transmet que le message : la question se reconnaît à son texte.
 */
const QUESTION_SUPPRESSION = 'Confirmez-vous la suppression de la ligne de collecte de ';

/** Adaptateur HTTP du port : ressource /base_paiement_collecte de l'API. */
export const basePaiementCollecteHttp: BasePaiementCollecteGateway = {
  list: () => http.get<BasePaiementCollecte[]>("/base_paiement_collecte"),
  create: (input) => http.post<BasePaiementCollecte>("/base_paiement_collecte", input),
  update: (id, input) => http.put<BasePaiementCollecte>(`/base_paiement_collecte/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/base_paiement_collecte/${encodeURIComponent(id)}`),
  lignesSaisie: ({ IDAPPORTEURS, CAMPAGNE }) =>
    http.get<LigneCollecteSaisie[]>(`/base_paiement_collecte/saisie?IDAPPORTEURS=${IDAPPORTEURS}&CAMPAGNE=${CAMPAGNE}`),
  enregistrerSaisie: async (saisie) =>
    (await http.post<{ collecte: BasePaiementCollecte | null }>('/base_paiement_collecte/saisie', saisie)).collecte,
  supprimerSaisie: async (id, confirme) => {
    try {
      await http.post<void>(`/base_paiement_collecte/${encodeURIComponent(String(id))}/supprimer`, { confirme });
      return { statut: 'faite' } satisfies ResultatSuppressionCollecte;
    } catch (cause) {
      if (cause instanceof Error && cause.message.startsWith(QUESTION_SUPPRESSION)) {
        return { statut: 'confirmation_requise', question: cause.message } satisfies ResultatSuppressionCollecte;
      }
      throw cause;
    }
  },
};

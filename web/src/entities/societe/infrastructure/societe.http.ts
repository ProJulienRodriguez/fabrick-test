import { http } from '../../../shared/api';
import type { Societe } from '../model/societe';
import type { ConfirmationFinDeCampagne, ResultatFinDeCampagne } from '../model/fin-de-campagne';
import type { SocieteGateway } from '../api/societe.gateway';

/**
 * Questions de la fin de campagne, reconnues au début de leur message (CONTRAT-LOT.md).
 * À reprendre : le client HTTP du socle ne transmet que le message de l'erreur, pas son statut ni son
 * `code` (`confirmation_requise`, `autorisation_requise`) ; la question se reconnaît donc à son texte.
 */
const QUESTIONS: ReadonlyArray<[string, ConfirmationFinDeCampagne]> = [
  // [COM-R184]
  ['Vous allez effectuer la fin de campagne.', 'confirme'],
  // [COM-R185]
  ['ATTENTION : 2ème confirmation, ce choix est irréversible.', 'confirmeIrreversible'],
  // [COM-R187]
  ["Confirmez-vous le recalcul de la date de fin d'engagement des apporteurs ?", 'confirmeRecalculEngagement'],
];

/** [COM-R186] / [COM-R6] : demande du mot de passe de niveau (409 `autorisation_requise`). */
const QUESTION_MOT_DE_PASSE = 'Mot de passe :';

/** Première ligne du message (la question) et lignes suivantes (le détail), comme le `OuiNon` d'origine. */
function decouper(message: string): { question: string; detail: string } {
  const lignes = message.split(/\r?\n/);
  return { question: lignes[0] ?? '', detail: lignes.slice(1).join('\n') };
}

function lireRefus(cause: unknown): ResultatFinDeCampagne {
  if (!(cause instanceof Error)) throw cause;
  const message = cause.message;
  if (message.startsWith(QUESTION_MOT_DE_PASSE)) {
    return { statut: 'autorisation_requise', ...decouper(message) };
  }
  const question = QUESTIONS.find(([debut]) => message.startsWith(debut));
  if (question) {
    return { statut: 'confirmation_requise', drapeau: question[1], ...decouper(message) };
  }
  throw cause;
}

/** Adaptateur HTTP du port : ressource /societe de l'API. */
export const societeHttp: SocieteGateway = {
  list: () => http.get<Societe[]>("/societe"),
  create: (input) => http.post<Societe>("/societe", input),
  update: (id, input) => http.put<Societe>(`/societe/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/societe/${encodeURIComponent(id)}`),
  finDeCampagne: async (demande) => {
    try {
      await http.post<void>('/societe/fin-de-campagne', demande);
      return { statut: 'faite' } satisfies ResultatFinDeCampagne;
    } catch (cause) {
      return lireRefus(cause);
    }
  },
};

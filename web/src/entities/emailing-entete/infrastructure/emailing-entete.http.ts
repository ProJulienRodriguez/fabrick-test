import { http } from '../../../shared/api';
import type { EmailingEntete } from '../model/emailing-entete';
import type { ModeEnvoi, ResultatEnvoi } from '../model/envoi';
import type { EmailingEnteteGateway } from '../api/emailing-entete.gateway';

/*
 * À reprendre : le client HTTP du socle ne transmet que le message de l'erreur, pas son statut ni son `code` ;
 * les réponses 409 `confirmation_requise` (CONTRAT-LOT.md, « Conventions ») se reconnaissent donc à leur message.
 */

/** Questions d'origine de « Envoyer » : [COU-R19] (modes 1 et 3) et [COU-R28] (mode 2). */
const QUESTIONS_ENVOI = ["Voulez-vous lancer l'envoi des emails ?", 'Voulez-vous lancer la génération des fichiers pour Jade ?'];

function messageDe(cause: unknown): string {
  return cause instanceof Error ? cause.message.replace(/\r\n/g, '\n') : '';
}

/** Adaptateur HTTP du port : ressource /emailing_entete de l'API. */
export const emailingEnteteHttp: EmailingEnteteGateway = {
  list: () => http.get<EmailingEntete[]>("/emailing_entete"),
  create: (input) => http.post<EmailingEntete>("/emailing_entete", input),
  update: (id, input) => http.put<EmailingEntete>(`/emailing_entete/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/emailing_entete/${encodeURIComponent(id)}`),
  modeEnvoi: async () => (await http.get<{ modeEnvoi: ModeEnvoi }>('/emailing_entete/mode-envoi')).modeEnvoi,
  envoyer: async (corps, confirme) => {
    const chemin = confirme ? '/emailing_entete/envoyer?confirme=true' : '/emailing_entete/envoyer';
    try {
      return { statut: 'fait', resultat: await http.post<ResultatEnvoi>(chemin, confirme ? { ...corps, confirme: true } : corps) };
    } catch (cause) {
      const message = messageDe(cause);
      if (!confirme && QUESTIONS_ENVOI.some((question) => message.startsWith(question))) {
        return { statut: 'confirmation_requise', question: message };
      }
      throw cause;
    }
  },
};

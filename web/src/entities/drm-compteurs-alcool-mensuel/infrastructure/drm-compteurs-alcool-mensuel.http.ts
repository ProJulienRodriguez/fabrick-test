import { http } from '../../../shared/api';
import {
  questionDepotDrm,
  type DrmCompteursAlcoolMensuel,
  type EtatDepotDrm,
  type IssueDepotDrm,
  type QuestionValidationDepotDrm,
  type ReponseControleDrm,
  type ReponseGenererDrm,
} from '../model/drm-compteurs-alcool-mensuel';
import type { DrmCompteursAlcoolMensuelGateway } from '../api/drm-compteurs-alcool-mensuel.gateway';

/*
 * À reprendre : le client HTTP du socle ne transmet que le message de l'erreur, pas son statut ni son `code` ;
 * les réponses 409 du contrat (CONTRAT-LOT.md, « Conventions ») se reconnaissent donc à leur message.
 */

function messageDe(cause: unknown): string {
  return cause instanceof Error ? cause.message.replace(/\r\n/g, '\n') : '';
}

/** Appel d'un cas d'usage du dépôt de la DRM : état relu, ou question à poser ; toute autre erreur est relancée. */
async function issueDepot(chemin: string, corps: object): Promise<IssueDepotDrm> {
  try {
    const etat = await http.post<EtatDepotDrm>(chemin, corps);
    return { statut: 'fait', etat };
  } catch (cause) {
    const question = questionDepotDrm(messageDe(cause));
    if (question) return question;
    throw cause;
  }
}

/** Adaptateur HTTP du port : ressource /drm_compteurs_alcool_mensuel de l'API et ses cas d'usage (CONTRAT-LOT.md). */
export const drmCompteursAlcoolMensuelHttp: DrmCompteursAlcoolMensuelGateway = {
  list: () => http.get<DrmCompteursAlcoolMensuel[]>("/drm_compteurs_alcool_mensuel"),
  create: (input) => http.post<DrmCompteursAlcoolMensuel>("/drm_compteurs_alcool_mensuel", input),
  update: (id, input) => http.put<DrmCompteursAlcoolMensuel>(`/drm_compteurs_alcool_mensuel/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/drm_compteurs_alcool_mensuel/${encodeURIComponent(id)}`),
  controlerDrm: (corps) => http.post<ReponseControleDrm>("/drm_compteurs_alcool_mensuel/controler-drm", corps),
  genererDrm: (corps) => http.post<ReponseGenererDrm>("/drm_compteurs_alcool_mensuel/generer-drm", corps),
  lireDepotDrm: () => http.get<EtatDepotDrm>("/drm_compteurs_alcool_mensuel/depot-drm"),
  questionValidationDepotDrm: (corps) =>
    http.get<QuestionValidationDepotDrm>(
      corps.moisAValider
        ? `/drm_compteurs_alcool_mensuel/valider-depot-drm/question?moisAValider=${encodeURIComponent(corps.moisAValider)}`
        : '/drm_compteurs_alcool_mensuel/valider-depot-drm/question',
    ),
  validerDepotDrm: (corps) => issueDepot('/drm_compteurs_alcool_mensuel/valider-depot-drm', corps),
  devaliderDepotDrm: (corps) => issueDepot('/drm_compteurs_alcool_mensuel/devalider-depot-drm', corps),
};

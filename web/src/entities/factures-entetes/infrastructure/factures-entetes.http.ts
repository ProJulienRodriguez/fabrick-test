import { http } from '../../../shared/api';
import type { FacturesEntetes } from '../model/factures-entetes';
import type { ControlePrefacture } from '../model/facturation';
import type { EcrituresGenerees, PrefactureCalculee, Resultat, VirementCree } from '../model/traitements';
import type { FacturesEntetesGateway } from '../api/factures-entetes.gateway';

/*
 * À reprendre : le client HTTP du socle ne transmet que le message de l'erreur, pas son statut ni son `code` ;
 * les réponses 409 du contrat (CONTRAT-LOT.md, « Conventions ») se reconnaissent donc à leur message.
 */

/** Message 409 `avertissements_a_confirmer` (feux orange, CONTRAT-LOT.md « Conventions »). */
const MESSAGE_AVERTISSEMENTS = 'Il y a des avertissements.';
/** Débuts des questions d'origine rendues en 409 `confirmation_requise`, par traitement. */
const QUESTIONS_LOT = ['Confirmez-vous le passage de '];
const QUESTIONS_PREFACTURES = ['Confirmez-vous la génération des préfactures'];
const QUESTIONS_VIREMENT = ['Confirmez-vous la génération du virement', 'Il manque des informations essentielles'];
const QUESTIONS_ECRITURES = ['Confirmez-vous la génération comptable', 'Des filtres ont été apposés'];

function messageDe(cause: unknown): string {
  return cause instanceof Error ? cause.message.replace(/\r\n/g, '\n') : '';
}

/** Appel d'un traitement : une question d'origine reconnue devient une issue à traiter, toute autre erreur remonte. */
async function avecQuestion<T>(appel: () => Promise<T>, debuts: string[]): Promise<Resultat<T>> {
  try {
    return { statut: 'fait', resultat: await appel() };
  } catch (cause) {
    const message = messageDe(cause);
    if (debuts.some((debut) => message.startsWith(debut))) return { statut: 'confirmation_requise', question: message };
    throw cause;
  }
}

/** Adaptateur HTTP du port : ressource /factures_entetes de l'API. */
export const facturesEntetesHttp: FacturesEntetesGateway = {
  list: () => http.get<FacturesEntetes[]>("/factures_entetes"),
  create: (input) => http.post<FacturesEntetes>("/factures_entetes", input),
  update: (id, input) => http.put<FacturesEntetes>(`/factures_entetes/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/factures_entetes/${encodeURIComponent(id)}`),
  controlerPrefacture: (demande) => http.post<ControlePrefacture>('/factures_entetes/controler-prefacture', demande),
  generer: async (idPrefacture, confirmeAvertissements) => {
    const corps = confirmeAvertissements ? { IDPREFACTURES_ENTETES: idPrefacture, confirmeAvertissements: true } : { IDPREFACTURES_ENTETES: idPrefacture };
    const issue = await avecQuestion(() => http.post<FacturesEntetes>('/factures_entetes/generer', corps), [MESSAGE_AVERTISSEMENTS]);
    return issue.statut === 'fait' ? { statut: 'genere', facture: issue.resultat } : { statut: 'avertissements_a_confirmer', message: issue.question };
  },
  genererLot: async (demande) => {
    const issue = await avecQuestion(() => http.post<{ factures: FacturesEntetes[] }>('/factures_entetes/generer-lot', demande), QUESTIONS_LOT);
    return issue.statut === 'fait' ? { statut: 'genere', factures: issue.resultat.factures } : issue;
  },
  calculerPrefactures: async (demande) => (await http.post<{ prefactures: PrefactureCalculee[] }>('/factures_entetes/calculer-prefactures', demande)).prefactures,
  genererPrefactures: (demande) => avecQuestion(() => http.post<{ nombre: number }>('/factures_entetes/generer-prefactures', demande), QUESTIONS_PREFACTURES),
  calculerPrefacture: (demande) => http.post<PrefactureCalculee>('/factures_entetes/calculer-prefacture', demande),
  enregistrerPrefacture: (demande) => avecQuestion(() => http.post<PrefactureCalculee>('/factures_entetes/enregistrer-prefacture', demande), [MESSAGE_AVERTISSEMENTS]),
  creerVirement: (demande) => avecQuestion(() => http.post<VirementCree>('/factures_entetes/creer-virement', demande), QUESTIONS_VIREMENT),
  genererEcritures: (demande) => avecQuestion(() => http.post<EcrituresGenerees>('/factures_entetes/generer-ecritures', demande), QUESTIONS_ECRITURES),
};

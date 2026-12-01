import { http } from '../../../shared/api';
import type { EtapeConfirmationSuppression, FeuOperation, OperationValidee, ResultatAutorisation, ResultatSuppression, ResultatValidation } from '../model/actions-operations';
import type { ApportAGenerer, FiltreApportsAGenerer, OperationApportPreparee } from '../model/generation-apports';
import type { OperationsEntetes } from '../model/operations-entetes';
import type { OperationsEntetesGateway } from '../api/operations-entetes.gateway';

/*
 * À reprendre : le client HTTP du socle ne transmet que le message de l'erreur, pas son statut ni son
 * `code` ; les refus 409 du contrat (confirmation_requise, avertissements_a_confirmer,
 * autorisation_requise) se reconnaissent donc à leur message (CONTRAT-LOT.md).
 */

/** 409 `avertissements_a_confirmer`. */
const QUESTION_AVERTISSEMENTS = 'Il y a des avertissements.\nValider ?';
/** 409 `confirmation_requise` de la validation ([OPE-R68] et suivantes). */
const QUESTION_VALIDATION = "Confirmez-vous la validation de l'opération ?";
/** 409 `autorisation_requise` ([COM-R6]). */
const QUESTION_MOT_DE_PASSE = 'Mot de passe :';
/** 400 de l'autorisation de niveau 3 du compteur alcoolique ([COM-R6], [OPE-R65]). */
const REFUS_NIVEAU_3 = 'Accès protégé niveau 3 refusé.';
/** Débuts des questions 409 `confirmation_requise` de la suppression ([COM-R107]), dans l'ordre des refus. */
const QUESTIONS_SUPPRESSION: Array<[string, EtapeConfirmationSuppression]> = [
  ['Les opérations de distillation et de repasse modifient', 'confirmeCompteurs'],
  ["Confirmez-vous la suppression complète de l'opération N°", 'confirme'],
  ["La suppression de l'opération N°", 'confirmeIrreversible'],
];

function messageDe(cause: unknown): string | undefined {
  return cause instanceof Error ? cause.message : undefined;
}

/** Le message des avertissements peut arriver avec un retour chariot ou une fin de ligne Windows. */
function estQuestionAvertissements(message: string): boolean {
  return message.replace(/\r\n/g, '\n') === QUESTION_AVERTISSEMENTS;
}

/** Paramètres de la lecture des apports à générer ; une liste passe en valeurs séparées par des virgules. */
function requeteApports(filtre: FiltreApportsAGenerer): string {
  const parametres = new URLSearchParams();
  if (filtre.sites.length > 0) parametres.set('sites', filtre.sites.join(','));
  if (filtre.du) parametres.set('du', filtre.du);
  if (filtre.au) parametres.set('au', filtre.au);
  if (filtre.typeMLV) parametres.set('typeMLV', filtre.typeMLV);
  if (filtre.typesApport.length > 0) parametres.set('typesApport', filtre.typesApport.join(','));
  const texte = parametres.toString();
  return texte ? `?${texte}` : '';
}

/** Adaptateur HTTP du port : ressource /operations_entetes de l'API. */
export const operationsEntetesHttp: OperationsEntetesGateway = {
  list: () => http.get<OperationsEntetes[]>("/operations_entetes"),
  get: (id) => http.get<OperationsEntetes>(`/operations_entetes/${encodeURIComponent(id)}`),
  create: (input) => http.post<OperationsEntetes>("/operations_entetes", input),
  update: (id, input) => http.put<OperationsEntetes>(`/operations_entetes/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/operations_entetes/${encodeURIComponent(id)}`),
  controler: async (operation) => (await http.post<{ feux: FeuOperation[] }>('/operations_entetes/controler', operation)).feux,
  valider: async (operation) => {
    try {
      const enregistree = await http.post<OperationValidee>('/operations_entetes/valider', operation);
      return { statut: 'validee', operation: enregistree } satisfies ResultatValidation;
    } catch (cause) {
      const message = messageDe(cause);
      if (message !== undefined && estQuestionAvertissements(message)) {
        return { statut: 'avertissements_a_confirmer', question: message } satisfies ResultatValidation;
      }
      if (message === QUESTION_VALIDATION) {
        return { statut: 'confirmation_requise', question: message } satisfies ResultatValidation;
      }
      throw cause;
    }
  },
  supprimer: async (id, demande) => {
    try {
      await http.post<void>(`/operations_entetes/${encodeURIComponent(id)}/supprimer`, demande);
      return { statut: 'supprimee' } satisfies ResultatSuppression;
    } catch (cause) {
      const message = messageDe(cause);
      if (message === QUESTION_MOT_DE_PASSE) {
        return { statut: 'autorisation_requise', question: message } satisfies ResultatSuppression;
      }
      const etape = QUESTIONS_SUPPRESSION.find(([debut]) => message?.startsWith(debut))?.[1];
      if (message !== undefined && etape) {
        return { statut: 'confirmation_requise', etape, question: message } satisfies ResultatSuppression;
      }
      throw cause;
    }
  },
  autoriserCompteur: async (motDePasse) => {
    try {
      await http.post<void>('/operations_entetes/autoriser_compteur', motDePasse === undefined ? {} : { motDePasse });
      return { statut: 'accordee' } satisfies ResultatAutorisation;
    } catch (cause) {
      const message = messageDe(cause);
      if (message === QUESTION_MOT_DE_PASSE) {
        return { statut: 'autorisation_requise', question: message } satisfies ResultatAutorisation;
      }
      if (message === REFUS_NIVEAU_3) {
        return { statut: 'refusee', message } satisfies ResultatAutorisation;
      }
      throw cause;
    }
  },
  /* À reprendre : routes de la décision du référent technique (lot L2), pas encore au contrat du module. */
  apportsAGenerer: (filtre) => http.get<ApportAGenerer[]>(`/operations_entetes/apports_a_generer${requeteApports(filtre)}`),
  preparerGenerationApports: async (demande) =>
    (await http.post<{ operations: OperationApportPreparee[] }>('/operations_entetes/generer_apports/preparer', demande)).operations,
};

import { http } from '../../../shared/api';
import type { Apports } from '../model/apports';
import type { CompteRenduBonification, FiltresApports, PageApports } from '../model/bonification';
import type { ApportsGateway } from '../api/apports.gateway';

/*
 * À reprendre : le client HTTP du socle ne transmet que le message de l'erreur, pas son statut ni son `code` ;
 * les réponses 409 de la bonification (CONTRAT-LOT.md, `POST /api/apports/bonification-degre`) se reconnaissent
 * donc au début de leur message d'origine.
 */

/** [COM-R43] question d'origine « Appliquer les bonifications à N apporteurs, sur M apports? ». */
const DEBUT_CONFIRMATION = 'Appliquer les bonifications à';
/** [COM-R44] message d'origine du verrou des apports. */
const DEBUT_VERROU = 'Le verrouillage des apports a échoué';

function messageDe(cause: unknown): string {
  return cause instanceof Error ? cause.message.replace(/\r\n/g, '\n') : '';
}

function cheminPage(filtres: FiltresApports): string {
  const parametres = new URLSearchParams({ page: String(filtres.page), taille: String(filtres.taille) });
  if (filtres.CAMPAGNE !== undefined) parametres.set('CAMPAGNE', String(filtres.CAMPAGNE));
  if (filtres.IDAPPORT_TYPE !== undefined) parametres.set('IDAPPORT_TYPE', String(filtres.IDAPPORT_TYPE));
  if (filtres.TypeMLV !== undefined) parametres.set('TypeMLV', filtres.TypeMLV);
  return `/apports/page?${parametres.toString()}`;
}

/** Adaptateur HTTP du port : ressource /apports de l'API. */
export const apportsHttp: ApportsGateway = {
  list: () => http.get<Apports[]>("/apports"),
  create: (input) => http.post<Apports>("/apports", input),
  update: (id, input) => http.put<Apports>(`/apports/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/apports/${encodeURIComponent(id)}`),
  page: (filtres) => http.get<PageApports>(cheminPage(filtres)),
  appliquerBonification: async (demande, confirme) => {
    try {
      const corps = confirme ? { ...demande, confirme: true } : demande;
      return { statut: 'fait', resultat: await http.post<CompteRenduBonification>('/apports/bonification-degre', corps) };
    } catch (cause) {
      const message = messageDe(cause);
      if (!confirme && message.startsWith(DEBUT_CONFIRMATION)) return { statut: 'confirmation_requise', question: message };
      if (message.startsWith(DEBUT_VERROU)) return { statut: 'verrou', question: message };
      throw cause;
    }
  },
};

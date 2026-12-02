import { BusinessError } from '../../../../core/errors/business-error';

/*
 * Procedures_Globales_ClientX.ZRechercheAvecBlocage(APPORTS, IDAPPORTS, nId) (docs/origine/procedures-3.md l. 441-464) :
 * - [COM-R12] apport introuvable : renvoie Faux (l'appelant décide) ;
 * - apport bloqué par un autre poste : info « L'apport n° … du JJ/MM/AAAA est en cours de modification sur un autre
 *   poste », puis nouvel essai. Par l'API, le nouvel essai est une nouvelle demande : refus en conflit (409).
 */

const jjmmaaaa = (date: string | null | undefined): string => {
  const chiffres = (date ?? '').replace(/-/g, '').slice(0, 8);
  return chiffres.length === 8 ? `${chiffres.slice(6, 8)}/${chiffres.slice(4, 6)}/${chiffres.slice(0, 4)}` : '';
};

export function messageApportBloque(apport: { NUM_APPORT?: string | null; DATE?: string | null }): string {
  return `L'apport n° ${apport.NUM_APPORT ?? ''} du ${jjmmaaaa(apport.DATE)} est en cours de modification sur un autre poste`;
}

/**
 * [COM-R44] [APP-R48] HBloqueFichier(APPORTS, …) en échec : OuiNon("Le verrouillage des apports a échoué", "Un autre
 * poste doit être en train de travailler sur les apports", "Voulez vous réessayer?"). Réessayer = renvoyer la demande ;
 * refus en conflit (409), la transaction est annulée.
 */
export const MESSAGE_VERROUILLAGE_APPORTS =
  'Le verrouillage des apports a échoué\nUn autre poste doit être en train de travailler sur les apports\nVoulez vous réessayer?';

export function refuserVerrouillageApports(): never {
  throw new BusinessError('conflict', MESSAGE_VERROUILLAGE_APPORTS);
}

export function refuserApportBloque(apport: { NUM_APPORT?: string | null; DATE?: string | null }): never {
  throw new BusinessError('conflict', messageApportBloque(apport));
}

import { BusinessError } from '../../../../core/errors/business-error';
import type { ReponseBeeFact } from '../facture-achat';

/*
 * Règles d'origine : Gestion_BeeFact.GBEEFACT_IN_Envoie_RequetteHTTP_Avec_Token (l. 44 et 46) et
 * Gestion_BeeFact.GBEEFACT_IN_Genere_Token (l. 38), docs/origine/procedures.md. Chaque appel à Bee-Fact des écrans du lot
 * passe par elles. Zerreur("405", "Requête refusée par Bee-Fact") affiche ses paramètres sur deux lignes.
 *
 * Le renouvellement du jeton sur un 401 (GBEEFACT_IN_Genere_Token puis nouvel envoi) est un mécanisme de transport :
 * il reste à l'adaptateur du port Bee-Fact, qui renvoie la réponse finale ; un 401 qui arrive ici est celui de
 * /api/login_check (jeton refusé).
 */

export const MESSAGE_BEE_FACT_401 = '401\nConnexion à Bee-Fact refusée';
export const MESSAGE_BEE_FACT_405 = '405\nRequête refusée par Bee-Fact';
export const MESSAGE_BEE_FACT_429 = '429\nDépassement du nombre de requêtes envoyées par minute';
/**
 * Message de la cible (absent de l'origine) : à l'origine, zErreur(ErreurInfo(errComplet)) affiche le détail technique
 * de l'échec HTTP, interdit dans un message destiné à l'utilisateur.
 */
export const MESSAGE_BEE_FACT_INJOIGNABLE = 'Bee-Fact ne répond pas.';

/** Lignes d'un message d'erreur Bee-Fact (« autre cas » : zErreur(jErreur.title, jErreur.status, jErreur.detail)). */
function lignesErreurBeeFact(reponse: ReponseBeeFact): string[] {
  const contenu = reponse.contenu;
  if (contenu !== null && typeof contenu === 'object' && !(contenu instanceof Uint8Array)) {
    const erreur = contenu as { title?: unknown; status?: unknown; detail?: unknown };
    const lignes = [erreur.title, erreur.status, erreur.detail]
      .filter((v) => v !== undefined && v !== null && String(v) !== '')
      .map(String);
    if (lignes.length > 0) return lignes;
  }
  return [String(reponse.codeEtat)];
}

/**
 * Réponse acceptée (CodeEtat = 200) ou refus avec le message d'origine :
 * 401 « 401 / Connexion à Bee-Fact refusée », 405 « 405 / Requête refusée par Bee-Fact »,
 * 429 « 429 / Dépassement du nombre de requêtes envoyées par minute », autre code : titre, statut et détail renvoyés.
 */
export function controlerReponseBeeFact(reponse: ReponseBeeFact): void {
  if (reponse.erreurDetectee) throw new BusinessError('invalid', MESSAGE_BEE_FACT_INJOIGNABLE);
  switch (reponse.codeEtat) {
    case 200:
      return;
    case 401:
      throw new BusinessError('invalid', MESSAGE_BEE_FACT_401);
    case 405:
      throw new BusinessError('invalid', MESSAGE_BEE_FACT_405);
    case 429:
      throw new BusinessError('invalid', MESSAGE_BEE_FACT_429);
    default:
      throw new BusinessError('invalid', lignesErreurBeeFact(reponse).join('\n'));
  }
}

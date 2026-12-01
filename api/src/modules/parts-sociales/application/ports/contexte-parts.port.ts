import type { SoldeApporteur } from '../../domain/rules/controle-sur-dr';
import type { CodeMouvement } from '../../domain/rules/saisie-mouvement';

/**
 * Lectures hors de PARTS_HISTORIQUE_MVT dont les règles du module ont besoin : codes mouvements (PARTS_CODEMVT),
 * code d'un apporteur (APPORTEURS, L10), campagne en cours (SOCIETE) et soldes de parts
 * (Gestion_Parts_Sociales.Renvoi_Solde_Parts_Sociales). Lecture seule ; aucune de ces tables n'est écrite ici.
 */
export abstract class ContextePartsPort {
  /** HLitRecherchePremier(PARTS_CODEMVT, IDPARTS_CODEMVT, id) : undefined si introuvable. */
  abstract codeMouvement(id: number): Promise<CodeMouvement | undefined>;
  /** APPORTEURS.CODE_APPORTEUR (Saisie_MC de la combo apporteur) : undefined si introuvable. */
  abstract codeApporteur(id: number): Promise<string | undefined>;
  /** Variables.nCampagneEnCours (SOCIETE.CampagneEnCours) : undefined si aucune société. */
  abstract campagneEnCours(): Promise<number | undefined>;
  /** Renvoi_Solde_Parts_Sociales(nIDAPPORTEURS, nCampagne) : SUM(DEBIT-CREDIT) des mouvements de CAMPAGNE <= nCampagne. */
  abstract soldeParts(idApporteur: number, campagne: number): Promise<number>;
  /** Requête de Contrôle des parts sociales sur déclaration de récolte.RAD_AFFICHE (l. 323-357) jointe aux apporteurs trouvés (l. 368-373). */
  abstract soldesPartsEtDr(premiereCampagne: number, apporteurs: readonly number[]): Promise<SoldeApporteur[]>;
}

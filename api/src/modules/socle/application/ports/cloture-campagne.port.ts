/** Demande de clôture d'une campagne, une fois les contrôles et confirmations de la fin de campagne passés. */
export interface DemandeClotureCampagne {
  idSociete: number;
  /** Campagne en cours de la société (SOCIETE.CampagneEnCours). */
  campagne: number;
  /** Date de clôture des parts lue (AAAAMMJJ). */
  dateCloturePartsValeur: string;
  /** Recalcul de la date de fin d'engagement des apporteurs confirmé ([COM-R187]). */
  recalculEngagement: boolean;
  utilisateur?: string;
}

/**
 * « Clôturer la campagne » (traitement de Menu.Menu_Fin_De_Campagne, source absente) : surface attendue
 * du lot propriétaire des campagnes (L16, décision « Menu_Fin_De_Campagne »), qui remplacera l'adaptateur provisoire.
 */
export abstract class ClotureCampagnePort {
  abstract cloturer(demande: DemandeClotureCampagne): Promise<void>;
}

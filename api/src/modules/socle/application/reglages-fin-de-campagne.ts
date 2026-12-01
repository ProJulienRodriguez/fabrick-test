/** Désignation d'un paramètre de SYS_PARAMS_DEFINITIONS. */
export interface CleParametre {
  famille: string;
  clef: string;
}

export interface ReglagesFinDeCampagne {
  /**
   * Paramètre portant la date de clôture des parts ([COM-R183]).
   * À reprendre : la paire (Famille, Clef) n'est donnée par aucun document de l'espace (code de
   * Menu.Menu_Fin_De_Campagne et export de SYS_PARAMS_DEFINITIONS absents ; décision « Quelles famille
   * et clé… »). Tant qu'elle est absente, la fin de campagne est refusée par [COM-R183], sans rien modifier.
   */
  dateCloturePartsCle: CleParametre | undefined;
  /** Durée d'engagement (Gestion_Apporteurs.RecalculDate_Fin_Engagement : Parametre_Lit("Dossier[Préférences]", "DureeEngagement")). */
  dureeEngagementCle: CleParametre;
  /** Niveau de Demande_Autorisation(3, "Fin de campagne", …). */
  niveauAutorisation: number;
}

/** Jeton d'injection des réglages de la fin de campagne. */
export const REGLAGES_FIN_DE_CAMPAGNE = 'REGLAGES_FIN_DE_CAMPAGNE';

/** Réglages de l'exploitation : définis à ce seul endroit. */
export const REGLAGES_FIN_DE_CAMPAGNE_EXPLOITATION: ReglagesFinDeCampagne = {
  dateCloturePartsCle: undefined,
  dureeEngagementCle: { famille: 'Dossier[Préférences]', clef: 'DureeEngagement' },
  niveauAutorisation: 3,
};

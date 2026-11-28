/** Table d'origine ETAT_FRAGRIMER_DETAIL : une ligne, telle que l'API la renvoie (/etat_fragrimer_detail). */
export interface EtatFragrimerDetail {
  IDETAT_FRAGRIMER_DETAIL?: number;
  IDETAT_FRAGRIMER_ENTETE?: number;
  IDAPPORTS?: number;
  VSI?: boolean;
  PDSAffecte?: number;
  VOLAffecte?: number;
  ALCPAffecte?: number;
  AlcObtenuAffecte?: number;
  AlcLivre?: number;
  DATEHEURE_MODIFICATION?: string;
}

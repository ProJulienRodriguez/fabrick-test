/** Table d'origine FACTURES_ENTETES : une ligne, telle que l'API la renvoie (/factures_entetes). */
export interface FacturesEntetes {
  IDFACTURES_ENTETES?: number;
  IDPREFACTURES_ENTETES?: number;
  NUM_FACTURE?: string;
  DATE_FACTURE?: string;
  PAYEE?: boolean;
  IDCCCAVET4?: number;
  IDVIREMENTS?: number;
  IDEXPORTS_COMPTABLES_FACTURE?: number;
  DATEHEURE_MODIFICATION?: string;
  IDEXPORTS_COMPTABLES_REGLEMENT?: number;
  NUM_PIECE_CPT_FACTURE?: string;
  NUM_PIECE_CPT_REGLEMENT?: string;
}

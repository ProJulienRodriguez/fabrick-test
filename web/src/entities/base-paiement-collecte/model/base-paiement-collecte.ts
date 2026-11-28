/** Table d'origine BASE_PAIEMENT_COLLECTE : une ligne, telle que l'API la renvoie (/base_paiement_collecte). */
export interface BasePaiementCollecte {
  IDBASE_PAIEMENT_COLLECTE?: number;
  IDAPPORTEURS?: number;
  CAMPAGNE?: number;
  ALCOOL?: number;
  TARIF?: number;
  MONTANT?: number;
  DATEHEURE_MODIFICATION?: string;
  IDPREFACTURES_ENTETES?: number;
}

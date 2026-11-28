/** Table d'origine BON_LIVRAISON : une ligne, telle que l'API la renvoie (/bon_livraison). */
export interface BonLivraison {
  IDBON_LIVRAISON?: number;
  CAMPAGNE?: number;
  IDAPPORTEURS?: number;
  IDTRANSPORTEURS?: number;
  IDPRODUITS?: number;
  IDSITES_DISTILLERIES?: number;
  QUANTITE?: number;
  CODEPOSTAL?: string;
  VILLE?: string;
  NUM_ENVELOPPE?: number;
  DATEHEURE_MODIFICATION?: string;
  DATE_ENVELOPPE?: string;
}

/** Table d'origine BON_LIVRAISON : une ligne. Chemin d'API /bon_livraison (openapi.json). */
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

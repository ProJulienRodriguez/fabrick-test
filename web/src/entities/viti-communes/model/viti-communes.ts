/** Table d'origine VITI_COMMUNES : une ligne, telle que l'API la renvoie (/viti_communes). */
export interface VitiCommunes {
  IDVITI_COMMUNES?: number;
  CODE?: string;
  NOM?: string;
  ZONE?: string;
  VITICULTURE?: string;
  SACI?: string;
  OBSERVATION?: string;
  IDVITI_RECETTES_DOUANES?: number;
  IDVITI_SERVICES?: number;
  DATEHEURE_MODIFICATION?: string;
}

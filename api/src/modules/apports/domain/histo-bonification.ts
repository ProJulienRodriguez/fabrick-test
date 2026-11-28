/** Table d'origine HISTO_BONIFICATION : une ligne. Chemin d'API /histo_bonification (openapi.json). */
export interface HistoBonification {
  IDHISTO_BONIFICATION?: number;
  DegreAvant?: number;
  DegreApres?: number;
  ALCPAvant?: number;
  ALCPApres?: number;
  IDAPPORTS?: number;
  DateHeureBonif?: string;
  IDHISTO_BONIFICATION_PRECEDENTE?: number;
  IDHISTO_BONIFICATION_SUIVANTE?: number;
}

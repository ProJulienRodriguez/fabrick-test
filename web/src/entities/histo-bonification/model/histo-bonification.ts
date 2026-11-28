/** Table d'origine HISTO_BONIFICATION : une ligne, telle que l'API la renvoie (/histo_bonification). */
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

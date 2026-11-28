/** Table d'origine BANQUES : une ligne, telle que l'API la renvoie (/banques). */
export interface Banques {
  IDBANQUES?: number;
  T4RIBBANQ?: string;
  T4RIBGUI?: string;
  T4RIBCPTE?: string;
  T4RIBCLE?: string;
  T4RIBTITU?: string;
  T4RIBNOMBANQ?: string;
  T4RIBADRBANQ?: string;
  T4RIBNO?: string;
  T4BICCodeBANQ?: string;
  T4BICCodeIsoPays?: string;
  T4BICLocalisation?: string;
  T4BICBranchCode?: string;
  T4IBANCodePays?: string;
  T4IBANCle?: string;
  T4IBANBBAN?: string;
  T4RUM?: string;
  T4RUMDATE?: string;
  T4FRST?: boolean;
  DATEHEURE_MODIFICATION?: string;
  NUM_CPT?: string;
  CODE_JOURNAL_CPT?: string;
  PREFIXE_CPT?: string;
  COMPTEUR_CPT?: number;
  Ville?: string;
  CodePostal?: string;
  IDPAYS?: number;
}

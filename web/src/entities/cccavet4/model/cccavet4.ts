/** Table d'origine CCCAVET4 : une ligne, telle que l'API la renvoie (/cccavet4). */
export interface Cccavet4 {
  IDCCCAVET4?: number;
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
  IDAPPORTEURS?: number;
  DATEHEURE_MODIFICATION?: string;
  CodePostal?: string;
  Ville?: string;
  IDPAYS?: number;
  AdresseSpecifique?: boolean;
}

/** R.I.B. tiré du BBAN (`POST /cccavet4/maj-rib`) : vide hors IBAN français de 23 caractères. */
export interface RibDuBban {
  T4RIBBANQ: string;
  T4RIBGUI: string;
  T4RIBCPTE: string;
  T4RIBCLE: string;
}

/** Page de lignes (`GET /cccavet4/page`). */
export interface PageCccavet4 {
  elements: Cccavet4[];
  total: number;
  page: number;
  taille: number;
}

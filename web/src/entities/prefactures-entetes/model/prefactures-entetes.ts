/** Table d'origine PREFACTURES_ENTETES : une ligne, telle que l'API la renvoie (/prefactures_entetes). */
export interface PrefacturesEntetes {
  IDPREFACTURES_ENTETES?: number;
  CAMPAGNE?: number;
  NUM_PREFACTURE?: string;
  DATE_PREFACTURE?: string;
  TYPE?: number;
  IDAPPORTEURS?: number;
  CODE_APPORTEUR?: string;
  RAISON_SOCIALE?: string;
  NOM?: string;
  PRENOM?: string;
  ADRESSE1?: string;
  ADRESSE2?: string;
  CODEPOSTAL?: string;
  VILLE?: string;
  TEXTE_ENTETE?: string;
  TEXTE_PIED?: string;
  DATEHEURE_MODIFICATION?: string;
  IDCONTRAT?: number;
  MONTANT_HT?: number;
  MONTANT_TVA?: number;
  MONTANT_TTC?: number;
  IDMODE_REGLEMENT?: number;
  DATE_REGLEMENT?: string;
  ASSUJETTITVA?: boolean;
  DESTINATION_GROUPEMENT?: boolean;
  TITRE?: string;
  IDSITES_DISTILLERIES?: number;
}

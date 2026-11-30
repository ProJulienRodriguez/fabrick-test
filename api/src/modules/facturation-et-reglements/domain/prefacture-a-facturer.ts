/**
 * Préfacture telle que la contrôle Cl_Prefacture_Entete.Controle_Prefacture (docs/origine/procedures.md l. 424-519) :
 * en-tête (PREFACTURES_ENTETES), nombre de lignes (PREFACTURES_LIGNES), éclaté TVA (PREFACTURES_TVA_DETAIL) et
 * membres de l'objet (montant de la collecte, préfacture déjà liée à la collecte, facture chargée).
 */
export interface DetailTvaPrefacture {
  IDTVA_TAUX: number;
  /** Taux mémorisé sur l'éclaté TVA (PREFACTURES_TVA_DETAIL.TVA_TAUX). */
  TVA_TAUX: number;
}

export interface PrefactureAFacturer {
  /** :m_IDPREFACTURES_ENTETES : 0 pour une préfacture pas encore enregistrée. */
  IDPREFACTURES_ENTETES: number;
  NUM_PREFACTURE: string;
  TYPE: number;
  CAMPAGNE: number;
  /** Date au format AAAA-MM-JJ, vide si non renseignée. */
  DATE_PREFACTURE: string;
  IDAPPORTEURS: number;
  MONTANT_HT: number;
  MONTANT_TVA: number;
  MONTANT_TTC: number;
  /** :tTab_Prefactures_Lignes..Occurrence. */
  nombreLignes: number;
  /** :tTab_PreFacture_Tva_Detail. */
  detailsTva: DetailTvaPrefacture[];
  /** :m_MONTANT_COLLECTE (préfacture de collecte en création, Génération des préfactures). */
  MONTANT_COLLECTE: number;
  /** :m_IDPREFACTURES_ENTETES_COLLECTE (préfacture déjà rattachée à la collecte). */
  IDPREFACTURES_ENTETES_COLLECTE: number;
}

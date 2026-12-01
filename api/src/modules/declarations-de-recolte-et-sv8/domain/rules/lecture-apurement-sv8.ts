/*
 * Lecture de l'apurement SV8 (clApurementSV8.Charger_Objet, docs/origine/procedures.md l. 826-886) : ordre des listes
 * rendues à l'écran. Fonction pure : les données (apports, transferts, SV8, répartitions) sont reçues en paramètre.
 */
import type { ApporteurSv8, LigneDetailMlvSite } from './controles-apurement-sv8';

/** Apport lié à un transfert (APPORT_TRANSFERT_REPARTITION). */
export interface ApportLieLu {
  IDAPPORT_TRANSFERT_REPARTITION?: number;
  IDAPPORTS: number;
  POIDSNET?: number;
  VOLUME?: number;
  ALCP?: number;
  ALCOOLOBTENU?: number;
}

/** Transfert d'apports de la campagne (tabTransfertGlobal). */
export interface TransfertLu {
  IDAPPORT_TRANSFERT: number;
  LIBELLE?: string;
  DATE_MVT?: string;
  IDSITES_DISTILLERIES_ORIGINE: number;
  IDSITES_DISTILLERIES_DESTINATION: number;
  IDPRODUITS?: number;
  TypeMLV: string;
  POIDSNET?: number;
  VOLUME?: number;
  degreCible?: number;
  degreCibleNonArrondi?: number;
  apportsAffectables?: { superieurs: number[]; inferieurs: number[]; tous: number[] };
  apportsLies: ApportLieLu[];
}

/** Apport de la campagne (tabApportsGlobal). */
export interface ApportLu {
  IDAPPORTS: number;
  NUM_APPORT?: string;
  DATE?: string;
  IDSITES_DISTILLERIES: number;
  IDPRODUITS?: number;
  TypeMLV: string;
  DEGRE?: number;
  POIDSNET?: number;
  VOLUME?: number;
  ID_REPARTION?: number;
  apporteur?: { IDAPPORTEURS: number; RAISON_SOCIALE?: string; CODE_APPORTEUR?: string };
  reste?: number;
}

/** Apporteur de l'apurement (tabApporteurs, totaux de calculer_totaux). */
export interface ApporteurLu extends ApporteurSv8 {
  IDSITES_DISTILLERIES?: number;
  rALCP_M?: number;
  rALCP_L?: number;
  rALCP_V?: number;
  rALCP_total?: number;
  rALCObtenu_M?: number;
  rALCObtenu_L?: number;
  rALCObtenu_V?: number;
  rALCObtenu_total?: number;
  apports: Array<{ IDAPPORTS?: number; IDSITES_DISTILLERIES: number; TypeMLV: string; ALCOOLOBTENUHorsTransport?: number }>;
}

/** Réponse de GET /api/alcool_obtenu/apurement-sv8 (CONTRAT.md). */
export interface LectureApurementSv8 {
  lignes: LigneDetailMlvSite[];
  apporteurs: ApporteurLu[];
  transferts: TransfertLu[];
  apports: ApportLu[];
  /** Messages affichés à l'ouverture sans arrêter le chargement (Parametre_Lit d'un paramètre non défini, [COM-R5]). */
  messages?: string[];
}

export const LECTURE_APUREMENT_VIDE: LectureApurementSv8 = { lignes: [], apporteurs: [], transferts: [], apports: [] };

const comparerTexte = (a: string, b: string): number => a.localeCompare(b, 'fr');

/**
 * Fin de Charger_Objet et de Charger_DonnesGlobales : TableauTrie(:tabDetailMLVSite, "nIdSiteDistrillerie;sTypeMLV"),
 * TableauTrie(:tabApporteurs, "m_raison_sociale"), TableauTrie(:tabTransfertGlobal,
 * "m_TypeMLV;m_IDSITES_DISTILLERIES_DESTINATION;m_IDSITES_DISTILLERIES_ORIGINE"). Les listes reçues ne sont pas modifiées.
 */
export function ordonnerLectureApurement(lecture: LectureApurementSv8): LectureApurementSv8 {
  return {
    lignes: [...lecture.lignes].sort((a, b) => a.IDSITES_DISTILLERIES - b.IDSITES_DISTILLERIES || comparerTexte(a.TypeMLV, b.TypeMLV)),
    apporteurs: [...lecture.apporteurs].sort((a, b) => comparerTexte(a.RAISON_SOCIALE, b.RAISON_SOCIALE)),
    transferts: [...lecture.transferts].sort(
      (a, b) =>
        comparerTexte(a.TypeMLV, b.TypeMLV) ||
        a.IDSITES_DISTILLERIES_DESTINATION - b.IDSITES_DISTILLERIES_DESTINATION ||
        a.IDSITES_DISTILLERIES_ORIGINE - b.IDSITES_DISTILLERIES_ORIGINE,
    ),
    apports: [...lecture.apports],
    ...(lecture.messages && lecture.messages.length > 0 ? { messages: [...lecture.messages] } : {}),
  };
}

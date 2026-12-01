/*
 * Échanges de l'écran Apurement SV8 avec l'API (CONTRAT-LOT.md du module declarations-de-recolte-et-sv8).
 * La campagne n'est jamais envoyée : le serveur lit la campagne en cours (DECISIONS.md, question du lot L10 sur la
 * campagne en cours).
 */

/** Nombre envoyé à l'API : nombre JSON ou texte (« 12,5 » accepté) ; vide = 0. */
export type NombreSaisi = number | string;

/** Ligne de la synthèse par site et par type M/L/V (Table_tabDetailMLVSite) envoyée au contrôle. */
export interface LigneControleApurement {
  IDSITES_DISTILLERIES: number;
  /** Libellé du site affiché, repris dans les messages (« sLib »). */
  libelleSite: string;
  TypeMLV: string;
  KgTotal?: NombreSaisi;
  HLTotal?: NombreSaisi;
  HLAlcoolObtenu?: NombreSaisi;
  ALCPTotal?: NombreSaisi;
  NbApportSansDegre?: NombreSaisi;
  GPSansDeg?: NombreSaisi;
  RepSansDeg?: NombreSaisi;
  NbApportNonAnalyse?: NombreSaisi;
  GPNonAnalyse?: NombreSaisi;
  /** Résultats de Controle_TransfertsIn, Controle_TransfertsOut, ControleAlcoolObtenuOK : -1, 0, 1 ou 2. */
  controleTransfertsIn?: number;
  controleTransfertsOut?: number;
  controleAlcoolObtenu?: number;
}

/** Ligne du tableau des apporteurs (Table_tabApporteurs) envoyée au contrôle. */
export interface ApporteurControleApurement {
  IDAPPORTEURS: number;
  RAISON_SOCIALE: string;
  CODE_APPORTEUR: string;
  rSV8?: NombreSaisi;
  rDiffALCP_SV8?: NombreSaisi;
  rDiffObtenu_SV8?: NombreSaisi;
  rAffectable?: NombreSaisi;
}

/** Apport d'un apporteur, pour l'Ajustement obtenu (réponse de la lecture de l'apurement). */
export interface ApportApporteurApurement {
  IDAPPORTS?: number;
  IDSITES_DISTILLERIES: number;
  TypeMLV: string;
  ALCOOLOBTENUHorsTransport?: number;
}

/** Apporteur de la lecture de l'apurement (tabApporteurs, totaux de calculer_totaux). */
export interface ApporteurApurementSv8 extends ApporteurControleApurement {
  IDSITES_DISTILLERIES?: number;
  rALCP_M?: number;
  rALCP_L?: number;
  rALCP_V?: number;
  rALCP_total?: number;
  rALCObtenu_M?: number;
  rALCObtenu_L?: number;
  rALCObtenu_V?: number;
  rALCObtenu_total?: number;
  apports: ApportApporteurApurement[];
}

/** Apport lié à un transfert (APPORT_TRANSFERT_REPARTITION) dans la lecture de l'apurement. */
export interface ApportLieApurement {
  IDAPPORT_TRANSFERT_REPARTITION?: number;
  IDAPPORTS: number;
  POIDSNET?: number;
  VOLUME?: number;
  ALCP?: number;
  ALCOOLOBTENU?: number;
}

/** Apporteur d'un apport de l'apurement (monApporteur). */
export interface ApporteurDeLApportApurement {
  IDAPPORTEURS: number;
  RAISON_SOCIALE?: string;
  CODE_APPORTEUR?: string;
}

/**
 * Apport de l'apurement (tabApportsGlobal, trié site / produit / date) : `reste` est calculé par le serveur
 * (DonneQteReste : VOLUME si liquide, sinon POIDSNET, moins les répartitions déjà affectées).
 */
export interface ApportApurementSv8 {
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
  apporteur?: ApporteurDeLApportApurement;
  reste?: number;
}

/**
 * Apports affectables d'un transfert (RechercheApportsAffectables, calculé par le serveur) : identifiants des apports
 * de `LectureApurementSv8.apports`, classés selon le degré cible non arrondi.
 */
export interface ApportsAffectablesTransfert {
  superieurs: number[];
  inferieurs: number[];
  tous: number[];
}

/** Transfert d'apports de la lecture de l'apurement, pour la Modification des transferts. */
export interface TransfertApurementSv8 {
  IDAPPORT_TRANSFERT: number;
  LIBELLE?: string;
  DATE_MVT?: string;
  IDSITES_DISTILLERIES_ORIGINE: number;
  IDSITES_DISTILLERIES_DESTINATION: number;
  IDPRODUITS?: number;
  TypeMLV: string;
  POIDSNET?: number;
  VOLUME?: number;
  /** DonneDegreCible : ALCOOL_OBTENU.DegreObtenu du site de destination. */
  degreCible?: number;
  /** DonneDegréNonArrondi : ALCOOL_OBTENU.DegréObtenuNonarrondi. */
  degreCibleNonArrondi?: number;
  apportsAffectables?: ApportsAffectablesTransfert;
  apportsLies: ApportLieApurement[];
}

/** Réponse de `GET /alcool_obtenu/apurement-sv8?idSiteTravail=` (Charger_Objet, Charger_DonnesGlobales) : lecture seule. */
export interface LectureApurementSv8 {
  lignes: LigneControleApurement[];
  apporteurs: ApporteurApurementSv8[];
  transferts: TransfertApurementSv8[];
  /** tabApportsGlobal : absent d'une réponse antérieure à l'ajout du back, lu alors comme une liste vide. */
  apports?: ApportApurementSv8[];
}

/** Corps de `POST /alcool_obtenu/controler-apurement-sv8` (équivalent de controles_champs). */
export interface DemandeControleApurementSv8 {
  /** Site ouvert (0 = tous les sites). */
  idSiteTravail: number;
  /** Bornes saisies ; absentes, le serveur lit les paramètres Apports[ApurementSV8]. */
  prctMin?: NombreSaisi;
  prctMax?: NombreSaisi;
  alcoolObtenuModifie: boolean;
  degresModifies: boolean;
  transfertsModifies: boolean;
  lignes: LigneControleApurement[];
  apporteurs: ApporteurControleApurement[];
}

/** Feu concerné par un élément de contrôle. */
export type FeuApurementSv8 = 'AlcoolObtenu' | 'Transferts' | 'Degre' | 'RepartitionObtenu' | 'CtrlSV8' | 'Global';

/** Élément de contrôle : niveau 0 = vert (information), 1 = orange, 2 = rouge. */
export interface ElementControleApurementSv8 {
  feu: FeuApurementSv8;
  cle: string;
  niveau: number;
  message: string;
}

/** Réponse du contrôle, dans l'ordre de l'origine. */
export interface ResultatControleApurementSv8 {
  elements: ElementControleApurementSv8[];
}

/** Ligne de l'onglet alcool obtenu envoyée à l'enregistrement. */
export interface LigneEnregistrementAlcoolObtenu {
  IDSITES_DISTILLERIES: number;
  TypeMLV: string;
  HLAlcoolObtenu?: NombreSaisi;
  DegreObtenu?: NombreSaisi;
  DegreObtenuNonarrondi?: NombreSaisi;
  /** Ligne saisie depuis le dernier enregistrement. */
  modifie: boolean;
}

/** Corps de `POST /alcool_obtenu/enregistrer-apurement-sv8` (Enreg_AlcoolObtenu). */
export interface DemandeEnregistrementApurementSv8 {
  lignes: LigneEnregistrementAlcoolObtenu[];
}

/** Ligne de la répartition de l'alcool obtenu envoyée à l'enregistrement. */
export interface LigneAffectationSv8 {
  IDSITES_DISTILLERIES: number;
  TypeMLV: string;
  repartitionEffectuee: boolean;
}

/** Corps de `POST /alcool_obtenu/enregistrer-affectation-sv8` (Enreg_AffectationObtenu). */
export interface DemandeAffectationSv8 {
  lignes: LigneAffectationSv8[];
}

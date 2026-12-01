/*
 * Sélection rapide des apporteurs (Sélection rapide %1, docs/origine/fen_sr_apporteurs.md) : état de l'écran reçu par
 * « Simulation » et « Valider », et résultat du calcul (Genere_Selection = Calcule_Ensembles + Appliquer_Ensembles).
 */

/** Opérateur entre les ensembles (SEL_Operateur : 1 = ET, 2 = OU ; « ET » à l'ouverture). */
export type OperateurEnsembles = 'ET' | 'OU';

/** Critère à interrupteur et choix Oui / Non (SC_<critère>.Int_Sel et .Sel_Oui_Non). */
export interface CritereOuiNon {
  actif: boolean;
  oui: boolean;
}

/**
 * Sélecteur « Tous / Dans la sélection » d'une table (SC_Selection_<table>.Sel : 1 = tous, 2 = dans la sélection),
 * avec les identifiants choisis dans la liste de la table (BTN_Selection) ; `actif` reprend l'interrupteur qui
 * l'accompagne (Int_Histo_CS, Int_APPORTS, Int_RIB).
 */
export interface ChoixDeLignes {
  actif: boolean;
  dansLaSelection: boolean;
  identifiants: number[];
}

/** Ensemble 1 « Apporteurs » (Int_Ens_1). */
export interface Ensemble1 {
  actif: boolean;
  /** SC_Selection_Apporteurs : tous les apporteurs, ou ceux choisis (identifiants d'APPORTEURS). */
  apporteurs: { dansLaSelection: boolean; identifiants: number[] };
  /** SC_Peut_Etre_Supp « Peut être supprimé ». */
  peutEtreSupprime: CritereOuiNon;
  /** SC_AvecEmail « E-mail » : Sel_AvecEmail vaut 1 ou 2 (cas de Calcule_Ensembles l. 669 et 681), autre valeur : sans effet. */
  email: { actif: boolean; choix: number };
}

/** Ensemble 2 « Historique parts sociales » (Int_Ens_2). */
export interface Ensemble2 {
  actif: boolean;
  historiqueParts: ChoixDeLignes;
  possedeParts: CritereOuiNon;
}

/** Ensemble 3 « DR / SV8 » (Int_Ens_3). */
export interface Ensemble3 {
  actif: boolean;
  possedeDR: CritereOuiNon;
  possedeSV8: CritereOuiNon;
}

/** Ensemble 4 « Apports » (Int_Ens_4). */
export interface Ensemble4 {
  actif: boolean;
  apports: ChoixDeLignes;
  possedeApportsN1: CritereOuiNon;
}

/** Ensemble 5 « RIB » (Int_Ens_5). */
export interface Ensemble5 {
  actif: boolean;
  rib: ChoixDeLignes;
  possedeRib: CritereOuiNon;
}

/** État de l'écran transmis par « Simulation » ou « Valider ». */
export interface EtatSelectionRapide {
  ensemble1: Ensemble1;
  ensemble2: Ensemble2;
  ensemble3: Ensemble3;
  ensemble4: Ensemble4;
  ensemble5: Ensemble5;
  operateur: OperateurEnsembles;
  /** Int_Inv_Sel : inverser la sélection. */
  inverser: boolean;
}

/** Ligne d'une table rattachée à un apporteur (PARTS_HISTORIQUE_MVT, APPORTS, CCCAVET4) : son identifiant et son apporteur. */
export interface LigneRattachee {
  id: number;
  idApporteur: number;
}

/** Adresses e-mail d'un apporteur (APPORTEURS.AdresseEmail et APPORTEURS.ADRESSEEMAILE). */
export interface AdressesEmailApporteur {
  id: number;
  adresses: Array<string | null>;
}

/** Compteur d'un ensemble actif (Lib_Ens_<n>). */
export interface CompteurEnsemble {
  ensemble: 1 | 2 | 3 | 4 | 5;
  selectionnes: number;
  total: number;
  /** « Apporteur(s) : n/total ». */
  libelle: string;
}

/** Résultat de Genere_Selection. */
export interface ResultatSelectionRapide {
  /** Identifiants des apporteurs retenus (sFiltre), par ordre croissant. */
  identifiants: number[];
  selectionnes: number;
  total: number;
  /** Lib_Total : « Apporteur(s) sélectionné(s) : n/total ». */
  libelleTotal: string;
  /** Compteurs des ensembles actifs, dans l'ordre 1 à 5. */
  ensembles: CompteurEnsemble[];
}

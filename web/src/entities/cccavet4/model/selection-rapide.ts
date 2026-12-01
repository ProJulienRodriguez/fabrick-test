/**
 * Sélection rapide des apporteurs (`POST /apporteurs/selection-rapide` et `…/valider`, CONTRAT-LOT.md) : routes du
 * module serveur des apporteurs (L5), servies avec celles de CCCAVET4 ; corps et réponse tels que le contrat les décrit.
 */

/** Choix d'une liste de lignes : « Dans la sélection » et lignes choisies (sinon « Tous »). */
export interface SelectionDeLignes {
  actif?: boolean;
  dansLaSelection: boolean;
  identifiants: number[];
}

/** Critère Oui / Non : interrupteur du critère et choix (Oui = vrai). */
export interface CritereOuiNon {
  actif: boolean;
  oui: boolean;
}

export interface DemandeSelectionRapide {
  ensemble1?: {
    actif: boolean;
    apporteurs?: SelectionDeLignes;
    peutEtreSupprime?: CritereOuiNon;
    email?: { actif: boolean; choix: number };
  };
  ensemble2?: { actif: boolean; historiqueParts?: SelectionDeLignes; possedeParts?: CritereOuiNon };
  ensemble3?: { actif: boolean; possedeDR?: CritereOuiNon; possedeSV8?: CritereOuiNon };
  ensemble4?: { actif: boolean; apports?: SelectionDeLignes; possedeApportsN1?: CritereOuiNon };
  ensemble5?: { actif: boolean; rib?: SelectionDeLignes; possedeRib?: CritereOuiNon };
  operateur?: 'ET' | 'OU';
  inverser?: boolean;
}

/** Compteur d'un ensemble actif (Lib_Ens_N) : « Apporteur(s) : n/total ». */
export interface CompteurEnsemble {
  ensemble: number;
  selectionnes: number;
  total: number;
  libelle: string;
}

export interface ResultatSelectionRapide {
  /** Apporteurs retenus, par ordre croissant. */
  identifiants: number[];
  selectionnes: number;
  total: number;
  /** « Apporteur(s) sélectionné(s) : n/total ». */
  libelleTotal: string;
  ensembles: CompteurEnsemble[];
}

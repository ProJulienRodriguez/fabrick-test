import type { CritereOuiNon, DemandeSelectionRapide, SelectionDeLignes } from '../../../entities/cccavet4';

/**
 * Sélection rapide des apporteurs : état de l'écran, corps de la demande au serveur (CONTRAT-LOT.md,
 * `/api/apporteurs/selection-rapide`) et filtre transmis à la liste des apporteurs après « Valider la sélection ».
 */

export type Ensemble = 1 | 2 | 3 | 4 | 5;
export type EnsembleSelection = 1 | 2 | 4 | 5;
export type Critere = 'peutEtreSupprime' | 'email' | 'parts' | 'declaration' | 'sv8' | 'apportsN1' | 'rib';
/** Choix oui / non d'un critère : '' sans choix (Sel_Oui_Non = -1 à l'ouverture), '1' oui, '2' non. */
export type OuiNon = '' | '1' | '2';
/** Sélecteur d'un ensemble : 1 tous (tout sélectionner), 2 dans la sélection faite dans la liste. */
export type ChoixSelection = '1' | '2';

export interface EtatSelection {
  ensembles: Record<Ensemble, boolean>;
  selections: Record<EnsembleSelection, ChoixSelection>;
  filtres: Record<Critere, boolean>;
  ouiNon: Record<Critere, OuiNon>;
  historiqueCapital: boolean;
  filtreApports: boolean;
  filtreRib: boolean;
  /** 1 : ET, 2 : OU. */
  operateur: '1' | '2';
  inverse: boolean;
}

/**
 * Lignes choisies dans une liste (« Dans la sélection »). À reprendre : les pages de liste ne renvoient pas encore
 * les lignes cochées (Menu_*_Modal) ; sans ligne choisie, l'origine repasse sur « Tous » (BTN_Selection), d'où
 * « Dans la sélection » envoyé seulement avec au moins un identifiant.
 */
function lignes(choix: ChoixSelection, identifiants: readonly number[], actif?: boolean): SelectionDeLignes {
  const dansLaSelection = choix === '2' && identifiants.length > 0;
  const selection: SelectionDeLignes = { dansLaSelection, identifiants: dansLaSelection ? [...identifiants] : [] };
  return actif === undefined ? selection : { actif, ...selection };
}

/** Critère Oui / Non : « Non » seulement sur le choix 2 ; sans choix, la valeur par défaut du contrat (Oui). */
function critere(etat: EtatSelection, nom: Critere): CritereOuiNon {
  return { actif: etat.filtres[nom], oui: etat.ouiNon[nom] !== '2' };
}

/** Corps de la demande, tiré de l'état de l'écran (correspondance : CONTRAT-LOT.md, sélection rapide). */
export function demandeSelectionRapide(etat: EtatSelection): DemandeSelectionRapide {
  const aucune: readonly number[] = [];
  return {
    ensemble1: {
      actif: etat.ensembles[1],
      apporteurs: lignes(etat.selections[1], aucune),
      // Calcule_Ensembles l. 653 : « Oui » sur le choix 1 seulement (l'interrupteur activé sans choix pose « Oui »).
      peutEtreSupprime: { actif: etat.filtres.peutEtreSupprime, oui: etat.ouiNon.peutEtreSupprime === '1' },
      // Calcule_Ensembles l. 668-689 : choix 1 ou 2 ; sans choix (AUTRE CAS), le critère est sans effet.
      email: { actif: etat.filtres.email && etat.ouiNon.email !== '', choix: etat.ouiNon.email === '2' ? 2 : 1 },
    },
    ensemble2: {
      actif: etat.ensembles[2],
      historiqueParts: lignes(etat.selections[2], aucune, etat.historiqueCapital),
      possedeParts: critere(etat, 'parts'),
    },
    ensemble3: { actif: etat.ensembles[3], possedeDR: critere(etat, 'declaration'), possedeSV8: critere(etat, 'sv8') },
    ensemble4: {
      actif: etat.ensembles[4],
      apports: lignes(etat.selections[4], aucune, etat.filtreApports),
      possedeApportsN1: critere(etat, 'apportsN1'),
    },
    ensemble5: {
      actif: etat.ensembles[5],
      rib: lignes(etat.selections[5], aucune, etat.filtreRib),
      possedeRib: critere(etat, 'rib'),
    },
    operateur: etat.operateur === '2' ? 'OU' : 'ET',
    inverser: etat.inverse,
  };
}

/**
 * Filtre de la liste des apporteurs (`sEnreg_Filtre_A_Ouverture`, Applique_Filtre_A_Liste) : posé par « Valider la
 * sélection », lu à l'ouverture de la liste, retiré par « Tout Voir ».
 */
let filtreListe: readonly number[] | null = null;

export function transmettreFiltreApporteurs(identifiants: readonly number[]): void {
  filtreListe = [...identifiants];
}

export function filtreApporteursRecu(): ReadonlySet<number> | null {
  return filtreListe === null ? null : new Set(filtreListe);
}

export function oublierFiltreApporteurs(): void {
  filtreListe = null;
}

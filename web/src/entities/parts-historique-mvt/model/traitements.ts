/**
 * Opérations métier du module `parts-sociales` (CONTRAT-LOT.md) : écritures par cas d'usage (DEC-26), qui portent les
 * règles côté serveur, et lecture calculée du contrôle des parts sur déclaration de récolte.
 */
import type { PartsHistoriqueMvt } from './parts-historique-mvt';

/** Issue d'une écriture qui peut demander une confirmation (409 `confirmation_requise`, question d'origine). */
export type IssueConfirmation = { statut: 'fait' } | { statut: 'confirmation_requise'; question: string };

/** Issue de « Dévalider » : fait, ou mot de passe de niveau demandé (409 `autorisation_requise`). */
export type IssueDevalidation = { statut: 'fait'; mouvement: PartsHistoriqueMvt } | { statut: 'autorisation_requise'; question: string };

/** Paramètres de `GET /parts_historique_mvt/controle-sur-dr` (Contrôle des parts sociales sur déclaration de récolte › « Visualiser »). */
export interface DemandeControleSurDr {
  nombreRecoltes: number;
  partPourVolume: number;
  /** Apporteurs de « Sélection sur apporteurs » ; vide : tous. */
  apporteurs: number[];
}

/** Ligne de l'export « Invitation AG » (stAnalyseCoop de Exportation des parts sociales Invitation AG), contacts 1 à 3 compris. */
export interface LigneExportAg {
  nIDAPPORTEURS?: number;
  sCodeApporteur?: string;
  sRAISON_SOCIALE?: string;
  sNUM_MANDAT?: string;
  sNom?: string;
  sPRENOM?: string;
  sAdresse1?: string;
  sAdresse2?: string;
  sCodePostal?: string;
  sVille?: string;
  sAdresseEMail?: string;
  nNbreParts?: number;
  mVolumelies?: number | string;
  mVolumevins?: number | string;
  nPoidMarc?: number | string;
  bInActif?: boolean;
  [contact: string]: unknown;
}

/** Réponse de `GET /parts_historique_mvt/export-ag` : valeurs d'ouverture et lignes de RAD_AFFICHE. */
export interface ReponseExportAg {
  campagne?: number;
  /** Date de clôture d'ouverture (campagne suivie des 4 derniers caractères de DateCloturePart). */
  dateCloture?: string;
  lignes: LigneExportAg[];
}

/** Ligne du contrôle (colonnes de la table de l'écran, :tTabAnalyseCoop). */
export interface LigneControleSurDr {
  nIDAPPORTEURS?: number;
  sCodeApporteur?: string;
  sRAISON_SOCIALE?: string;
  nNbreParts?: number;
  mVolumeDR?: number | string;
  mVolumeDepassement?: number | string;
  mVolumeManquant?: number | string;
  nNbrePartsDepassement?: number;
  nNbrePartsManquant?: number;
}

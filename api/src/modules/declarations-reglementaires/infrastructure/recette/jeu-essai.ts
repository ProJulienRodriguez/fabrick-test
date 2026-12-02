import type { EtatFragrimerApporteurs } from '../../domain/etat-fragrimer-apporteurs';
import type { EtatFragrimerApports } from '../../domain/etat-fragrimer-apports';
import type { EtatFragrimerDetail } from '../../domain/etat-fragrimer-detail';
import type { EtatFragrimerEntete } from '../../domain/etat-fragrimer-entete';
import type { EtatFragrimerProduits } from '../../domain/etat-fragrimer-produits';

/*
 * Jeu d'essai du lot L3 pour l'API en mémoire (recette sans base) : lignes FICTIVES reprises de
 * database/jeu-essai/declarations-reglementaires.sql (ETAT_FRAGRIMER_ENTETE 100 à 105 et les sélections et le détail de
 * l'annexe 100). Avec une base, c'est ce fichier SQL qui est chargé. Campagne 2025 : celle de la société du jeu d'essai
 * du socle (socle.sql) ; sans base, aucune société n'est lue et la liste n'est pas filtrée sur la campagne.
 */

const CAMPAGNE_ESSAI = 2025;

/** Valeurs communes des états d'essai (colonnes fixes de l'INSERT … SELECT du fichier SQL). */
const COMMUN: Partial<EtatFragrimerEntete> = {
  Commentaire: '',
  CoefObtentionAlcool: 0,
  Experimentation: false,
  SoldeAnnexe: false,
  Redistillation: false,
  AideCarbuIndustrie: false,
  Campagne: CAMPAGNE_ESSAI,
  IDAPPORT_TYPE: 3300,
  IDSITES_DISTILLERIES_Apport: 110,
  AlcoolLivre: 0,
};

/**
 * 100 : annexe de marcs complète (liste, fiche, Modifier, Consulter) ; 101 : annexe de lies complète ; 102 : annexe sans
 * mode de calcul ni période (modification refusée, champs obligatoires) ; 103 à 105 : annexes sans ligne liée, en fin
 * de liste, que « Supprimer (Suppr) » consomme.
 */
export const ETATS_JEU_ESSAI: readonly EtatFragrimerEntete[] = [
  { ...COMMUN, IDETAT_FRAGRIMER_ENTETE: 100, TypeEtat: 'ENMARCS', LIBELLE: 'Annexe marcs essai n° 1', DateEtat: '2025-02-28', DebutPeriode: '2025-01-01', FinPeriode: '2025-02-28', OBSERVATIONS: "Observation d'essai", TypeMLV: 'M', ALCPAAffecter: 125.5, VOLUMEAAffecter: 0, PDSAAffecter: 42000, AlcoolAObtenir: 118.3, AideDistillation: true, Collecte: true, ModeCalcul: 1, DATEHEURE_MODIFICATION: '2025-03-01T10:00:00' },
  { ...COMMUN, IDETAT_FRAGRIMER_ENTETE: 101, TypeEtat: 'ENLIES', LIBELLE: 'Annexe lies essai n° 1', DateEtat: '2025-03-31', DebutPeriode: '2025-03-01', FinPeriode: '2025-03-31', OBSERVATIONS: '', TypeMLV: 'L', ALCPAAffecter: 0, VOLUMEAAffecter: 310, PDSAAffecter: 0, AlcoolAObtenir: 0, AideDistillation: false, Collecte: false, IDSITES_DISTILLERIES_Annexe: 111, ModeCalcul: 2, DATEHEURE_MODIFICATION: '2025-04-01T10:00:00' },
  { ...COMMUN, IDETAT_FRAGRIMER_ENTETE: 102, TypeEtat: 'ENMARCS', LIBELLE: 'Annexe incomplète essai', DateEtat: '2025-03-31', OBSERVATIONS: '', TypeMLV: 'M', ALCPAAffecter: 0, VOLUMEAAffecter: 0, PDSAAffecter: 0, AlcoolAObtenir: 0, AideDistillation: false, Collecte: false, ModeCalcul: 0, DATEHEURE_MODIFICATION: '2025-04-02T10:00:00' },
  { ...COMMUN, IDETAT_FRAGRIMER_ENTETE: 103, TypeEtat: 'EMOVIN', LIBELLE: 'E.M.O. vins essai (supprimable)', DateEtat: '2025-04-30', DebutPeriode: '2025-04-01', FinPeriode: '2025-04-30', OBSERVATIONS: '', TypeMLV: 'V', ALCPAAffecter: 12, VOLUMEAAffecter: 0, PDSAAffecter: 0, AlcoolAObtenir: 0, AideDistillation: false, Collecte: false, ModeCalcul: 3, DATEHEURE_MODIFICATION: '2025-05-01T10:00:00' },
  { ...COMMUN, IDETAT_FRAGRIMER_ENTETE: 104, TypeEtat: 'DISTICRISE', LIBELLE: 'Distillation de crise essai (supprimable)', DateEtat: '2025-05-31', DebutPeriode: '2025-05-01', FinPeriode: '2025-05-31', OBSERVATIONS: '', TypeMLV: 'V', ALCPAAffecter: 8, VOLUMEAAffecter: 0, PDSAAffecter: 0, AlcoolAObtenir: 0, AideDistillation: false, Collecte: false, ModeCalcul: 3, DATEHEURE_MODIFICATION: '2025-06-01T10:00:00' },
  { ...COMMUN, IDETAT_FRAGRIMER_ENTETE: 105, TypeEtat: 'DIVERS', LIBELLE: 'Contrats divers essai (supprimable)', DateEtat: '2025-06-30', DebutPeriode: '2025-06-01', FinPeriode: '2025-06-30', OBSERVATIONS: '', TypeMLV: '', ALCPAAffecter: 5, VOLUMEAAffecter: 0, PDSAAffecter: 0, AlcoolAObtenir: 0, AideDistillation: false, Collecte: false, ModeCalcul: 3, DATEHEURE_MODIFICATION: '2025-07-01T10:00:00' },
];

/** Sélections de l'annexe 100 (apport, apporteur et produit 1 du jeu fictif généré). */
export const APPORTS_JEU_ESSAI: readonly EtatFragrimerApports[] = [{ IDETAT_FRAGRIMER_APPORTS: 100, IDETAT_FRAGRIMER_ENTETE: 100, IDAPPORTS: 1 }];
export const APPORTEURS_JEU_ESSAI: readonly EtatFragrimerApporteurs[] = [{ IDETAT_FRAGRIMER_APPORTEURS: 100, IDETAT_FRAGRIMER_ENTETE: 100, IDAPPORTEURS: 1 }];
export const PRODUITS_JEU_ESSAI: readonly EtatFragrimerProduits[] = [{ IDETAT_FRAGRIMER_PRODUITS: 100, IDETAT_FRAGRIMER_ENTETE: 100, IDPRODUITS: 1 }];

/** Détail calculé de l'annexe 100 (ligne fictive). */
export const DETAIL_JEU_ESSAI: readonly EtatFragrimerDetail[] = [
  { IDETAT_FRAGRIMER_DETAIL: 100, IDETAT_FRAGRIMER_ENTETE: 100, IDAPPORTS: 1, VSI: false, PDSAffecte: 42000, VOLAffecte: 0, ALCPAffecte: 125.5, AlcObtenuAffecte: 118.3, AlcLivre: 0, DATEHEURE_MODIFICATION: '2025-03-01T10:05:00' },
];

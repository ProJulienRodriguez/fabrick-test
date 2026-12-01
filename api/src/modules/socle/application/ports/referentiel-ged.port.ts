import type { ReferentielGed } from '../../domain/ged-circuit';

/**
 * Référentiel du circuit documentaire : contenu des tableaux globaux Fonctions_Internes.tTabTypesDocs,
 * tTabUtilisateurs et tTabServices, et indicateur gbSuperviseur de l'utilisateur.
 * Leur chargement n'est dans aucun document de l'espace : l'adaptateur provisoire
 * (infrastructure/referentiel-ged-provisoire.ts) les rend vides.
 */
export abstract class ReferentielGedPort {
  abstract referentiel(): Promise<ReferentielGed>;
  /** gbSuperviseur de l'utilisateur (Utilisateur.Superviseur, DEC-18). */
  abstract estSuperviseur(login: string): Promise<boolean>;
}

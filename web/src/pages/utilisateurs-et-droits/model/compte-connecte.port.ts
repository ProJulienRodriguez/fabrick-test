/*
 * Port « compte connecté » côté appelant : lecture du compte de la session ouverte (identifiant, nom,
 * prénom, groupe, superviseur), pour le cartouche « Session superviseur » et la bande « Compte connecté »
 * de la page Administration des utilisateurs. La page ne connaît que ce contrat. La lecture sera fournie
 * par la surface publique du lot L19 (consigne de l'équipe) ; en attendant, l'adaptateur provisoire
 * `compteConnecteProvisoire` (compte-connecte-provisoire.ts) le remplit.
 */
import type { CompteUtilisateur } from '../../../entities/sys-compteurjdb';

export interface CompteConnectePort {
  /** Compte de la session ouverte ; `null` si aucun compte n'est connu. */
  lire(): Promise<CompteUtilisateur | null>;
}

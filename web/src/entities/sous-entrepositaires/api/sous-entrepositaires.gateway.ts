import { token } from '../../../shared/di';
import type { SousEntrepositaires } from '../model/sous-entrepositaires';

/** Port d'accès aux lignes de SOUS_ENTREPOSITAIRES : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface SousEntrepositairesGateway {
  list(): Promise<SousEntrepositaires[]>;
  create(input: Record<string, unknown>): Promise<SousEntrepositaires>;
  update(id: string, input: Record<string, unknown>): Promise<SousEntrepositaires>;
  remove(id: string): Promise<void>;
  /** Sous-entrepositaires d'un site apporteur (MAJ_SOUS_ENTREPOSITAIRES de la fiche site apporteur). */
  duSite(idSite: number): Promise<SousEntrepositaires[]>;
  /** Supprime le sous-entrepositaire [APP2-R50], la question « Supprimer ce sous entrepositaire ? » ayant reçu Oui. */
  supprimer(id: string): Promise<void>;
}

export const sousEntrepositairesGateway = token<SousEntrepositairesGateway>("sous-entrepositaires");

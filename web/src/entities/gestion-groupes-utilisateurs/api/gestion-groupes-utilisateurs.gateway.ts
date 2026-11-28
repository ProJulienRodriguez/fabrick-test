import { token } from '../../../shared/di';
import type { GestionGroupesUtilisateurs } from '../model/gestion-groupes-utilisateurs';

/** Port d'accès aux lignes de GESTION_GROUPES_UTILISATEURS : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface GestionGroupesUtilisateursGateway {
  list(): Promise<GestionGroupesUtilisateurs[]>;
  create(input: Record<string, unknown>): Promise<GestionGroupesUtilisateurs>;
  update(id: string, input: Record<string, unknown>): Promise<GestionGroupesUtilisateurs>;
  remove(id: string): Promise<void>;
}

export const gestionGroupesUtilisateursGateway = token<GestionGroupesUtilisateursGateway>("gestion-groupes-utilisateurs");

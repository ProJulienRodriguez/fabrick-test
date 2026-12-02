import { token } from '../../../shared/di';
import type { Apports } from '../model/apports';
import type { DemandeBonification, FiltresApports, PageApports, ResultatBonification } from '../model/bonification';

/** Port d'accès aux lignes de APPORTS : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface ApportsGateway {
  list(): Promise<Apports[]>;
  create(input: Record<string, unknown>): Promise<Apports>;
  update(id: string, input: Record<string, unknown>): Promise<Apports>;
  remove(id: string): Promise<void>;
  /** Une page d'apports, filtrée par égalité (`GET /api/apports/page`). */
  page(filtres: FiltresApports): Promise<PageApports>;
  /**
   * Applique les bonifications de degré (`POST /api/apports/bonification-degre`) ; `confirme` : réponse « Oui » à la
   * question [COM-R43].
   */
  appliquerBonification(demande: DemandeBonification, confirme: boolean): Promise<ResultatBonification>;
}

export const apportsGateway = token<ApportsGateway>("apports");

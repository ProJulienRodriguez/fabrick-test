import { token } from '../../../shared/di';
import type { EmailingDetail } from '../model/emailing-detail';

/** Port d'accès aux lignes de EMAILING_DETAIL : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface EmailingDetailGateway {
  list(): Promise<EmailingDetail[]>;
  create(input: Record<string, unknown>): Promise<EmailingDetail>;
  update(id: string, input: Record<string, unknown>): Promise<EmailingDetail>;
  remove(id: string): Promise<void>;
  /**
   * Lignes d'un envoi (Req_Table_EMAILING_DETAIL : PIDEMAILING_ENTETE, PENVOIPARCOURRIER) : onglet
   * « Envois par E-Mailing » (`parCourrier` faux) ou « Envois par courriers (détail) » (`parCourrier` vrai).
   */
  parEntete(idEntete: number, parCourrier: boolean): Promise<EmailingDetail[]>;
}

export const emailingDetailGateway = token<EmailingDetailGateway>("emailing-detail");

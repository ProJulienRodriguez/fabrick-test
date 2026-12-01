import { token } from '../../../shared/di';
import type { EmailingEntete } from '../model/emailing-entete';
import type { CorpsEnvoi, IssueEnvoi, ModeEnvoi } from '../model/envoi';

/** Port d'accès aux lignes de EMAILING_ENTETE : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface EmailingEnteteGateway {
  list(): Promise<EmailingEntete[]>;
  create(input: Record<string, unknown>): Promise<EmailingEntete>;
  update(id: string, input: Record<string, unknown>): Promise<EmailingEntete>;
  remove(id: string): Promise<void>;
  /** Mode d'envoi proposé à l'ouverture de la fiche (paramètre « EmailingModeEnvoi »). */
  modeEnvoi(): Promise<ModeEnvoi>;
  /**
   * Fiche envoi de courriel › Envoyer. Sans `confirme`, le serveur rend la question d'origine
   * ([COU-R19] / [COU-R28]) ; avec `confirme`, il lance l'envoi.
   */
  envoyer(corps: CorpsEnvoi, confirme: boolean): Promise<IssueEnvoi>;
}

export const emailingEnteteGateway = token<EmailingEnteteGateway>("emailing-entete");

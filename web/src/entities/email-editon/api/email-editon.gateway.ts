import { token } from '../../../shared/di';
import type { EmailEditon } from '../model/email-editon';

/** Port d'accès aux lignes de EMAIL_EDITON : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface EmailEditonGateway {
  list(): Promise<EmailEditon[]>;
  create(input: Record<string, unknown>): Promise<EmailEditon>;
  update(id: string, input: Record<string, unknown>): Promise<EmailEditon>;
  remove(id: string): Promise<void>;
  /**
   * Préparation d'un e-mail › Valider (CONTRAT-LOT.md, `POST /api/email_editon/ecrire`) : modifie la ligne
   * de même `ReferenceEtat`, ou la crée ; refuse un corps contenant une tabulation ([COU-R6]).
   */
  ecrire(input: EcritureEmailEditon): Promise<EmailEditon>;
}

/** Corps de `POST /api/email_editon/ecrire`. */
export interface EcritureEmailEditon {
  ReferenceEtat: string;
  Objetemail: string;
  CorpsEmail: string;
}

export const emailEditonGateway = token<EmailEditonGateway>("email-editon");

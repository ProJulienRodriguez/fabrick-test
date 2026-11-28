import { token } from '../../../shared/di';
import type { TexteCourrier } from '../model/texte-courrier';

/** Port d'accès aux lignes de TEXTE_COURRIER : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface TexteCourrierGateway {
  list(): Promise<TexteCourrier[]>;
  create(input: Record<string, unknown>): Promise<TexteCourrier>;
  update(id: string, input: Record<string, unknown>): Promise<TexteCourrier>;
  remove(id: string): Promise<void>;
}

export const texteCourrierGateway = token<TexteCourrierGateway>("texte-courrier");

import { token } from '../../../shared/di';
import type { ModeleImportapportDetail } from '../model/modele-importapport-detail';

/** Port d'accès aux lignes de MODELE_IMPORTAPPORT_DETAIL : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface ModeleImportapportDetailGateway {
  list(): Promise<ModeleImportapportDetail[]>;
  create(input: Record<string, unknown>): Promise<ModeleImportapportDetail>;
  update(id: string, input: Record<string, unknown>): Promise<ModeleImportapportDetail>;
  remove(id: string): Promise<void>;
  /**
   * « Valider » de l'importation des apports ([IMP-R52], CONTRAT-LOT.md, POST /api/imports/apports) : à n'appeler
   * qu'après la réponse « Oui » à la question, avec `confirme` vrai. Toute erreur de l'API est relancée avec son
   * message, tel quel (409 sans confirmation, 501 tant que l'écriture des apports n'est pas disponible).
   */
  validerImportApports(confirme: boolean): Promise<unknown>;
}

export const modeleImportapportDetailGateway = token<ModeleImportapportDetailGateway>("modele-importapport-detail");

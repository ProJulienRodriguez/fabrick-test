import { token } from '../../../shared/di';
import type { PartsHistoriqueMvt } from '../model/parts-historique-mvt';
import type { DemandeControleSurDr, IssueConfirmation, IssueDevalidation, LigneControleSurDr, ReponseExportAg } from '../model/traitements';

/** Port d'accès aux lignes de PARTS_HISTORIQUE_MVT : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface PartsHistoriqueMvtGateway {
  list(): Promise<PartsHistoriqueMvt[]>;
  create(input: Record<string, unknown>): Promise<PartsHistoriqueMvt>;
  update(id: string, input: Record<string, unknown>): Promise<PartsHistoriqueMvt>;
  remove(id: string): Promise<void>;
  /** Fiche mouvement part sociale › OK (F5), Nouveau (Ins.) en création : `POST /parts_historique_mvt/creer`. */
  creer(input: Record<string, unknown>): Promise<PartsHistoriqueMvt>;
  /** Fiche mouvement part sociale › OK (F5) en modification : `POST /parts_historique_mvt/:id/modifier`. */
  modifier(id: string, input: Record<string, unknown>): Promise<PartsHistoriqueMvt>;
  /** Liste › « Supprimer (Suppr) » : `POST /parts_historique_mvt/supprimer` (question d'origine sans `confirme`). */
  supprimerSelection(ids: number[], confirme: boolean): Promise<IssueConfirmation>;
  /** Fiche › « Dévalider » : `POST /parts_historique_mvt/:id/devalider` (mot de passe de niveau 3). */
  devalider(id: string, motDePasse: string): Promise<IssueDevalidation>;
  /** Contrôle des parts sur déclaration de récolte › « Visualiser » : `GET /parts_historique_mvt/controle-sur-dr`. */
  controleSurDr(demande: DemandeControleSurDr): Promise<LigneControleSurDr[]>;
  /** Exportation des parts sociales Invitation AG › ouverture et « Visualiser » : `GET /parts_historique_mvt/export-ag` (sans campagne : campagne en cours). */
  exportAg(campagne?: number): Promise<ReponseExportAg>;
}

export const partsHistoriqueMvtGateway = token<PartsHistoriqueMvtGateway>("parts-historique-mvt");

import { token } from '../../../shared/di';
import type { Cccavet4, RibDuBban } from '../model/cccavet4';
import type { DemandeSelectionRapide, ResultatSelectionRapide } from '../model/selection-rapide';

/** Port d'accès aux lignes de CCCAVET4 : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface Cccavet4Gateway {
  list(): Promise<Cccavet4[]>;
  create(input: Record<string, unknown>): Promise<Cccavet4>;
  update(id: string, input: Record<string, unknown>): Promise<Cccavet4>;
  remove(id: string): Promise<void>;
  /** Une fiche par son identifiant. */
  get(id: string): Promise<Cccavet4>;
  /** IBAN d'un apporteur, par n° d'ordre (onglet IBAN de la fiche apporteur). */
  deLApporteur(idApporteur: number): Promise<Cccavet4[]>;
  /** Questions « Valider quand même ? » de la fiche, dans l'ordre d'origine ; erreur si un champ * manque. */
  controler(fiche: Record<string, unknown>): Promise<string[]>;
  /** Enregistrement d'une nouvelle fiche ; `confirme` : questions acceptées. */
  creer(fiche: Record<string, unknown>, confirme: boolean): Promise<Cccavet4>;
  /** Enregistrement d'une fiche existante ; `confirme` : questions acceptées. */
  modifier(id: string, fiche: Record<string, unknown>, confirme: boolean): Promise<Cccavet4>;
  /** Suppression [APP2-R41], la question « Supprimer cet IBAN ? » ayant reçu Oui. */
  supprimer(id: string): Promise<void>;
  /** R.I.B. tiré du code pays et du BBAN de l'IBAN. */
  ribDuBban(codePays: string, bban: string): Promise<RibDuBban>;
  /**
   * Sélection rapide des apporteurs, « Lancer la simulation » (`POST /apporteurs/selection-rapide`). Route du module
   * serveur du lot, portée ici faute de port branché pour les apporteurs dans les dossiers du lot.
   */
  simulerSelectionRapide(etat: DemandeSelectionRapide): Promise<ResultatSelectionRapide>;
  /** « Valider la sélection » (`POST /apporteurs/selection-rapide/valider`) : erreur si aucun apporteur n'est retenu. */
  validerSelectionRapide(etat: DemandeSelectionRapide): Promise<ResultatSelectionRapide>;
}

export const cccavet4Gateway = token<Cccavet4Gateway>("cccavet4");

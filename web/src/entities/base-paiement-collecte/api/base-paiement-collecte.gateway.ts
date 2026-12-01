import { token } from '../../../shared/di';
import type { BasePaiementCollecte } from '../model/base-paiement-collecte';
import type { FiltreSaisieCollecte, LigneCollecteSaisie, ResultatSuppressionCollecte, SaisieCollecte } from '../model/saisie-collecte';

/** Port d'accès aux lignes de BASE_PAIEMENT_COLLECTE : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface BasePaiementCollecteGateway {
  list(): Promise<BasePaiementCollecte[]>;
  create(input: Record<string, unknown>): Promise<BasePaiementCollecte>;
  update(id: string, input: Record<string, unknown>): Promise<BasePaiementCollecte>;
  remove(id: string): Promise<void>;
  /** ZI_COLLECTE.AFFICHE_COLLECTE : lignes de la grille. */
  lignesSaisie(filtre: FiltreSaisieCollecte): Promise<LigneCollecteSaisie[]>;
  /** ZI_COLLECTE, Événement 20 : enregistre la ligne ; null si la ligne nouvelle est retirée (campagne 0). */
  enregistrerSaisie(saisie: SaisieCollecte): Promise<BasePaiementCollecte | null>;
  /** ZI_COLLECTE.Supp_COLLECTE : suppression, après la question d'origine (`confirme` sur Oui). */
  supprimerSaisie(id: number, confirme: boolean): Promise<ResultatSuppressionCollecte>;
}

export const basePaiementCollecteGateway = token<BasePaiementCollecteGateway>("base-paiement-collecte");

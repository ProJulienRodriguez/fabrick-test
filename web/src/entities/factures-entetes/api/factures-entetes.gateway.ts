import { token } from '../../../shared/di';
import type { FacturesEntetes } from '../model/factures-entetes';
import type {
  ControlePrefacture,
  DemandeControlePrefacture,
  DemandeGenerationLot,
  ResultatGeneration,
  ResultatGenerationLot,
} from '../model/facturation';
import type {
  DemandeEcritures,
  DemandeGenerationPrefactures,
  DemandePrefacture,
  DemandeVirement,
  EcrituresGenerees,
  PrefactureCalculee,
  Resultat,
  VirementCree,
} from '../model/traitements';

/** Port d'accès aux lignes de FACTURES_ENTETES : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface FacturesEntetesGateway {
  list(): Promise<FacturesEntetes[]>;
  create(input: Record<string, unknown>): Promise<FacturesEntetes>;
  update(id: string, input: Record<string, unknown>): Promise<FacturesEntetes>;
  remove(id: string): Promise<void>;
  /** Feux de la fiche préfacture (`Controle_Prefacture`, CONTRAT-LOT.md « controler-prefacture »). */
  controlerPrefacture(demande: DemandeControlePrefacture): Promise<ControlePrefacture>;
  /** « Edition facture » de la fiche préfacture (`Genere_Facture`, CONTRAT-LOT.md « generer »). */
  generer(idPrefacture: number, confirmeAvertissements: boolean): Promise<ResultatGeneration>;
  /** Édition « CO-FA-02 » de la liste des préfactures (CONTRAT-LOT.md « generer-lot »). */
  genererLot(demande: DemandeGenerationLot): Promise<ResultatGenerationLot>;
  /** « Visualiser » de la génération des préfactures : préfactures calculées, rien n'est écrit. */
  calculerPrefactures(demande: DemandeGenerationPrefactures): Promise<PrefactureCalculee[]>;
  /** « Valider la génération » : création des préfactures (opération métier suivie). */
  genererPrefactures(demande: DemandeGenerationPrefactures): Promise<Resultat<{ nombre: number }>>;
  /** Fiche préfacture : lignes ajoutées, retirées ou réordonnées, TVA recalculée (Calcule_Prefacture), rien n'est écrit. */
  calculerPrefacture(demande: DemandePrefacture): Promise<PrefactureCalculee>;
  /** Fiche préfacture, OK : en-tête, lignes et éclaté TVA (Valide_Prefacture) ; feux orange à confirmer. */
  enregistrerPrefacture(demande: DemandePrefacture): Promise<Resultat<PrefactureCalculee>>;
  /** Fiche virement, création : virement, affectation des factures retenues, contenu du fichier SEPA. */
  creerVirement(demande: DemandeVirement): Promise<Resultat<VirementCree>>;
  /** Fiche extraction comptable : « Visualiser » (sans écriture) ou création de l'extraction et de ses écritures. */
  genererEcritures(demande: DemandeEcritures): Promise<Resultat<EcrituresGenerees>>;
}

export const facturesEntetesGateway = token<FacturesEntetesGateway>("factures-entetes");

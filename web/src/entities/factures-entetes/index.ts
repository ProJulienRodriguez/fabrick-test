/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { FacturesEntetes } from './model/factures-entetes';
export type {
  ControlePrefacture,
  DemandeControlePrefacture,
  DemandeGenerationLot,
  DetailTvaControle,
  FeuPrefacture,
  ResultatGeneration,
  ResultatGenerationLot,
} from './model/facturation';
export type {
  DemandeEcritures,
  DemandeGenerationPrefactures,
  DemandePrefacture,
  DemandeVirement,
  EcrituresGenerees,
  LigneCalculee,
  LigneComptable,
  PrefactureCalculee,
  Resultat,
  TvaCalculee,
  VirementCree,
} from './model/traitements';
export { facturesEntetesGateway, type FacturesEntetesGateway } from './api/factures-entetes.gateway';

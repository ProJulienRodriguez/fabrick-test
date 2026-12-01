/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { DeclarationRecolte } from './model/declaration-recolte';
export type {
  DeclarationEnregistree,
  FiltreSaisieDeclarations,
  LigneDeclarationSaisie,
  ReglagesDrSv8,
  SaisieDeclaration,
} from './model/saisie-declarations';
export { declarationRecolteGateway, type DeclarationRecolteGateway } from './api/declaration-recolte.gateway';

/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { AlcoolObtenu } from './model/alcool-obtenu';
export type {
  ApportApporteurApurement,
  ApportApurementSv8,
  ApporteurDeLApportApurement,
  ApportsAffectablesTransfert,
  ApporteurApurementSv8,
  ApporteurControleApurement,
  ApportLieApurement,
  LectureApurementSv8,
  TransfertApurementSv8,
  DemandeAffectationSv8,
  DemandeControleApurementSv8,
  DemandeEnregistrementApurementSv8,
  ElementControleApurementSv8,
  FeuApurementSv8,
  LigneAffectationSv8,
  LigneControleApurement,
  LigneEnregistrementAlcoolObtenu,
  NombreSaisi,
  ResultatControleApurementSv8,
} from './model/apurement-sv8';
export { alcoolObtenuGateway, type AlcoolObtenuGateway } from './api/alcool-obtenu.gateway';

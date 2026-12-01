/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type {
  CorpsControleDrm,
  CorpsDevaliderDepotDrm,
  CorpsGenererDrm,
  CorpsValiderDepotDrm,
  DroitDrm,
  DrmCompteursAlcoolMensuel,
  ElementFeuDrm,
  EtatDepotDrm,
  IssueDepotDrm,
  LigneDrm,
  NombreApi,
  QuantiteDrm,
  QuestionValidationDepotDrm,
  ReponseControleDrm,
  ReponseGenererDrm,
  RubriqueDrm,
} from './model/drm-compteurs-alcool-mensuel';
export { drmCompteursAlcoolMensuelGateway, type DrmCompteursAlcoolMensuelGateway } from './api/drm-compteurs-alcool-mensuel.gateway';

/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type {
  CorpsControleDrm,
  CorpsGenererDrm,
  DroitDrm,
  DrmCompteursAlcoolMensuel,
  ElementFeuDrm,
  EtatDepotDrm,
  LigneDrm,
  NombreApi,
  QuantiteDrm,
  ReponseControleDrm,
  ReponseGenererDrm,
  RubriqueDrm,
} from './model/drm-compteurs-alcool-mensuel';
export { drmCompteursAlcoolMensuelGateway, type DrmCompteursAlcoolMensuelGateway } from './api/drm-compteurs-alcool-mensuel.gateway';

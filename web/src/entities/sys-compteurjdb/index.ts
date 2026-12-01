/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type {
  CompteUtilisateur,
  DemandeVerrouillage,
  GroupeUtilisateurs,
  ResultatVerrouillage,
  SaisieCompteUtilisateur,
  SysCompteurJDB,
} from './model/sys-compteurjdb';
export { sysCompteurJDBGateway, type SysCompteurJDBGateway } from './api/sys-compteurjdb.gateway';

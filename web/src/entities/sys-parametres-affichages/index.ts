/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { SysParametresAffichages } from './model/sys-parametres-affichages';
export { sysParametresAffichagesGateway, type SysParametresAffichagesGateway } from './api/sys-parametres-affichages.gateway';

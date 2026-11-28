/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { SysParametresAffichagesDefaut } from './model/sys-parametres-affichages-defaut';
export { sysParametresAffichagesDefautGateway, type SysParametresAffichagesDefautGateway } from './api/sys-parametres-affichages-defaut.gateway';

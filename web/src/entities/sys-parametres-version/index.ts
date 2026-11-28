/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { SysParametresVersion } from './model/sys-parametres-version';
export { sysParametresVersionGateway, type SysParametresVersionGateway } from './api/sys-parametres-version.gateway';

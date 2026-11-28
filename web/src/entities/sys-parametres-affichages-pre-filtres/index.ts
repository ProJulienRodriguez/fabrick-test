/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { SysParametresAffichagesPreFiltres } from './model/sys-parametres-affichages-pre-filtres';
export { sysParametresAffichagesPreFiltresGateway, type SysParametresAffichagesPreFiltresGateway } from './api/sys-parametres-affichages-pre-filtres.gateway';

import { token } from '../../../shared/di';
import type { SysParametresAffichagesPreFiltres } from '../model/sys-parametres-affichages-pre-filtres';

/** Port d'accès aux lignes de SYS_PARAMETRES_AFFICHAGES_PRE_FILTRES : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface SysParametresAffichagesPreFiltresGateway {
  list(): Promise<SysParametresAffichagesPreFiltres[]>;
  create(input: Record<string, unknown>): Promise<SysParametresAffichagesPreFiltres>;
  update(id: string, input: Record<string, unknown>): Promise<SysParametresAffichagesPreFiltres>;
  remove(id: string): Promise<void>;
}

export const sysParametresAffichagesPreFiltresGateway = token<SysParametresAffichagesPreFiltresGateway>("sys-parametres-affichages-pre-filtres");

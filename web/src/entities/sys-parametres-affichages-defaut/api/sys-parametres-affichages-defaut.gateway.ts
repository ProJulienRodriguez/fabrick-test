import { token } from '../../../shared/di';
import type { SysParametresAffichagesDefaut } from '../model/sys-parametres-affichages-defaut';

/** Port d'accès aux lignes de SYS_Parametres_Affichages_Defaut : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface SysParametresAffichagesDefautGateway {
  list(): Promise<SysParametresAffichagesDefaut[]>;
  create(input: Record<string, unknown>): Promise<SysParametresAffichagesDefaut>;
  update(id: string, input: Record<string, unknown>): Promise<SysParametresAffichagesDefaut>;
  remove(id: string): Promise<void>;
}

export const sysParametresAffichagesDefautGateway = token<SysParametresAffichagesDefautGateway>("sys-parametres-affichages-defaut");

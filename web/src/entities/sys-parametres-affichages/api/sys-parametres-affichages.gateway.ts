import { token } from '../../../shared/di';
import type { SysParametresAffichages } from '../model/sys-parametres-affichages';

/** Port d'accès aux lignes de SYS_Parametres_Affichages : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface SysParametresAffichagesGateway {
  list(): Promise<SysParametresAffichages[]>;
  create(input: Record<string, unknown>): Promise<SysParametresAffichages>;
  update(id: string, input: Record<string, unknown>): Promise<SysParametresAffichages>;
  remove(id: string): Promise<void>;
}

export const sysParametresAffichagesGateway = token<SysParametresAffichagesGateway>("sys-parametres-affichages");

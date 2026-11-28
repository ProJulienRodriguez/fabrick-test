import { token } from '../../../shared/di';
import type { SysParametresVersion } from '../model/sys-parametres-version';

/** Port d'accès aux lignes de SYS_Parametres_Version : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface SysParametresVersionGateway {
  list(): Promise<SysParametresVersion[]>;
  create(input: Record<string, unknown>): Promise<SysParametresVersion>;
  update(id: string, input: Record<string, unknown>): Promise<SysParametresVersion>;
  remove(id: string): Promise<void>;
}

export const sysParametresVersionGateway = token<SysParametresVersionGateway>("sys-parametres-version");

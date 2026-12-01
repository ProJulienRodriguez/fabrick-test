import { Injectable } from '@nestjs/common';
import { ApportTransfertRepartitionService } from '../application/apport-transfert-repartition.service';

/**
 * Surface publique du lot L10 pour les autres modules (demande du lot L1, DECISIONS.md l. 1416) : liaisons des
 * transferts aux apports dans l'apurement SV8 (APPORT_TRANSFERT_REPARTITION). Un module appelant définit son port local
 * (application/ports) et un adaptateur (infrastructure) qui appelle cette passerelle ; il l'obtient en important
 * DeclarationsDeRecolteEtSv8Module, qui l'exporte. Les écritures rejoignent la transaction du cœur en cours.
 */
@Injectable()
export class LiaisonsApurementSv8Gateway {
  constructor(private readonly repartitions: ApportTransfertRepartitionService) {}

  /** Le transfert est-il lié à des apports dans l'apurement SV8 ? */
  liaisonsExistent(idTransfert: number): Promise<boolean> {
    return this.repartitions.liaisonsExistent(idTransfert);
  }

  /** Supprime les liaisons du transfert ; renvoie le nombre de lignes supprimées. */
  supprimerLiaisons(idTransfert: number): Promise<number> {
    return this.repartitions.supprimerLiaisons(idTransfert);
  }
}

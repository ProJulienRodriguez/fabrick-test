import { Injectable } from '@nestjs/common';
import { CourtiersService } from '../application/courtiers.service';
import { TransporteursService } from '../application/transporteurs.service';
import type { Courtiers } from '../domain/courtiers';
import type { Transporteurs } from '../domain/transporteurs';

export type { Courtiers } from '../domain/courtiers';
export type { Transporteurs } from '../domain/transporteurs';

/**
 * Surface publique de COURTIERS et TRANSPORTEURS (propriétaire : L18), décision « Question L7 »
 * (DECISIONS-AUTRES-LOTS.md l. 1124) : lecture par identifiant et écriture (création, modification). Les contrôles
 * de la fiche (Controle_Fiche_Local) restent au lot appelant (tiers-et-pays), qui les applique avant d'écrire.
 */
@Injectable()
export class CourtiersGateway {
  constructor(private readonly service: CourtiersService) {}

  /** Le courtier ; 404 s'il n'existe pas. */
  lire(id: number | string): Promise<Courtiers> {
    return this.service.get(String(id));
  }

  creer(ligne: Partial<Courtiers>): Promise<Courtiers> {
    return this.service.create(ligne);
  }

  /** 404 s'il n'existe pas. */
  modifier(id: number | string, ligne: Partial<Courtiers>): Promise<Courtiers> {
    return this.service.update(String(id), ligne);
  }
}

/** Voir CourtiersGateway : même surface pour TRANSPORTEURS. */
@Injectable()
export class TransporteursGateway {
  constructor(private readonly service: TransporteursService) {}

  /** Le transporteur ; 404 s'il n'existe pas. */
  lire(id: number | string): Promise<Transporteurs> {
    return this.service.get(String(id));
  }

  creer(ligne: Partial<Transporteurs>): Promise<Transporteurs> {
    return this.service.create(ligne);
  }

  /** 404 s'il n'existe pas. */
  modifier(id: number | string, ligne: Partial<Transporteurs>): Promise<Transporteurs> {
    return this.service.update(String(id), ligne);
  }
}

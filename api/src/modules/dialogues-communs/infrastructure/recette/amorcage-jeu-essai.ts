import { Inject, Injectable, type OnApplicationBootstrap } from '@nestjs/common';
import { amorcerLignes } from '../../../../core/persistence/amorcage';
import { ApporteursRepository } from '../../application/ports/apporteurs.repository';
import { BasePaiementCollecteRepository } from '../../application/ports/base-paiement-collecte.repository';
import { DeclarationRecolteRepository } from '../../application/ports/declaration-recolte.repository';
import { PiecesJointesRepository } from '../../application/ports/pieces-jointes.repository';
import { Sv8VolumeRepository } from '../../application/ports/sv8-volume.repository';
import {
  APPORTEURS_JEU_ESSAI,
  COLLECTES_JEU_ESSAI,
  DECLARATIONS_JEU_ESSAI,
  PIECES_JOINTES_JEU_ESSAI,
  SV8_JEU_ESSAI,
} from './jeu-essai';

/**
 * Jeton : le jeu d'essai du lot est-il amorcé au démarrage ? Vrai sans base seulement (API en mémoire), faux avec une
 * base (production) : voir dialogues-communs.module.ts.
 */
export const JEU_ESSAI_EN_MEMOIRE = Symbol('dialogues-communs.jeu-essai-en-memoire');

export interface DepotsDuLot {
  apporteurs: ApporteursRepository;
  declarations: DeclarationRecolteRepository;
  sv8: Sv8VolumeRepository;
  collectes: BasePaiementCollecteRepository;
  piecesJointes: PiecesJointesRepository;
}

const cle = (valeur: number | undefined): string => String(valeur ?? '');

/** Crée les lignes absentes du jeu d'essai (apporteurs d'abord, liaisons) ; l'existant n'est jamais modifié. */
export async function amorcerJeuEssai(depots: DepotsDuLot): Promise<void> {
  await amorcerLignes(depots.apporteurs, APPORTEURS_JEU_ESSAI, (l) => cle(l.IDAPPORTEURS));
  await amorcerLignes(depots.declarations, DECLARATIONS_JEU_ESSAI, (l) => cle(l.IDDECLARATION_RECOLTE));
  await amorcerLignes(depots.sv8, SV8_JEU_ESSAI, (l) => cle(l.IDSV8_VOLUME));
  await amorcerLignes(depots.collectes, COLLECTES_JEU_ESSAI, (l) => cle(l.IDBASE_PAIEMENT_COLLECTE));
  await amorcerLignes(depots.piecesJointes, PIECES_JOINTES_JEU_ESSAI, (l) => cle(l.IDPieces_Jointes));
}

/** Amorce au démarrage le jeu d'essai du lot dans les dépôts en mémoire, si le réglage l'active (rien sinon). */
@Injectable()
export class AmorcageJeuEssaiRecette implements OnApplicationBootstrap {
  constructor(
    @Inject(JEU_ESSAI_EN_MEMOIRE) private readonly actif: boolean,
    private readonly apporteurs: ApporteursRepository,
    private readonly declarations: DeclarationRecolteRepository,
    private readonly sv8: Sv8VolumeRepository,
    private readonly collectes: BasePaiementCollecteRepository,
    private readonly piecesJointes: PiecesJointesRepository,
  ) {}

  async onApplicationBootstrap(): Promise<void> {
    if (!this.actif) return;
    await amorcerJeuEssai({
      apporteurs: this.apporteurs,
      declarations: this.declarations,
      sv8: this.sv8,
      collectes: this.collectes,
      piecesJointes: this.piecesJointes,
    });
  }
}

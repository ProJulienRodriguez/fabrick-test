import { Inject, Injectable, type OnApplicationBootstrap } from '@nestjs/common';
import { amorcerLignes } from '../../../../core/persistence/amorcage';
import { PartsHistoriqueMvtRepository } from '../../application/ports/parts-historique-mvt.repository';
import { MOUVEMENTS_JEU_ESSAI } from './jeu-essai';

/**
 * Jeton : le jeu d'essai du lot est-il amorcé au démarrage ? Vrai sans base seulement (API en mémoire), faux avec une
 * base : c'est alors database/jeu-essai/parts-sociales.sql qui est chargé (modèle des lots apporteurs et facturation).
 */
export const JEU_ESSAI_EN_MEMOIRE = Symbol('parts-sociales.jeu-essai-en-memoire');

/** Amorce au démarrage, si le réglage l'active (rien sinon), les mouvements de parts du jeu d'essai (lignes absentes seulement). */
@Injectable()
export class AmorcageJeuEssaiPartsSociales implements OnApplicationBootstrap {
  constructor(
    @Inject(JEU_ESSAI_EN_MEMOIRE) private readonly actif: boolean,
    private readonly mouvements: PartsHistoriqueMvtRepository,
  ) {}

  async onApplicationBootstrap(): Promise<void> {
    if (!this.actif) return;
    await amorcerLignes(this.mouvements, MOUVEMENTS_JEU_ESSAI, (ligne) => String(ligne.IDPARTS_HISTORIQUE ?? ''));
  }
}

import { Inject, Injectable, type OnApplicationBootstrap } from '@nestjs/common';
import { amorcerLignes } from '../../../../core/persistence/amorcage';
import { BanquesRepository } from '../../application/ports/banques.repository';
import { BANQUES_JEU_ESSAI } from './jeu-essai';

/**
 * Jeton : le jeu d'essai du lot est-il amorcé au démarrage ? Vrai sans base seulement (API en mémoire), faux avec une
 * base : c'est alors database/jeu-essai/facturation-et-reglements.sql qui est chargé (modèle du lot apporteurs).
 */
export const JEU_ESSAI_EN_MEMOIRE = Symbol('facturation-et-reglements.jeu-essai-en-memoire');

/** Amorce au démarrage, si le réglage l'active (rien sinon), les banques du jeu d'essai (lignes absentes seulement). */
@Injectable()
export class AmorcageJeuEssaiFacturation implements OnApplicationBootstrap {
  constructor(
    @Inject(JEU_ESSAI_EN_MEMOIRE) private readonly actif: boolean,
    private readonly banques: BanquesRepository,
  ) {}

  async onApplicationBootstrap(): Promise<void> {
    if (!this.actif) return;
    await amorcerLignes(this.banques, BANQUES_JEU_ESSAI, (ligne) => String(ligne.IDBANQUES ?? ''));
  }
}

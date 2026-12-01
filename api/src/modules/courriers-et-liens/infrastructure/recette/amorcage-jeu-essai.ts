import { Inject, Injectable, type OnApplicationBootstrap } from '@nestjs/common';
import { amorcerLignes } from '../../../../core/persistence/amorcage';
import { EmailingEnteteRepository } from '../../application/ports/emailing-entete.repository';
import { ENVOIS_JEU_ESSAI } from './jeu-essai';

/**
 * Jeton : le jeu d'essai du lot est-il amorcé au démarrage ? Vrai sans base seulement (API en mémoire), faux avec une
 * base (production, recette avec base : c'est database/jeu-essai/courriers-et-liens.sql qui est chargé).
 * Même mécanisme que dialogues-communs (infrastructure/recette).
 */
export const JEU_ESSAI_EN_MEMOIRE = Symbol('courriers-et-liens.jeu-essai-en-memoire');

/** Crée les envois absents du jeu d'essai ; l'existant n'est jamais modifié. */
export async function amorcerJeuEssai(envois: EmailingEnteteRepository): Promise<void> {
  await amorcerLignes(envois, ENVOIS_JEU_ESSAI, (ligne) => String(ligne.IDEMAILING_ENTETE ?? ''));
}

/** Amorce au démarrage le jeu d'essai du lot dans le dépôt en mémoire, si le réglage l'active (rien sinon). */
@Injectable()
export class AmorcageJeuEssaiRecette implements OnApplicationBootstrap {
  constructor(
    @Inject(JEU_ESSAI_EN_MEMOIRE) private readonly actif: boolean,
    private readonly envois: EmailingEnteteRepository,
  ) {}

  async onApplicationBootstrap(): Promise<void> {
    if (!this.actif) return;
    await amorcerJeuEssai(this.envois);
  }
}

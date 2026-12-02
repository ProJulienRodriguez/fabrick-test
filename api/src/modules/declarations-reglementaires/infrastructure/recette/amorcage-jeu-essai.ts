import { Inject, Injectable, type OnApplicationBootstrap } from '@nestjs/common';
import { amorcerLignes } from '../../../../core/persistence/amorcage';
import { EtatFragrimerApporteursRepository } from '../../application/ports/etat-fragrimer-apporteurs.repository';
import { EtatFragrimerApportsRepository } from '../../application/ports/etat-fragrimer-apports.repository';
import { EtatFragrimerDetailRepository } from '../../application/ports/etat-fragrimer-detail.repository';
import { EtatFragrimerEnteteRepository } from '../../application/ports/etat-fragrimer-entete.repository';
import { EtatFragrimerProduitsRepository } from '../../application/ports/etat-fragrimer-produits.repository';
import { APPORTEURS_JEU_ESSAI, APPORTS_JEU_ESSAI, DETAIL_JEU_ESSAI, ETATS_JEU_ESSAI, PRODUITS_JEU_ESSAI } from './jeu-essai';

/**
 * Jeton : le jeu d'essai du lot est-il amorcé au démarrage ? Vrai sans base seulement (API en mémoire), faux avec une
 * base : c'est alors database/jeu-essai/declarations-reglementaires.sql qui est chargé (modèle des lots parts-sociales,
 * apporteurs et facturation).
 */
export const JEU_ESSAI_EN_MEMOIRE = Symbol('declarations-reglementaires.jeu-essai-en-memoire');

/** Amorce au démarrage, si le réglage l'active (rien sinon), les états FranceAgriMer du jeu d'essai (lignes absentes seulement). */
@Injectable()
export class AmorcageJeuEssaiDeclarationsReglementaires implements OnApplicationBootstrap {
  constructor(
    @Inject(JEU_ESSAI_EN_MEMOIRE) private readonly actif: boolean,
    private readonly etats: EtatFragrimerEnteteRepository,
    private readonly details: EtatFragrimerDetailRepository,
    private readonly apports: EtatFragrimerApportsRepository,
    private readonly apporteurs: EtatFragrimerApporteursRepository,
    private readonly produits: EtatFragrimerProduitsRepository,
  ) {}

  async onApplicationBootstrap(): Promise<void> {
    if (!this.actif) return;
    await amorcerLignes(this.etats, ETATS_JEU_ESSAI, (ligne) => String(ligne.IDETAT_FRAGRIMER_ENTETE ?? ''));
    await amorcerLignes(this.details, DETAIL_JEU_ESSAI, (ligne) => String(ligne.IDETAT_FRAGRIMER_DETAIL ?? ''));
    await amorcerLignes(this.apports, APPORTS_JEU_ESSAI, (ligne) => String(ligne.IDETAT_FRAGRIMER_APPORTS ?? ''));
    await amorcerLignes(this.apporteurs, APPORTEURS_JEU_ESSAI, (ligne) => String(ligne.IDETAT_FRAGRIMER_APPORTEURS ?? ''));
    await amorcerLignes(this.produits, PRODUITS_JEU_ESSAI, (ligne) => String(ligne.IDETAT_FRAGRIMER_PRODUITS ?? ''));
  }
}

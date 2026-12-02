import { Inject, Injectable, type OnApplicationBootstrap } from '@nestjs/common';
import { amorcerLignes } from '../../../../core/persistence/amorcage';
import type { BannetteLocale, CompteFacturation } from '../../domain/compte-facturation';
import { BannetteLocaleRepository } from '../../application/ports/bannette-locale.repository';
import { CompteFacturationRepository } from '../../application/ports/compte-facturation.repository';
import type { DonneesBeeFact } from '../bee-fact/bee-fact.adapters';

/*
 * Jeu d'essai du lot, amorcé au démarrage SANS base seulement (API en mémoire) ; avec une base, c'est
 * database/jeu-essai/factures-d-achat.sql qui sème DF_COMPTE et DF_BANNETTE. La doublure de Bee-Fact est servie sans
 * base, ou avec BEEFACT_DOUBLURE=1 (recette seulement) ; les UUID de ses bannettes sont ceux de DF_BANNETTE 100 et 101
 * du jeu SQL. Données fictives.
 *
 * Cas couverts : bannette 100 de type 2 (cochée d'office) et 101 de type 1 ; factures dans chacune (liste) ; une
 * facture dont la dernière étape est une entrée en bannette (colonne Cycle de vie) ; un compte sans secret.
 */

export const JEU_ESSAI_EN_MEMOIRE = Symbol('factures-d-achat.jeu-essai-en-memoire');

export const BANNETTES_JEU_ESSAI: BannetteLocale[] = [
  { IDDF_BANNETTE: 100, Nom: 'Factures à traiter', UUID: 'bannette-essai-100', Type: 2 },
  { IDDF_BANNETTE: 101, Nom: 'Factures traitées', UUID: 'bannette-essai-101', Type: 1 },
];

export const COMPTES_JEU_ESSAI: CompteFacturation[] = [{ IDDF_COMPTE: 100, Nom: 'Compte de démonstration', Identifiant: 'compte-essai', IP_publique: '192.0.2.10' }];

const facture = (uuid: string, numero: string, fournisseur: string, bannette: { uuid: string; name: string }, ht: string, ttc: string) => ({
  uuid,
  box: bannette,
  data: {
    id: numero,
    seller: { name: fournisseur },
    issueDate: '2025-09-15',
    dueDate: '2025-10-15',
    totals: { vatExclusiveTotalAmount: ht, vatInclusiveTotalAmount: ttc },
  },
});

const B100 = { uuid: 'bannette-essai-100', name: 'Factures à traiter' };
const B101 = { uuid: 'bannette-essai-101', name: 'Factures traitées' };

export const BEE_FACT_JEU_ESSAI: DonneesBeeFact = {
  bannettes: [B100, B101],
  factures: {
    [B100.uuid]: [
      facture('facture-essai-100', 'FA-ESSAI-100', 'Fournisseur fictif A', B100, '1000.00', '1200.00'),
      facture('facture-essai-101', 'FA-ESSAI-101', 'Fournisseur fictif B', B100, '250.50', '300.60'),
    ],
    [B101.uuid]: [facture('facture-essai-102', 'FA-ESSAI-102', 'Fournisseur fictif A', B101, '80.00', '96.00')],
  },
  cycles: {
    'facture-essai-100': [
      { name: 'app_box_entered', reason: 'Factures à traiter', statusAt: '2025-09-15T08:00:00+02:00' },
      { name: 'fr_e_invoicing_200', reason: '', statusAt: '2025-09-15T09:00:00+02:00' },
    ],
    'facture-essai-102': [
      { name: 'fr_e_invoicing_204', reason: '', statusAt: '2025-09-20T10:00:00+02:00' },
      { name: 'app_box_entered', reason: 'Factures traitées', statusAt: '2025-09-21T10:00:00+02:00' },
    ],
  },
};

/** Amorce au démarrage, si actif (sans base), les comptes et bannettes du jeu d'essai (lignes absentes seulement). */
@Injectable()
export class AmorcageJeuEssaiFacturesDAchat implements OnApplicationBootstrap {
  constructor(
    @Inject(JEU_ESSAI_EN_MEMOIRE) private readonly actif: boolean,
    private readonly comptes: CompteFacturationRepository,
    private readonly bannettes: BannetteLocaleRepository,
  ) {}

  async onApplicationBootstrap(): Promise<void> {
    if (!this.actif) return;
    await amorcerLignes(this.comptes, COMPTES_JEU_ESSAI, (ligne) => String(ligne.IDDF_COMPTE ?? ''));
    await amorcerLignes(this.bannettes, BANNETTES_JEU_ESSAI, (ligne) => String(ligne.IDDF_BANNETTE ?? ''));
  }
}

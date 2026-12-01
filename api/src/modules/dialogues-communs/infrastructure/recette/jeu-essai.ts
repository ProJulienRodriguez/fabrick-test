import type { Apporteurs } from '../../domain/apporteurs';
import type { BasePaiementCollecte } from '../../domain/base-paiement-collecte';
import type { DeclarationRecolte } from '../../domain/declaration-recolte';
import type { PiecesJointes } from '../../domain/pieces-jointes';
import type { ProduitDeZone } from '../../domain/rules/saisie-sv8';
import type { Sv8Volume } from '../../domain/sv8-volume';

/*
 * Jeu d'essai du lot L20 pour le démarrage sans base : mêmes lignes que database/jeu-essai/dialogues-communs.sql
 * (données fictives ; jeu-essai.spec.ts vérifie que les deux restent identiques). Avec base, c'est le fichier SQL
 * qui est chargé avant chaque recette ; sans base, AmorcageJeuEssaiRecette crée ces lignes au démarrage.
 */

export const ZONES_JEU_ESSAI: ReadonlyMap<number, string> = new Map([
  [100, 'Zone essai Nord'],
  [101, 'Zone essai Sud'],
]);

export const PRODUITS_DE_ZONE_JEU_ESSAI: readonly ProduitDeZone[] = [
  { IDZONE_VITICOLE: 100, IDSV8_PRODUIT: 100, TAUX: '0.120000' },
  { IDZONE_VITICOLE: 100, IDSV8_PRODUIT: 101, TAUX: '0.100000' },
  { IDZONE_VITICOLE: 101, IDSV8_PRODUIT: 100, TAUX: '0.200000' },
];

const apporteur = (
  IDAPPORTEURS: number,
  CODE_APPORTEUR: string,
  RAISON_SOCIALE: string,
  options: { EST_INACTIF?: boolean; IDZONE_VITICOLE?: number; IDAPPORTEURS_GROUPEMENT?: number; APPORTEUR_PARTIEL?: boolean } = {},
): Apporteurs => ({
  IDAPPORTEURS,
  CODE_APPORTEUR,
  RAISON_SOCIALE,
  NOCVI_EVV: `CVI0000${IDAPPORTEURS}`,
  EST_INACTIF: options.EST_INACTIF ?? false,
  IDZONE_VITICOLE: options.IDZONE_VITICOLE,
  IDAPPORTEURS_GROUPEMENT: options.IDAPPORTEURS_GROUPEMENT,
  APPORTEUR_PARTIEL: options.APPORTEUR_PARTIEL ?? false,
  AdresseElectronique: '',
});

/** Groupement (103) d'abord : liaison IDAPPORTEURS_GROUPEMENT de l'apporteur 100. */
export const APPORTEURS_JEU_ESSAI: readonly Apporteurs[] = [
  apporteur(103, 'ESS-GRP', 'Groupement Essai'),
  apporteur(100, 'ESS-100', 'EARL Essai Alpha', { IDZONE_VITICOLE: 100, IDAPPORTEURS_GROUPEMENT: 103, APPORTEUR_PARTIEL: true }),
  apporteur(101, 'ESS-101', 'SCEA Essai Beta'),
  apporteur(102, 'ESS-102', 'GAEC Essai Inactif', { EST_INACTIF: true, IDZONE_VITICOLE: 101 }),
  apporteur(104, 'ESS-104', 'Abbaye Essai', { IDZONE_VITICOLE: 100 }),
  // Inactif trié en dernier dans la grille ZI_COLLECTE (une collecte supprimable par passe), absent de ZI_DR_SV8.
  apporteur(105, 'ESS-INA-105', 'Vignoble Essai Inactif Zeta', { EST_INACTIF: true }),
];

const declaration = (
  IDDECLARATION_RECOLTE: number,
  CAMPAGNE: number,
  IDAPPORTEURS: number,
  VOLUME: number,
  SURFACE: number,
  DEGRE: number,
  VOLUME_LIES: number,
): DeclarationRecolte => ({
  IDDECLARATION_RECOLTE,
  CAMPAGNE,
  IDAPPORTEURS,
  VOLUME,
  SURFACE,
  DEGRE,
  VOLUME_LIES,
  ALCOOL_EN_FRANCHISE: 0,
  RENDEMENT_KG_HL: 0,
  ALCOOL_APPORTE_AILLEURS: 0,
});

export const DECLARATIONS_JEU_ESSAI: readonly DeclarationRecolte[] = [
  declaration(100, 2024, 100, 120, 1.5, 10.5, 2),
  declaration(101, 2025, 100, 90, 1, 11, 1.5),
  declaration(102, 2025, 101, 50, 0.8, 10, 0),
  declaration(103, 2024, 101, 45, 0.8, 10.2, 0),
  declaration(104, 2023, 101, 40, 0.8, 9.8, 0),
  declaration(105, 2025, 104, 60, 0.75, 10.4, 1),
];

export const SV8_JEU_ESSAI: readonly Sv8Volume[] = [
  { IDSV8_VOLUME: 100, CAMPAGNE: 2024, IDSV8_PRODUIT: 101, IDAPPORTEURS: 100, IDZONE_VITICOLE: 100, HLPRO: 4, TAUX: 0, ALCLIV: 0.4, HLTOTAUX: 0 },
  { IDSV8_VOLUME: 101, CAMPAGNE: 2023, IDSV8_PRODUIT: 100, IDAPPORTEURS: 100, IDZONE_VITICOLE: 100, HLPRO: 3, TAUX: 0.12, ALCLIV: 0.36, HLTOTAUX: 0 },
  { IDSV8_VOLUME: 102, CAMPAGNE: 2025, IDSV8_PRODUIT: 100, IDAPPORTEURS: 100, IDZONE_VITICOLE: 100, HLPRO: 10, TAUX: 0.12, ALCLIV: 1.2, HLTOTAUX: 12 },
];

export const COLLECTES_JEU_ESSAI: readonly BasePaiementCollecte[] = [
  { IDBASE_PAIEMENT_COLLECTE: 100, IDAPPORTEURS: 100, CAMPAGNE: 2024, ALCOOL: 10, TARIF: 2, MONTANT: 20 },
  { IDBASE_PAIEMENT_COLLECTE: 101, IDAPPORTEURS: 102, CAMPAGNE: 2025, ALCOOL: 4, TARIF: 2.5, MONTANT: 10 },
  { IDBASE_PAIEMENT_COLLECTE: 102, IDAPPORTEURS: 101, CAMPAGNE: 2025, ALCOOL: 12.345, TARIF: 3.1, MONTANT: 38.27 },
  { IDBASE_PAIEMENT_COLLECTE: 103, IDAPPORTEURS: 105, CAMPAGNE: 2025, ALCOOL: 8, TARIF: 2, MONTANT: 16 },
  { IDBASE_PAIEMENT_COLLECTE: 104, IDAPPORTEURS: 105, CAMPAGNE: 2024, ALCOOL: 7, TARIF: 2, MONTANT: 14 },
  { IDBASE_PAIEMENT_COLLECTE: 105, IDAPPORTEURS: 105, CAMPAGNE: 2023, ALCOOL: 6, TARIF: 2, MONTANT: 12 },
];

export const PIECES_JOINTES_JEU_ESSAI: readonly PiecesJointes[] = [
  { IDPieces_Jointes: 100, Table_Liee: 'APPORTEURS', IDEnreg_Liee: 100, Chemin_Partiel: 'Contrats', Nom_Fichier: 'contrat-essai.pdf', DateMaj: '2025-09-15 10:00:00', Operateur: 'essai' },
  { IDPieces_Jointes: 101, Table_Liee: 'APPORTEURS', IDEnreg_Liee: 100, Chemin_Partiel: 'Contrats', Nom_Fichier: 'avenant-essai.pdf', Operateur: 'essai' },
];

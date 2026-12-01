import type { Apporteurs } from '../apporteurs';
import type { BasePaiementCollecte } from '../base-paiement-collecte';
import { lignesCollecteSaisie } from './affichage-collecte';

const apporteurs: Apporteurs[] = [
  { IDAPPORTEURS: 101, CODE_APPORTEUR: 'APP101', RAISON_SOCIALE: 'Vignoble Beta', EST_INACTIF: false },
  { IDAPPORTEURS: 102, CODE_APPORTEUR: 'APP102', RAISON_SOCIALE: 'Domaine Inactif', EST_INACTIF: true },
];
const collectes: BasePaiementCollecte[] = [
  { IDBASE_PAIEMENT_COLLECTE: 100, IDAPPORTEURS: 101, CAMPAGNE: 2024, ALCOOL: 10, TARIF: 2, MONTANT: 20, IDPREFACTURES_ENTETES: 100 },
  { IDBASE_PAIEMENT_COLLECTE: 101, IDAPPORTEURS: 101, CAMPAGNE: 2025, ALCOOL: 4, TARIF: 2.5, MONTANT: 10 },
];
const factures = (id: number): string => (id === 100 ? 'FA0000100' : '');

describe('ZI_COLLECTE.AFFICHE_COLLECTE : grille de la collecte', () => {
  it('sans apporteur : tous les apporteurs (inactifs compris), triés par raison sociale puis campagne décroissante, avec la facture', () => {
    const lignes = lignesCollecteSaisie(apporteurs, collectes, { IDAPPORTEURS: 0, CAMPAGNE: 0 }, factures);
    expect(lignes.map((l) => [l.RAISON_SOCIALE, l.CAMPAGNE, l.FACTURE])).toEqual([
      ['Domaine Inactif', 0, ''],
      ['Vignoble Beta', 2025, ''],
      ['Vignoble Beta', 2024, 'FA0000100'],
    ]);
  });

  it('avec un apporteur et une campagne sans collecte : une ligne vide sur la campagne choisie', () => {
    const lignes = lignesCollecteSaisie(apporteurs, collectes, { IDAPPORTEURS: 101, CAMPAGNE: 2023 }, factures);
    expect(lignes).toEqual([
      expect.objectContaining({ IDBASE_PAIEMENT_COLLECTE: 0, IDAPPORTEURS: 101, CAMPAGNE: 2023, MONTANT: '0.000000' }),
    ]);
  });
});

import type { Apporteurs } from '../apporteurs';
import type { DeclarationRecolte } from '../declaration-recolte';
import type { Sv8Volume } from '../sv8-volume';
import { lignesDeclarationsSaisie, sommesSv8 } from './affichage-dr';

const apporteurs: Apporteurs[] = [
  { IDAPPORTEURS: 101, CODE_APPORTEUR: 'APP101', RAISON_SOCIALE: 'Vignoble Beta', EST_INACTIF: false, IDAPPORTEURS_GROUPEMENT: 100 },
  { IDAPPORTEURS: 100, CODE_APPORTEUR: 'GRP100', RAISON_SOCIALE: 'Alpha Groupement', EST_INACTIF: false },
  { IDAPPORTEURS: 102, CODE_APPORTEUR: 'APP102', RAISON_SOCIALE: 'Domaine Inactif', EST_INACTIF: true },
];
const declarations: DeclarationRecolte[] = [
  { IDDECLARATION_RECOLTE: 100, IDAPPORTEURS: 101, CAMPAGNE: 2024, VOLUME: 120, SURFACE: 1.5 },
  { IDDECLARATION_RECOLTE: 101, IDAPPORTEURS: 101, CAMPAGNE: 2025, VOLUME: 90, SURFACE: 1 },
];
const sv8: Sv8Volume[] = [
  { IDSV8_VOLUME: 100, IDAPPORTEURS: 101, CAMPAGNE: 2025, IDSV8_PRODUIT: 100, HLPRO: 10, ALCLIV: 1.2 },
  { IDSV8_VOLUME: 101, IDAPPORTEURS: 101, CAMPAGNE: 2025, IDSV8_PRODUIT: 101, HLPRO: 5, ALCLIV: 0.5 },
  { IDSV8_VOLUME: 102, IDAPPORTEURS: 101, CAMPAGNE: 2023, IDSV8_PRODUIT: 100, HLPRO: 3, ALCLIV: 0.3 },
];

describe('ZI_DR_SV8.AFFICHE_DR : grille des déclarations', () => {
  it('sans apporteur : apporteurs actifs seulement, triés par raison sociale puis campagne décroissante', () => {
    const lignes = lignesDeclarationsSaisie(apporteurs, declarations, sv8, { IDAPPORTEURS: 0, CAMPAGNE: 0 }, undefined);
    expect(lignes.map((l) => [l.RAISON_SOCIALE, l.CAMPAGNE])).toEqual([
      ['Alpha Groupement', 0],
      ['Vignoble Beta', 2025],
      ['Vignoble Beta', 2024],
    ]);
  });

  it('avec une campagne : la campagne choisie sur la ligne sans déclaration, sommes SV8 et code du groupement', () => {
    const lignes = lignesDeclarationsSaisie(apporteurs, declarations, sv8, { IDAPPORTEURS: 0, CAMPAGNE: 2025 }, 130);
    expect(lignes[0]).toMatchObject({ RAISON_SOCIALE: 'Alpha Groupement', CAMPAGNE: 2025, IDDECLARATION_RECOLTE: 0 });
    expect(lignes[1]).toMatchObject({
      IDDECLARATION_RECOLTE: 101,
      GROUPEMENT: 'GRP100',
      VOLUME_SV8: '15.000000',
      ALCOOL_SV8: '1.700000',
      RENDEMENT: '90.000000',
      POIDSESTIME: '11700.000000',
    });
  });

  it('avec un apporteur et sans campagne : ajoute les campagnes SV8 sans déclaration, triées par campagne décroissante', () => {
    const lignes = lignesDeclarationsSaisie(apporteurs, declarations, sv8, { IDAPPORTEURS: 101, CAMPAGNE: 0 }, undefined);
    expect(lignes.map((l) => [l.CAMPAGNE, l.IDDECLARATION_RECOLTE, l.VOLUME_SV8])).toEqual([
      [2025, 101, '15.000000'],
      [2024, 100, '0.000000'],
      [2023, 0, '3.000000'],
    ]);
    expect(lignes[0].POIDSESTIME).toBeNull();
  });

  it('Req_Somme_SV8 : sommes par campagne et apporteur, filtrées', () => {
    expect(sommesSv8(sv8, { IDAPPORTEURS: 101, CAMPAGNE: 2025 })).toEqual([{ IDAPPORTEURS: 101, CAMPAGNE: 2025, HLPRO: '15.000000', ALCLIV: '1.700000' }]);
  });
});

import type { Sv8Volume } from '../sv8-volume';
import {
  dejaAffecte,
  initialisationSv8Requise,
  lignesReinitialisees,
  produitParDefautRenseigne,
  reinitialisationPossible,
  sv8AEcrire,
  tauxARechercher,
  valeursSv8DeLaDeclaration,
  zoneDeLaLigneSv8,
} from './saisie-sv8';

const lignes: Sv8Volume[] = [
  { IDSV8_VOLUME: 100, CAMPAGNE: 2025, IDAPPORTEURS: 101, IDSV8_PRODUIT: 100, HLPRO: 10, ALCLIV: 1 },
  { IDSV8_VOLUME: 101, CAMPAGNE: 2025, IDAPPORTEURS: 101, IDSV8_PRODUIT: 101, HLPRO: 4, ALCLIV: 0.4 },
];

describe('ZI_DR_SV8.VALIDE_SAISIE_DR : SV8 du produit par défaut', () => {
  it('n’écrit le SV8 que si le volume ou l’alcool SV8 a été modifié et si un produit par défaut est réglé', () => {
    expect(sv8AEcrire(false, false)).toBe(false);
    expect(sv8AEcrire(true, false)).toBe(true);
    expect(produitParDefautRenseigne(0)).toBe(false);
    expect(produitParDefautRenseigne(100)).toBe(true);
  });

  it('soustrait le volume et l’alcool déjà affectés aux autres produits', () => {
    const deja = dejaAffecte(lignes, 2025, 101, 100);
    expect(deja).toEqual({ HLPRO: '4.000000', ALCLIV: '0.400000' });
    expect(valeursSv8DeLaDeclaration({ VOLUME_SV8: 15, ALCOOL_SV8: 1.9 }, deja, false, undefined)).toEqual({
      TAUX: 0,
      HLPRO: '11.000000',
      ALCLIV: '1.500000',
    });
  });

  it('reprend le taux de la zone si seul le volume a été saisi', () => {
    expect(tauxARechercher(true, false, 100)).toBe(true);
    expect(tauxARechercher(true, true, 100)).toBe(false);
    expect(tauxARechercher(true, false, 0)).toBe(false);
    expect(valeursSv8DeLaDeclaration({ VOLUME_SV8: 15, ALCOOL_SV8: 0 }, { HLPRO: 0, ALCLIV: 0 }, true, '0.12').TAUX).toBe('0.12');
  });

  it('prend la zone de l’apporteur, sinon la zone par défaut, pour une nouvelle ligne', () => {
    expect(zoneDeLaLigneSv8(undefined, 100, 101)).toBe(100);
    expect(zoneDeLaLigneSv8(undefined, 0, 101)).toBe(101);
    expect(zoneDeLaLigneSv8({ IDZONE_VITICOLE: 102 }, 100, 101)).toBe(102);
  });
});

describe('ZI_DR_SV8.RAZ_SV8_APPORTEUR et AFFICHE_DETAIL_SV8', () => {
  it('ne réinitialise rien sans zone viticole', () => {
    expect(reinitialisationPossible(0)).toBe(false);
    expect(reinitialisationPossible(100)).toBe(true);
  });

  it('crée une ligne par produit de la zone, avec son taux', () => {
    expect(lignesReinitialisees(2025, 101, [{ IDSV8_PRODUIT: 100, IDZONE_VITICOLE: 100, TAUX: '0.12' }])).toEqual([
      { CAMPAGNE: 2025, IDSV8_PRODUIT: 100, IDAPPORTEURS: 101, IDZONE_VITICOLE: 100, TAUX: '0.12' },
    ]);
  });

  it('initialise le SV8 à l’affichage seulement s’il est vide et que l’apporteur a une zone', () => {
    expect(initialisationSv8Requise(0, 100, true)).toBe(true);
    expect(initialisationSv8Requise(2, 100, true)).toBe(false);
    expect(initialisationSv8Requise(0, 0, true)).toBe(false);
    expect(initialisationSv8Requise(0, 100, false)).toBe(false);
  });
});

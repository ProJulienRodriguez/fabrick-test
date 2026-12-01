import { BusinessError } from '../../../../core/errors/business-error';
import {
  analyserApporteur,
  analyserParts,
  MESSAGE_NOMBRE_RECOLTES_NUL,
  MESSAGE_PART_POUR_VOLUME_NUL,
  premiereCampagneControlee,
  verifierSaisiesControle,
} from './controle-sur-dr';

const ligne = { idApporteur: 100, codeApporteur: 'ESS-100', raisonSociale: 'EARL Essai Alpha', soldeParts: 10, soldeDr: 125 };

describe('Contrôle des parts sociales sur DR (Fen_Parts_Controle_Sur_DR.RAD_AFFICHE)', () => {
  it('RAD_AFFICHE l. 24-25 : un nombre de campagnes ou un volume par part à 0 est refusé', () => {
    expect(() => verifierSaisiesControle(0, 10)).toThrow(new BusinessError('invalid', MESSAGE_NOMBRE_RECOLTES_NUL));
    expect(() => verifierSaisiesControle(4, 0)).toThrow(new BusinessError('invalid', MESSAGE_PART_POUR_VOLUME_NUL));
    expect(() => verifierSaisiesControle(4, 10)).not.toThrow();
  });

  it('RAD_AFFICHE l. 363 : les DR prises en compte commencent à la campagne en cours moins (n - 1)', () => {
    expect(premiereCampagneControlee(2025, 4)).toBe(2022);
  });

  it('RAD_AFFICHE l. 376-393 : volume DR au-dessus du volume théorique → dépassement ; parts théoriques arrondies au supérieur', () => {
    // 10 parts × 10 = 100 hl théoriques ; 125 hl → 25 hl de dépassement ; parts théoriques = ⌈12,5⌉ = 13 → 3 manquantes.
    expect(analyserApporteur(ligne, 10)).toEqual({
      nIDAPPORTEURS: 100,
      sCodeApporteur: 'ESS-100',
      sRAISON_SOCIALE: 'EARL Essai Alpha',
      nNbreParts: 10,
      mVolumeDR: 125,
      mVolumeDepassement: 25,
      mVolumeManquant: 0,
      nNbrePartsDepassement: 0,
      nNbrePartsManquant: 3,
    });
  });

  it('RAD_AFFICHE l. 379-393 : volume DR sous le volume théorique → volume manquant et parts en dépassement', () => {
    const analyse = analyserApporteur({ ...ligne, soldeParts: 20, soldeDr: 150 }, 10);
    expect(analyse).toMatchObject({ mVolumeDepassement: 0, mVolumeManquant: 50, nNbrePartsDepassement: 5, nNbrePartsManquant: 0 });
  });

  it('RAD_AFFICHE l. 379 et 387 : à égalité, ni volume ni parts manquants (bornes incluses)', () => {
    expect(analyserApporteur({ ...ligne, soldeParts: 10, soldeDr: 100 }, 10)).toMatchObject({
      mVolumeDepassement: 0,
      mVolumeManquant: 0,
      nNbrePartsDepassement: 0,
      nNbrePartsManquant: 0,
    });
  });

  it('RAD_AFFICHE l. 399 : les lignes sont triées par raison sociale', () => {
    const lignes = [
      { ...ligne, idApporteur: 101, raisonSociale: 'SCEA Essai Beta' },
      { ...ligne, idApporteur: 104, raisonSociale: 'Abbaye Essai' },
    ];
    expect(analyserParts(lignes, 10).map((l) => l.nIDAPPORTEURS)).toEqual([104, 101]);
  });
});

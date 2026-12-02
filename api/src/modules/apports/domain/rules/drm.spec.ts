import { aaaammDeDate, controleDepotDrm, moisEtAnnee } from './drm';

describe('Contrôle du dépôt de la DRM (Controle_DepotDRM)', () => {
  it('[APP-R33] aucun dépôt enregistré : le mois reste modifiable', () => {
    expect(controleDepotDrm(undefined, '202503')).toBe(true);
    expect(controleDepotDrm('', '202503')).toBe(true);
  });

  it('[APP-R33] dépôt du mois même ou postérieur : DRM déposée (borne incluse)', () => {
    expect(controleDepotDrm('202503', '202503')).toBe(false);
    expect(controleDepotDrm('202504', '202503')).toBe(false);
  });

  it('[APP-R33] dépôt antérieur : le mois reste modifiable', () => {
    expect(controleDepotDrm('202502', '202503')).toBe(true);
  });

  it('[APP-R33] dernier dépôt écrit « MMMM AAAA » en lettres', () => {
    expect(moisEtAnnee('202503')).toBe('mars 2025');
    expect(moisEtAnnee('202412')).toBe('décembre 2024');
  });

  it('[APP-R33] AAAAMM d’une date d’apport, vide si la date n’est pas valide', () => {
    expect(aaaammDeDate('2025-03-14')).toBe('202503');
    expect(aaaammDeDate(undefined)).toBe('');
  });
});

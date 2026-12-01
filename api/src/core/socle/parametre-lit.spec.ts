import { campagneCherchee, utilisateursCherches, verifierFamilleEtClefLues, verifierParametreLuDefini } from './parametre-lit';

describe('Parametre_Lit (règles pures)', () => {
  it('[COM-R3] famille de 1 à 50 caractères (bornes incluses)', () => {
    expect(() => verifierFamilleEtClefLues('', 'C')).toThrow('La famille doit être compris entre 0 et 50 caractéres');
    expect(() => verifierFamilleEtClefLues('F'.repeat(51), 'C')).toThrow('La famille doit être compris entre 0 et 50 caractéres');
    expect(() => verifierFamilleEtClefLues('F'.repeat(50), 'C')).not.toThrow();
  });

  it('[COM-R4] clé de 1 à 50 caractères (bornes incluses)', () => {
    expect(() => verifierFamilleEtClefLues('F', '')).toThrow('La clé doit être compris entre 0 et 50 caractéres');
    expect(() => verifierFamilleEtClefLues('F', 'C'.repeat(51))).toThrow('La clé doit être compris entre 0 et 50 caractéres');
    expect(() => verifierFamilleEtClefLues('F', 'C'.repeat(50))).not.toThrow();
  });

  it('[COM-R5] paramètre non défini : message d’origine avec la famille et la clé', () => {
    expect(() => verifierParametreLuDefini('Dossier[Options]', 'DRMDEPOTAAAAMM', false)).toThrow(
      "Le paramètre Dossier[Options] DRMDEPOTAAAAMM n'est pas défini comme un paramètre valide",
    );
    expect(() => verifierParametreLuDefini('Dossier[Options]', 'DRMDEPOTAAAAMM', true)).not.toThrow();
  });

  it('campagne selon Niveau_De_Deploiement : 1 → 0, 2 → campagne en cours, autre → non décrit', async () => {
    const enCours = jest.fn().mockResolvedValue(2025);
    expect(await campagneCherchee(1, enCours)).toBe(0);
    expect(enCours).not.toHaveBeenCalled();
    expect(await campagneCherchee(2, enCours)).toBe(2025);
    expect(await campagneCherchee(0, enCours)).toBeUndefined();
  });

  it('Utilisateurs selon Type_De_Parametre : P non traduit, U identifiant de session, G et autres vide', () => {
    expect(utilisateursCherches('P', 'essai')).toEqual({ nonTraduit: true });
    expect(utilisateursCherches('U', 'essai')).toEqual({ utilisateurs: 'essai' });
    expect(utilisateursCherches('U', undefined)).toEqual({ sansLigne: true });
    expect(utilisateursCherches('G', 'essai')).toEqual({ utilisateurs: '' });
    expect(utilisateursCherches('X', undefined)).toEqual({ utilisateurs: '' });
  });
});

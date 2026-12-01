import { verifierParametreLisible } from './parametre-lu';

describe('Parametre_Lit (règles pures)', () => {
  it('[COM-R3] famille vide ou de plus de 50 caractères refusée', () => {
    expect(() => verifierParametreLisible('', 'Clef', true)).toThrow('La famille doit être compris entre 0 et 50 caractéres');
    expect(() => verifierParametreLisible('F'.repeat(51), 'Clef', true)).toThrow('La famille doit être compris entre 0 et 50 caractéres');
    expect(() => verifierParametreLisible('F'.repeat(50), 'Clef', true)).not.toThrow();
  });

  it('[COM-R4] clé vide ou de plus de 50 caractères refusée', () => {
    expect(() => verifierParametreLisible('Famille', '', true)).toThrow('La clé doit être compris entre 0 et 50 caractéres');
    expect(() => verifierParametreLisible('Famille', 'C'.repeat(51), true)).toThrow('La clé doit être compris entre 0 et 50 caractéres');
  });

  it('[COM-R5] paramètre absent de SYS_PARAMS_DEFINITIONS refusé', () => {
    expect(() => verifierParametreLisible('Dossier[Options]', 'DRMDEPOTAAAAMM', false)).toThrow(
      "Le paramètre Dossier[Options] DRMDEPOTAAAAMM n'est pas défini comme un paramètre valide",
    );
  });
});

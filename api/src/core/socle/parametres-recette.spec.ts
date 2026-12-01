import { lireReglagesParametres } from '../config/env';
import { parametresSansOuAvecBase } from './fournisseurs';
import { PARAMETRES_DE_RECETTE, ParametresDeRecette } from './parametres-recette';
import { MESSAGE_ECRITURE_PARAMETRES_NON_BRANCHEE, MESSAGE_PARAMETRES_NON_BRANCHES, ParametresNonBranches, type ParametresPort, ParametresSurBase } from './ports-du-socle';

const FAMILLE = 'Apporteurs[DRSV8]';

describe('réglage PARAMETRES_DOUBLURE', () => {
  it('inactif par défaut, actif pour « 1 »', () => {
    expect(lireReglagesParametres({}).doublure).toBe(false);
    expect(lireReglagesParametres({ PARAMETRES_DOUBLURE: '0' }).doublure).toBe(false);
    expect(lireReglagesParametres({ PARAMETRES_DOUBLURE: '1' }).doublure).toBe(true);
  });

  it('choisit l’adaptateur : base, sinon doublure si réglée, sinon non branché', () => {
    expect(parametresSansOuAvecBase(true, true)).toBeInstanceOf(ParametresSurBase);
    expect(parametresSansOuAvecBase(false, true)).toBeInstanceOf(ParametresDeRecette);
    const sansReglage = parametresSansOuAvecBase(false, false);
    expect(sansReglage).toBeInstanceOf(ParametresNonBranches);
    expect(sansReglage).not.toBeInstanceOf(ParametresDeRecette);
  });
});

describe('doublure de recette des paramètres (ParametresDeRecette)', () => {
  const parametres: ParametresPort = new ParametresDeRecette();

  it.each([
    ['SV8_PRODUITDefaut', '100'],
    ['ZONE_VITICOLEDefaut', '101'],
    ['SV8_Rendement_prévisionnel', '130'],
  ])('doublure activée : %s est défini et sa valeur est lue', async (clef, valeur) => {
    expect(await parametres.estDefini(FAMILLE, clef)).toBe(true);
    expect(await parametres.lire(FAMILLE, clef)).toBe(valeur);
    expect(await parametres.lire(FAMILLE, clef, 'essai')).toBe(valeur);
    expect((await parametres.definition(FAMILLE, clef))?.typeDeValeur).toBe('');
  });

  it('un paramètre hors jeu d’essai reste non défini et non lisible (501)', async () => {
    expect(await parametres.estDefini(FAMILLE, 'AUTRE')).toBe(false);
    expect(await parametres.definition('Dossier[Options]', 'DRMDEPOTAAAAMM')).toBeUndefined();
    await expect(parametres.lire('Dossier[Options]', 'DRMDEPOTAAAAMM')).rejects.toMatchObject({
      category: 'not_implemented',
      message: MESSAGE_PARAMETRES_NON_BRANCHES,
    });
  });

  it('l’enregistrement reste refusé (501), même pour un paramètre du jeu d’essai', async () => {
    await expect(parametres.ecrire({ famille: FAMILLE, clef: 'SV8_PRODUITDefaut', valeur: '101' }, () => undefined)).rejects.toMatchObject({
      category: 'not_implemented',
      message: MESSAGE_ECRITURE_PARAMETRES_NON_BRANCHEE,
    });
    expect(await parametres.lire(FAMILLE, 'SV8_PRODUITDefaut')).toBe('100');
  });

  it('doublure activée : le paramètre imprimante est défini avec sa liste « SelectImpr », son type « T » et sa valeur d’essai', async () => {
    const doublure = new ParametresDeRecette();
    expect(await doublure.estDefini('IMPRESSION', 'IMPRIMANTE_ETATS')).toBe(true);
    expect(await doublure.definition('IMPRESSION', 'IMPRIMANTE_ETATS')).toEqual({
      titre: 'Imprimante des états',
      typeDeValeur: 'T',
      nombreDecimale: 0,
      borneMin: '',
      borneMax: '',
    });
    expect(await doublure.listeValeursPossibles('IMPRESSION', 'IMPRIMANTE_ETATS')).toBe('SelectImpr');
    expect(await doublure.lire('IMPRESSION', 'IMPRIMANTE_ETATS')).toBe("Imprimante d'essai");
    expect(await doublure.listeValeursPossibles(FAMILLE, 'SV8_PRODUITDefaut')).toBe('');
    expect(await doublure.listeValeursPossibles('IMPRESSION', 'AUTRE')).toBeUndefined();
  });

  it('famille et clé par IDSYS_PARAMS_DEFINITIONS (106 à 109 de socle.sql), absentes hors jeu d’essai', async () => {
    expect(PARAMETRES_DE_RECETTE.map((p) => p.idDefinition)).toEqual([106, 107, 108, 109]);
    expect(await parametres.familleEtClef(106)).toEqual({ famille: FAMILLE, clef: 'SV8_PRODUITDefaut' });
    expect(await parametres.familleEtClef(109)).toEqual({ famille: 'IMPRESSION', clef: 'IMPRIMANTE_ETATS' });
    expect(await parametres.familleEtClef(100)).toBeUndefined();
  });

  it('mêmes clés que le jeu d’essai SQL (socle.sql, définitions 106 à 109), le paramètre imprimante en dernier', () => {
    expect(PARAMETRES_DE_RECETTE.map((p) => `${p.famille} ${p.clef}`)).toEqual([
      'Apporteurs[DRSV8] SV8_PRODUITDefaut',
      'Apporteurs[DRSV8] ZONE_VITICOLEDefaut',
      'Apporteurs[DRSV8] SV8_Rendement_prévisionnel',
      'IMPRESSION IMPRIMANTE_ETATS',
    ]);
  });
});

describe('doublure inactive (ParametresNonBranches) : comportement inchangé', () => {
  it.each([
    [FAMILLE, 'SV8_PRODUITDefaut'],
    [FAMILLE, 'ZONE_VITICOLEDefaut'],
    [FAMILLE, 'SV8_Rendement_prévisionnel'],
    ['IMPRESSION', 'IMPRIMANTE_ETATS'],
  ])('%s %s : non défini, lecture 501', async (famille, clef) => {
    const parametres = parametresSansOuAvecBase(false, false);
    expect(await parametres.estDefini(famille, clef)).toBe(false);
    expect(await parametres.definition(famille, clef)).toBeUndefined();
    await expect(parametres.lire(famille, clef)).rejects.toMatchObject({ category: 'not_implemented' });
  });
});

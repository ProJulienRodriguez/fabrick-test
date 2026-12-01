import { BusinessError } from '../errors/business-error';
import { database } from '../persistence/database';
import { MESSAGES_REFUS_BASE } from '../persistence/refus-base';
import { FixedClock } from '../time/clock';
import {
  DEFINITIONS_DE_LA_DOUBLURE,
  MESSAGE_ECRITURE_PARAMETRES_NON_BRANCHEE,
  JournalEnMemoire,
  JournalSurBase,
  NumerotationEnMemoire,
  NumerotationNonBranchee,
  ParametresEnMemoire,
  ParametresNonBranches,
  ParametresPort,
  ParametresSurBase,
} from './ports-du-socle';

jest.mock('../persistence/database', () => ({ database: jest.fn() }));

const requete = jest.fn();
(database as jest.Mock).mockReturnValue({ query: requete });
const maintenant = new Date(2025, 9, 6, 9, 30);

describe('port « journal »', () => {
  beforeEach(() => requete.mockReset());

  it('inscrit une ligne de JOURNAL_DE_BORD datée par l’horloge', async () => {
    requete.mockResolvedValue({ rowCount: 1 });
    await new JournalSurBase(new FixedClock(maintenant)).inscrire({ action: 'Suppression', utilisateur: 'essai' });
    expect(requete).toHaveBeenCalledWith(expect.stringContaining('INSERT INTO "JOURNAL_DE_BORD"'), [
      'Suppression',
      null,
      null,
      null,
      null,
      null,
      'essai',
      maintenant,
      maintenant,
    ]);
  });

  it('traduit un refus de la base (libellé trop long) en erreur de saisie', async () => {
    requete.mockRejectedValue(Object.assign(new Error('value too long'), { code: '22001' }));
    await expect(new JournalSurBase(new FixedClock(maintenant)).inscrire({ action: 'x' })).rejects.toThrow(MESSAGES_REFUS_BASE.tropLongue);
  });

  it('garde les entrées en mémoire pour les tests', async () => {
    const journal = new JournalEnMemoire(new FixedClock(maintenant));
    await journal.inscrire({ action: 'Essai' });
    expect(journal.entrees).toEqual([{ action: 'Essai', le: maintenant }]);
  });
});

describe('ports « paramètres » et « numérotation »', () => {
  it('doublures en mémoire', async () => {
    const parametres = new ParametresEnMemoire([['FAMILLE', 'CLEF', 'valeur']]);
    expect(await parametres.lire('FAMILLE', 'CLEF')).toBe('valeur');
    await expect(parametres.lire('FAMILLE', 'AUTRE')).rejects.toMatchObject({ category: 'invalid' });
    const numerotation = new NumerotationEnMemoire();
    expect([await numerotation.suivant('A'), await numerotation.suivant('A'), await numerotation.suivant('B')]).toEqual(['1', '2', '1']);
  });

  it('doublure : identifiant de session transmis au port, valeur indépendante de l’utilisateur', async () => {
    const parametres = new ParametresEnMemoire([['FAMILLE', 'CLEF', 'valeur']]);
    expect(await parametres.lire('FAMILLE', 'CLEF', 'essai')).toBe('valeur');
    expect(await parametres.lire('FAMILLE', 'CLEF')).toBe('valeur');
    expect(parametres.lectures).toEqual([
      { famille: 'FAMILLE', clef: 'CLEF', login: 'essai' },
      { famille: 'FAMILLE', clef: 'CLEF', login: undefined },
    ]);
  });

  it('adaptateurs non branchés : refus explicite (501), sans valeur devinée', async () => {
    await expect(new ParametresNonBranches().lire()).rejects.toBeInstanceOf(BusinessError);
    await expect(new NumerotationNonBranchee().suivant()).rejects.toMatchObject({ category: 'not_implemented' });
  });
});

describe('Parametre_Lit sur la base (ParametresSurBase.lire)', () => {
  const definition = (typeDeParametre: string, niveau: number, defaut = 'défaut') => ({
    rows: [{ IDSYS_PARAMS_DEFINITIONS: 100, Type_De_Parametre: typeDeParametre, Niveau_De_Deploiement: niveau, Valeur_Par_Defaut: defaut }],
  });
  const lire = (famille: string, clef: string, login?: string) => new ParametresSurBase().lire(famille, clef, login);

  beforeEach(() => requete.mockReset());

  it('[COM-R3] famille vide ou de plus de 50 caractères : refus avec le message d’origine, sans lecture', async () => {
    await expect(lire('', 'CLEF')).rejects.toMatchObject({ category: 'invalid', message: 'La famille doit être compris entre 0 et 50 caractéres' });
    await expect(lire('F'.repeat(51), 'CLEF')).rejects.toMatchObject({ category: 'invalid' });
    expect(requete).not.toHaveBeenCalled();
  });

  it('[COM-R4] clé vide ou de plus de 50 caractères : refus avec le message d’origine, sans lecture', async () => {
    await expect(lire('FAMILLE', '')).rejects.toMatchObject({ category: 'invalid', message: 'La clé doit être compris entre 0 et 50 caractéres' });
    await expect(lire('FAMILLE', 'C'.repeat(51))).rejects.toMatchObject({ category: 'invalid' });
    expect(requete).not.toHaveBeenCalled();
  });

  it('[COM-R5] paramètre absent de SYS_PARAMS_DEFINITIONS : refus avec le message d’origine', async () => {
    requete.mockResolvedValueOnce({ rows: [] });
    await expect(lire('Dossier[Options]', 'INCONNU')).rejects.toMatchObject({
      category: 'invalid',
      message: "Le paramètre Dossier[Options] INCONNU n'est pas défini comme un paramètre valide",
    });
  });

  it('lit la valeur d’un paramètre général de niveau 1 : Utilisateurs vide, campagne 0', async () => {
    requete.mockResolvedValueOnce(definition('G', 1)).mockResolvedValueOnce({ rows: [{ Valeur: '202501' }] });
    expect(await lire('Dossier[Options]', 'DRMDEPOTAAAAMM', 'essai')).toBe('202501');
    expect(requete).toHaveBeenLastCalledWith(expect.stringContaining('FROM "SYS_PARAMS_VALEURS"'), ['100', '', 0]);
  });

  it('niveau 2 : ligne de la campagne en cours (première société)', async () => {
    requete
      .mockResolvedValueOnce(definition('G', 2))
      .mockResolvedValueOnce({ rows: [{ CampagneEnCours: 2025 }] })
      .mockResolvedValueOnce({ rows: [{ Valeur: 'v2025' }] });
    expect(await lire('F', 'C')).toBe('v2025');
    expect(requete).toHaveBeenNthCalledWith(2, expect.stringContaining('FROM "SOCIETE"'));
    expect(requete).toHaveBeenLastCalledWith(expect.any(String), ['100', '', 2025]);
  });

  it('paramètre utilisateur : ligne de l’utilisateur de la session ; sans session, valeur par défaut', async () => {
    requete.mockResolvedValueOnce(definition('U', 1)).mockResolvedValueOnce({ rows: [{ Valeur: 'à lui' }] });
    expect(await lire('F', 'C', 'essai')).toBe('à lui');
    expect(requete).toHaveBeenLastCalledWith(expect.any(String), ['100', 'essai', 0]);
    requete.mockReset().mockResolvedValueOnce(definition('U', 1));
    expect(await lire('F', 'C')).toBe('défaut');
    expect(requete).toHaveBeenCalledTimes(1);
  });

  it('paramètre utilisateur sans ligne de l’utilisateur : valeur par défaut, sans repli sur une autre ligne', async () => {
    requete.mockResolvedValueOnce(definition('U', 1, 'défaut')).mockResolvedValueOnce({ rows: [] });
    expect(await lire('F', 'C', 'essai')).toBe('défaut');
    expect(requete).toHaveBeenCalledTimes(2);
    expect(requete).toHaveBeenLastCalledWith(expect.stringContaining('FROM "SYS_PARAMS_VALEURS"'), ['100', 'essai', 0]);
  });

  it('aucune valeur enregistrée : valeur par défaut de la définition', async () => {
    requete.mockResolvedValueOnce(definition('G', 1, '')).mockResolvedValueOnce({ rows: [] });
    expect(await lire('Dossier[Préférences]', 'DateManquant')).toBe('');
  });

  it('poste, niveau de déploiement non décrit ou campagne en cours introuvable : refus 501, aucune valeur devinée', async () => {
    requete.mockResolvedValueOnce(definition('P', 1));
    await expect(lire('F', 'C')).rejects.toMatchObject({ category: 'not_implemented' });
    requete.mockResolvedValueOnce(definition('G', 0));
    await expect(lire('F', 'C')).rejects.toMatchObject({ category: 'not_implemented' });
    requete.mockResolvedValueOnce(definition('G', 2)).mockResolvedValueOnce({ rows: [] });
    await expect(lire('F', 'C')).rejects.toMatchObject({ category: 'not_implemented' });
  });

  it('traduit un refus de la base en erreur de saisie', async () => {
    requete.mockRejectedValue(Object.assign(new Error('value too long'), { code: '22001' }));
    const surBase: ParametresPort = new ParametresSurBase();
    await expect(surBase.lire('F', 'C')).rejects.toThrow(MESSAGES_REFUS_BASE.tropLongue);
  });
});

describe('Parametre_Lit en mémoire (ParametresEnMemoire.lire), mêmes contrôles que sur la base', () => {
  const F50 = 'F'.repeat(50);
  const C50 = 'C'.repeat(50);
  const doublure = () => new ParametresEnMemoire([[F50, C50, 'valeur'], ['FAMILLE', C50, 'v']], [['FAMILLE', 'SANS']]);

  it('[COM-R3] famille vide ou de plus de 50 caractères : refus avec le message d’origine ; 50 caractères acceptés', async () => {
    await expect(doublure().lire('', 'CLEF')).rejects.toMatchObject({ category: 'invalid', message: 'La famille doit être compris entre 0 et 50 caractéres' });
    await expect(doublure().lire('F'.repeat(51), C50)).rejects.toMatchObject({
      category: 'invalid',
      message: 'La famille doit être compris entre 0 et 50 caractéres',
    });
    expect(await doublure().lire(F50, C50)).toBe('valeur');
  });

  it('[COM-R4] clé vide ou de plus de 50 caractères : refus avec le message d’origine ; 50 caractères acceptés', async () => {
    await expect(doublure().lire('FAMILLE', '')).rejects.toMatchObject({ category: 'invalid', message: 'La clé doit être compris entre 0 et 50 caractéres' });
    await expect(doublure().lire('FAMILLE', 'C'.repeat(51))).rejects.toMatchObject({
      category: 'invalid',
      message: 'La clé doit être compris entre 0 et 50 caractéres',
    });
    expect(await doublure().lire('FAMILLE', C50)).toBe('v');
  });

  it('[COM-R5] couple absent des définitions : refus avec le message d’origine ; définition sans valeur lue sans valeur', async () => {
    await expect(doublure().lire('Dossier[Options]', 'INCONNU')).rejects.toMatchObject({
      category: 'invalid',
      message: "Le paramètre Dossier[Options] INCONNU n'est pas défini comme un paramètre valide",
    });
    expect(await doublure().lire('FAMILLE', 'SANS')).toBeUndefined();
  });

  it('[COM-R3] [COM-R4] [COM-R5] mêmes refus et mêmes messages que ParametresSurBase', async () => {
    requete.mockReset().mockResolvedValue({ rows: [] });
    const cas: Array<[string, string]> = [
      ['', 'CLEF'],
      ['F'.repeat(51), 'CLEF'],
      ['FAMILLE', ''],
      ['FAMILLE', 'C'.repeat(51)],
      ['FAMILLE', 'INCONNU'],
    ];
    for (const [famille, clef] of cas) {
      const surBase = await new ParametresSurBase().lire(famille, clef).catch((erreur: unknown) => erreur);
      const enMemoire = await new ParametresEnMemoire().lire(famille, clef).catch((erreur: unknown) => erreur);
      expect(enMemoire).toBeInstanceOf(BusinessError);
      expect(enMemoire).toMatchObject({ category: (surBase as BusinessError).category, message: (surBase as BusinessError).message });
    }
  });

  it('définitions déclarées d’office pour les modules livrés : lues sans valeur, définies', async () => {
    const parametres = new ParametresEnMemoire();
    for (const [famille, clef] of DEFINITIONS_DE_LA_DOUBLURE) {
      expect(await parametres.estDefini(famille, clef)).toBe(true);
      expect(await parametres.lire(famille, clef)).toBeUndefined();
    }
  });
});

describe('Est_Parametre_Valide (port « paramètres », estDefini)', () => {
  beforeEach(() => requete.mockReset());

  it('[COM-R7] défini si (Famille, Clef) figure dans SYS_PARAMS_DEFINITIONS', async () => {
    requete.mockResolvedValueOnce({ rowCount: 1 }).mockResolvedValueOnce({ rowCount: 0 });
    const parametres = new ParametresSurBase();
    expect(await parametres.estDefini('FAMILLE', 'CLEF')).toBe(true);
    expect(await parametres.estDefini('FAMILLE', 'AUTRE')).toBe(false);
    expect(requete).toHaveBeenCalledWith(expect.stringContaining('FROM "SYS_PARAMS_DEFINITIONS"'), ['FAMILLE', 'AUTRE']);
  });

  it('[COM-R7] en mémoire : même résultat que sur la base, défini si (Famille, Clef) figure dans les définitions', async () => {
    requete.mockResolvedValueOnce({ rowCount: 1 }).mockResolvedValueOnce({ rowCount: 0 });
    const surBase = new ParametresSurBase();
    const enMemoire = new ParametresEnMemoire([['FAMILLE', 'CLEF', 'valeur']]);
    expect([await enMemoire.estDefini('FAMILLE', 'CLEF'), await enMemoire.estDefini('FAMILLE', 'AUTRE')]).toEqual([
      await surBase.estDefini('FAMILLE', 'CLEF'),
      await surBase.estDefini('FAMILLE', 'AUTRE'),
    ]);
    expect(await enMemoire.estDefini('FAMILLE', 'AUTRE')).toBe(false);
    await expect(enMemoire.lire('FAMILLE', 'AUTRE')).rejects.toMatchObject({ category: 'invalid' });
  });

  it('traduit un refus de la base en erreur de saisie', async () => {
    requete.mockRejectedValue(Object.assign(new Error('value too long'), { code: '22001' }));
    await expect(new ParametresSurBase().estDefini('x', 'y')).rejects.toThrow(MESSAGES_REFUS_BASE.tropLongue);
  });

  it('définition lue dans SYS_PARAMS_DEFINITIONS (titre, type, décimales, bornes), absente sinon', async () => {
    requete
      .mockResolvedValueOnce({ rows: [{ Titre: 'T', Type_De_Valeur: 'N', Nombre_Decimale: '2', Borne_Min: '1', Borne_Max: '9' }] })
      .mockResolvedValueOnce({ rows: [] });
    const parametres = new ParametresSurBase();
    expect(await parametres.definition('F', 'C')).toEqual({ titre: 'T', typeDeValeur: 'N', nombreDecimale: 2, borneMin: '1', borneMax: '9' });
    expect(await parametres.definition('F', 'AUTRE')).toBeUndefined();
    expect(requete).toHaveBeenLastCalledWith(expect.stringContaining('FROM "SYS_PARAMS_DEFINITIONS"'), ['F', 'AUTRE']);
    requete.mockRejectedValue(Object.assign(new Error('value too long'), { code: '22001' }));
    await expect(parametres.definition('x', 'y')).rejects.toThrow(MESSAGES_REFUS_BASE.tropLongue);
  });

  it('écriture : contrôle reçu appliqué avant tout enregistrement ; sans base, enregistrement non branché (501)', async () => {
    requete.mockResolvedValue({ rows: [] });
    const refus = new BusinessError('invalid', 'refusé');
    const controle = jest.fn((_ecriture: unknown, definition: unknown) => {
      if (definition === undefined) throw refus;
    });
    await expect(new ParametresSurBase().ecrire({ famille: 'F', clef: 'C', valeur: 'v' }, controle)).rejects.toBe(refus);
    expect(controle).toHaveBeenCalledWith({ famille: 'F', clef: 'C', valeur: 'v' }, undefined);
    await expect(new ParametresNonBranches().ecrire({ famille: 'F', clef: 'C', valeur: 'v' }, () => undefined)).rejects.toMatchObject({
      category: 'not_implemented',
    });
    const doublure = new ParametresEnMemoire([], [['F', 'C']]);
    await expect(doublure.ecrire({ famille: 'F', clef: 'C', valeur: 'v' }, controle)).resolves.toBeUndefined();
    expect(await doublure.lire('F', 'C')).toBe('v');
    expect(await doublure.definition('F', 'C')).toMatchObject({ titre: 'C', typeDeValeur: '' });
  });

  it('contrôle seul : définition lue et contrôle appliqué, rien d’enregistré', async () => {
    const doublure = new ParametresEnMemoire([['F', 'C', 'avant']]);
    const controle = jest.fn();
    await doublure.controler({ famille: 'F', clef: 'C', valeur: 'après' }, controle);
    expect(controle).toHaveBeenCalledWith({ famille: 'F', clef: 'C', valeur: 'après' }, expect.objectContaining({ titre: 'C' }));
    expect(doublure.ecritures).toEqual([]);
    expect(await doublure.lire('F', 'C')).toBe('avant');
    const refus = new BusinessError('invalid', 'refusé');
    await expect(
      new ParametresNonBranches().controler({ famille: 'F', clef: 'C', valeur: 'v' }, () => {
        throw refus;
      }),
    ).rejects.toBe(refus);
  });

  it('famille et clé par IDSYS_PARAMS_DEFINITIONS : base, sans base, doublure', async () => {
    requete.mockResolvedValueOnce({ rows: [{ Famille: 'F', Clef: 'C' }] }).mockResolvedValueOnce({ rows: [] });
    const surBase = new ParametresSurBase();
    expect(await surBase.familleEtClef(100)).toEqual({ famille: 'F', clef: 'C' });
    expect(await surBase.familleEtClef(999)).toBeUndefined();
    expect(requete).toHaveBeenLastCalledWith(expect.stringContaining('WHERE "IDSYS_PARAMS_DEFINITIONS" = $1'), [999]);
    requete.mockRejectedValueOnce(Object.assign(new Error('value out of range'), { code: '22003' }));
    await expect(surBase.familleEtClef(1)).rejects.toMatchObject({ category: 'invalid' });
    expect(await new ParametresNonBranches().familleEtClef()).toBeUndefined();
    const doublure = new ParametresEnMemoire([], [], [], [[7, 'F', 'C']]);
    expect(await doublure.familleEtClef(7)).toEqual({ famille: 'F', clef: 'C' });
    expect(await doublure.familleEtClef(8)).toBeUndefined();
    expect(await doublure.estDefini('F', 'C')).toBe(true);
  });

  it('adaptateur sans lecture par identifiant : refus 501', async () => {
    const parDefaut = ParametresPort.prototype.familleEtClef.call(new ParametresNonBranches(), 1);
    await expect(parDefaut).rejects.toMatchObject({ category: 'not_implemented' });
  });

  it('sans base, aucune définition ; doublure : définie avec ou sans valeur', async () => {
    expect(await new ParametresNonBranches().estDefini()).toBe(false);
    expect(await new ParametresNonBranches().definition()).toBeUndefined();
    const doublure = new ParametresEnMemoire([['F', 'AVEC', 'v']], [['F', 'SANS']]);
    expect([await doublure.estDefini('F', 'AVEC'), await doublure.estDefini('F', 'SANS'), await doublure.estDefini('F', 'AUTRE')]).toEqual([
      true,
      true,
      false,
    ]);
    expect(await doublure.lire('F', 'SANS')).toBeUndefined();
  });
});

describe('enregistrement d’une valeur sur la base (ParametresSurBase.ecrire)', () => {
  const definitionDetaillee = { rows: [{ Titre: 'T', Type_De_Valeur: '', Nombre_Decimale: 0, Borne_Min: '', Borne_Max: '' }] };
  const definitionLue = (typeDeParametre: string, niveau: number) => ({
    rows: [{ IDSYS_PARAMS_DEFINITIONS: 1100, Type_De_Parametre: typeDeParametre, Niveau_De_Deploiement: niveau, Valeur_Par_Defaut: '' }],
  });
  const ecrire = (login?: string) =>
    new ParametresSurBase().ecrire({ famille: 'Parts[Préférences]', clef: 'DateDernierArrete', valeur: '20251006', login }, () => undefined);
  const insertions = () => requete.mock.calls.filter(([sql]) => String(sql).startsWith('INSERT INTO "SYS_PARAMS_VALEURS"'));

  beforeEach(() => requete.mockReset());

  it('paramètre général de niveau 1 : ligne (définition, Utilisateurs vide, campagne 0) créée ou remplacée en une instruction', async () => {
    requete.mockResolvedValueOnce(definitionDetaillee).mockResolvedValueOnce(definitionLue('G', 1)).mockResolvedValueOnce({ rowCount: 1 });
    await ecrire('essai');
    expect(insertions()).toEqual([
      [expect.stringContaining('ON CONFLICT ("IDSYS_PARAMS_DEFINITIONS", "Utilisateurs", "Campagne") DO UPDATE SET "Valeur"'), ['1100', '', 0, '20251006']],
    ]);
  });

  it('même ligne que la lecture : paramètre utilisateur de niveau 2 → identifiant de session, campagne en cours', async () => {
    requete
      .mockResolvedValueOnce(definitionDetaillee)
      .mockResolvedValueOnce(definitionLue('U', 2))
      .mockResolvedValueOnce({ rows: [{ CampagneEnCours: 2025 }] })
      .mockResolvedValueOnce({ rowCount: 1 });
    await ecrire('essai');
    expect(insertions()).toEqual([[expect.any(String), ['1100', 'essai', 2025, '20251006']]]);
  });

  it('ligne non décrite (poste, utilisateur sans session, niveau inconnu, campagne introuvable) : refus 501, rien d’écrit', async () => {
    const cas: Array<Array<{ rows: unknown[] }>> = [
      [definitionLue('P', 1)],
      [definitionLue('U', 1)],
      [definitionLue('G', 0)],
      [definitionLue('G', 2), { rows: [] }],
    ];
    for (const reponses of cas) {
      requete.mockReset().mockResolvedValueOnce(definitionDetaillee);
      for (const reponse of reponses) requete.mockResolvedValueOnce(reponse);
      await expect(ecrire()).rejects.toMatchObject({ category: 'not_implemented', message: MESSAGE_ECRITURE_PARAMETRES_NON_BRANCHEE });
      expect(insertions()).toHaveLength(0);
    }
  });

  it('valeur refusée par la base (trop longue) : erreur de saisie, sans détail technique', async () => {
    requete
      .mockResolvedValueOnce(definitionDetaillee)
      .mockResolvedValueOnce(definitionLue('G', 1))
      .mockRejectedValueOnce(Object.assign(new Error('value too long for type character varying(255)'), { code: '22001' }));
    await expect(ecrire()).rejects.toMatchObject({ category: 'invalid', message: MESSAGES_REFUS_BASE.tropLongue });
  });

  it('contrôle refusé : aucune lecture de la ligne ni écriture', async () => {
    requete.mockResolvedValueOnce(definitionDetaillee);
    const refus = new BusinessError('invalid', 'refusé');
    await expect(
      new ParametresSurBase().ecrire({ famille: 'F', clef: 'C', valeur: 'v' }, () => {
        throw refus;
      }),
    ).rejects.toBe(refus);
    expect(requete).toHaveBeenCalledTimes(1);
  });
});

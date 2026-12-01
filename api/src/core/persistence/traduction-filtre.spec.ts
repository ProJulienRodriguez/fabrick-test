import { database } from './database';
import {
  ColonnesEnMemoire,
  ColonnesSansBase,
  ColonnesSurBase,
  decouperFiltre,
  traductionFiltreAffichage,
  traduireFiltreAffichage,
  type ColonnesDeTable,
} from './traduction-filtre';

jest.mock('./database', () => ({ database: jest.fn() }));

const requete = jest.fn();
(database as jest.Mock).mockReturnValue({ query: requete });

const colonnes: ColonnesDeTable = new Map([
  ['VILLE', 'chaine'],
  ['NOM', 'chaine'],
  ['IDAPPORTEURS', 'autre'],
  ['DATENAISSANCE', 'autre'],
]);

const CRITERES_CHAINE = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
const CRITERES_AUTRE = [2, 3, 4, 5, 6, 7];

describe('découpage de la chaîne de filtre (format de composerFiltre)', () => {
  it('sépare les morceaux sur « | » ; la valeur est tout ce qui suit le troisième « ] »', () => {
    expect(decouperFiltre('0[VILLE][2]Lyon|1[NOM][3]a]b')).toEqual([
      { champ: 'VILLE', critere: 2, valeur: 'Lyon' },
      { champ: 'NOM', critere: 3, valeur: 'a]b' },
    ]);
  });

  it('accepte une valeur vide', () => {
    expect(decouperFiltre('0[VILLE][2]')).toEqual([{ champ: 'VILLE', critere: 2, valeur: '' }]);
  });

  it.each(['', 'VILLE', '0[VILLE]Lyon', '[VILLE][2]Lyon', '0[][2]Lyon', '0[VILLE][x]Lyon', '0[VILLE][2]Lyon|', '0[VILLE][2]Lyon|NOM'])(
    'refuse une chaîne vide ou un morceau mal formé : %p',
    (filtre) => {
      expect(decouperFiltre(filtre)).toBeUndefined();
      expect(traduireFiltreAffichage(filtre, colonnes)).toBeUndefined();
    },
  );
});

describe('[COM-R325] traduction en condition SQL testée par la base', () => {
  it('critère VILLE du jeu d’essai : "VILLE" = $1, valeur en paramètre', () => {
    expect(traduireFiltreAffichage('0[VILLE][2]Lyon', colonnes)).toEqual({ sql: '"VILLE" = $1', valeurs: ['Lyon'] });
  });

  it.each(CRITERES_CHAINE)('rubrique chaîne : critère %p admis (opérateur neutre =)', (critere) => {
    expect(traduireFiltreAffichage(`0[NOM][${critere}]A`, colonnes)).toEqual({ sql: '"NOM" = $1', valeurs: ['A'] });
  });

  it.each([0, 1, 12, 99])('rubrique chaîne : critère %p refusé (hors 2 à 11)', (critere) => {
    expect(traduireFiltreAffichage(`0[NOM][${critere}]A`, colonnes)).toBeUndefined();
  });

  it.each(CRITERES_AUTRE)('rubrique non chaîne : critère %p admis', (critere) => {
    expect(traduireFiltreAffichage(`0[IDAPPORTEURS][${critere}]12`, colonnes)).toEqual({ sql: '"IDAPPORTEURS" = $1', valeurs: ['12'] });
  });

  it.each([1, 8, 9, 10, 11])('rubrique non chaîne : critère %p refusé (hors 2 à 7)', (critere) => {
    expect(traduireFiltreAffichage(`0[IDAPPORTEURS][${critere}]12`, colonnes)).toBeUndefined();
  });

  it.each([1, 2, 3])('condition %p : morceaux combinés par AND, paramètres numérotés', (condition) => {
    expect(traduireFiltreAffichage(`0[VILLE][2]Lyon|${condition}[NOM][3]A`, colonnes)).toEqual({
      sql: '"VILLE" = $1 AND "NOM" = $2',
      valeurs: ['Lyon', 'A'],
    });
  });

  it('date JJ/MM/AAAA : aucune conversion, la valeur passe telle quelle en paramètre (la base juge)', () => {
    expect(traduireFiltreAffichage('0[DATENAISSANCE][2]29/08/2025', colonnes)).toEqual({
      sql: '"DATENAISSANCE" = $1',
      valeurs: ['29/08/2025'],
    });
  });

  it('refuse un champ inconnu de la table, même au milieu du filtre', () => {
    expect(traduireFiltreAffichage('0[INCONNU][2]x', colonnes)).toBeUndefined();
    expect(traduireFiltreAffichage('0[VILLE][2]Lyon|1[INCONNU][2]x', colonnes)).toBeUndefined();
  });

  it('compare le nom de champ exactement (casse comprise) et n’injecte rien dans le texte SQL', () => {
    expect(traduireFiltreAffichage('0[ville][2]Lyon', colonnes)).toBeUndefined();
    const piege = "x' OR '1'='1";
    expect(traduireFiltreAffichage(`0[VILLE][2]${piege}`, colonnes)).toEqual({ sql: '"VILLE" = $1', valeurs: [piege] });
  });

  it('sans liste de colonnes (sans base) : champ non vérifié, guillemet doublé, critère hors 2 à 11 refusé', () => {
    expect(traduireFiltreAffichage('0[A"B][2]x')).toEqual({ sql: '"A""B" = $1', valeurs: ['x'] });
    expect(traduireFiltreAffichage('0[VILLE][12]x')).toBeUndefined();
    expect(traduireFiltreAffichage('0[VILLE][1]x')).toBeUndefined();
  });

  it('traductionFiltreAffichage rend une TraductionDeFiltre liée aux colonnes', () => {
    const traduire = traductionFiltreAffichage(colonnes);
    expect(traduire('0[VILLE][2]Lyon')).toEqual({ sql: '"VILLE" = $1', valeurs: ['Lyon'] });
    expect(traduire('0[INCONNU][2]x')).toBeUndefined();
  });
});

describe('colonnes d’une table', () => {
  it('sur la base : lit information_schema.columns, les types texte sont des chaînes', async () => {
    requete.mockReset().mockResolvedValue({
      rows: [
        { column_name: 'VILLE', data_type: 'character varying' },
        { column_name: 'CODE', data_type: 'character' },
        { column_name: 'NOTE', data_type: 'text' },
        { column_name: 'IDAPPORTEURS', data_type: 'bigint' },
        { column_name: 'DATENAISSANCE', data_type: 'date' },
      ],
      rowCount: 5,
    });
    const lues = await new ColonnesSurBase().colonnes('APPORTEURS');
    expect(requete).toHaveBeenCalledWith(
      'SELECT column_name, data_type FROM information_schema.columns WHERE table_schema = current_schema() AND table_name = $1',
      ['APPORTEURS'],
    );
    expect([...lues]).toEqual([
      ['VILLE', 'chaine'],
      ['CODE', 'chaine'],
      ['NOTE', 'chaine'],
      ['IDAPPORTEURS', 'autre'],
      ['DATENAISSANCE', 'autre'],
    ]);
  });

  it('sur la base : table inconnue → liste vide, tout champ refusé', async () => {
    requete.mockReset().mockResolvedValue({ rows: [], rowCount: 0 });
    const lues = await new ColonnesSurBase().colonnes('INCONNUE');
    expect(lues.size).toBe(0);
    expect(traduireFiltreAffichage('0[VILLE][2]Lyon', lues)).toBeUndefined();
  });

  it('sans base : liste indisponible ; doublure : colonnes fixées, table absente vide', async () => {
    expect(await new ColonnesSansBase().colonnes()).toBeUndefined();
    const doublure = new ColonnesEnMemoire({ APPORTEURS: { VILLE: 'chaine' } });
    expect([...(await doublure.colonnes('APPORTEURS'))]).toEqual([['VILLE', 'chaine']]);
    expect((await doublure.colonnes('AUTRE')).size).toBe(0);
  });
});

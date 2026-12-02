import { BusinessError } from '../errors/business-error';
import { archiveZipDEssai } from './archive-zip-essai';
import {
  LectureClasseurEnMemoire,
  LectureClasseurXlsx,
  MESSAGE_CLASSEUR_ILLISIBLE,
  MESSAGE_CLASSEUR_XLS,
  rangDeColonne,
} from './lecture-classeur';

const RELATIONS_RACINE =
  '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
  '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>' +
  '</Relationships>';

const TYPE_FEUILLE = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet';
const TYPE_TEXTES = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/sharedStrings';

/** Classeur .xlsx d'essai : feuilles dans l'ordre du classeur (relations listées à l'envers), textes partagés facultatifs. */
function classeur(feuilles: string[], textesPartages?: string[], compresser = true): Buffer {
  const declarations = feuilles.map((_, rang) => `<sheet name="F${rang + 1}" sheetId="${rang + 1}" r:id="rIdF${rang + 1}"/>`).join('');
  const relations = feuilles
    .map((_, rang) => `<Relationship Id="rIdF${rang + 1}" Type="${TYPE_FEUILLE}" Target="worksheets/sheet${rang + 1}.xml"/>`)
    .reverse()
    .join('');
  const relationTextes = textesPartages ? '<Relationship Id="rIdS" Type="' + TYPE_TEXTES + '" Target="/xl/sharedStrings.xml"/>' : '';
  const parties: Record<string, string> = {
    '_rels/.rels': RELATIONS_RACINE,
    'xl/workbook.xml': `<workbook xmlns:r="urn:r"><sheets>${declarations}</sheets></workbook>`,
    'xl/_rels/workbook.xml.rels': `<Relationships>${relations}${relationTextes}</Relationships>`,
  };
  feuilles.forEach((contenu, rang) => {
    parties[`xl/worksheets/sheet${rang + 1}.xml`] = `<worksheet><sheetData>${contenu}</sheetData></worksheet>`;
  });
  if (textesPartages) parties['xl/sharedStrings.xml'] = `<sst>${textesPartages.join('')}</sst>`;
  return archiveZipDEssai(parties, compresser);
}

async function erreurDe(promesse: Promise<unknown>): Promise<BusinessError> {
  try {
    await promesse;
  } catch (erreur) {
    return erreur as BusinessError;
  }
  throw new Error('aucune erreur levée');
}

describe('LectureClasseurXlsx', () => {
  const lecteur = new LectureClasseurXlsx();

  it('lit la première feuille en texte : textes partagés, textes en ligne, nombres, booléens et formules', async () => {
    const fichier = classeur(
      [
        '<row r="1"><c r="A1" t="s"><v>0</v></c><c r="B1" t="s"><v>1</v></c></row>' +
          '<row r="2"><c r="A2" t="inlineStr"><is><t>ess-100</t></is></c><c r="B2"><v>99999</v></c>' +
          '<c r="C2" t="b"><v>1</v></c><c r="D2" t="str"><f>A2</f><v>ess-100</v></c></row>',
        '<row r="1"><c r="A1" t="inlineStr"><is><t>autre feuille</t></is></c></row>',
      ],
      ['<si><t>Code</t></si>', '<si><t>Nom</t></si>'],
    );
    expect(await lecteur.lireFeuille(fichier)).toEqual([
      ['Code', 'Nom'],
      ['ess-100', '99999', '1', 'ess-100'],
    ]);
  });

  it('range les cellules à leur colonne et les lignes à leur numéro ; omet les vides en fin', async () => {
    const fichier = classeur([
      '<row r="1"><c r="B1"><v>1</v></c><c r="D1"><v>2</v></c><c r="E1" s="3"/></row>' +
        '<row r="3"><c><v>3</v></c><c><v>4</v></c></row>' +
        '<row r="5"><c r="A5" s="1"/></row>',
    ]);
    expect(await lecteur.lireFeuille(fichier)).toEqual([['', '1', '', '2'], [], ['3', '4']]);
  });

  it('assemble un texte riche, décode les entités et ignore les indications phonétiques', async () => {
    const fichier = classeur(
      ['<row r="1"><c r="A1" t="s"><v>0</v></c></row>'],
      ['<si><r><t>Commune </t></r><r><t xml:space="preserve">d&apos;essai</t></r><rPh><t>x</t></rPh></si>'],
      false,
    );
    expect(await lecteur.lireFeuille(fichier)).toEqual([["Commune d'essai"]]);
  });

  it('rend une feuille vide sans ligne', async () => {
    expect(await lecteur.lireFeuille(classeur(['']))).toEqual([]);
  });

  it('refuse un classeur Excel 97-2003 (.xls) : 501, message de la cible', async () => {
    const xls = Buffer.concat([Buffer.from([0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1]), Buffer.alloc(504)]);
    const erreur = await erreurDe(lecteur.lireFeuille(xls));
    expect(erreur).toBeInstanceOf(BusinessError);
    expect(erreur.category).toBe('not_implemented');
    expect(erreur.message).toBe(MESSAGE_CLASSEUR_XLS);
  });

  it('refuse un fichier illisible (400) sans détail technique', async () => {
    const sansFeuille = archiveZipDEssai({ '_rels/.rels': RELATIONS_RACINE, 'xl/workbook.xml': '<workbook><sheets/></workbook>' });
    const xmlInvalide = archiveZipDEssai({ '_rels/.rels': RELATIONS_RACINE, 'xl/workbook.xml': '<workbook>' });
    for (const fichier of [Buffer.from('texte, pas un classeur'), Buffer.alloc(0), sansFeuille, xmlInvalide]) {
      const erreur = await erreurDe(lecteur.lireFeuille(fichier));
      expect(erreur).toBeInstanceOf(BusinessError);
      expect(erreur.category).toBe('invalid');
      expect(erreur.message).toBe(MESSAGE_CLASSEUR_ILLISIBLE);
    }
  });

  it('refuse une partie dont la taille décompressée dépasse le plafond', async () => {
    const lignes = Array.from({ length: 200 }, (_, rang) => `<row r="${rang + 1}"><c r="A${rang + 1}"><v>${rang}</v></c></row>`).join('');
    const erreur = await erreurDe(new LectureClasseurXlsx(1000).lireFeuille(classeur([lignes])));
    expect(erreur.category).toBe('invalid');
    expect(erreur.message).toBe(MESSAGE_CLASSEUR_ILLISIBLE);
  });
});

describe('rangDeColonne', () => {
  it('convertit la référence de colonne (A = 0, Z = 25, AA = 26)', () => {
    expect(['A1', 'Z9', 'AA10', 'ab2', '12'].map(rangDeColonne)).toEqual([0, 25, 26, 27, undefined]);
  });
});

describe('LectureClasseurEnMemoire', () => {
  it('rend une copie de la feuille donnée', async () => {
    const feuille = [['Code'], ['ESS-100']];
    const lue = await new LectureClasseurEnMemoire(feuille).lireFeuille();
    expect(lue).toEqual(feuille);
    lue[0].push('modifiée');
    expect(feuille[0]).toEqual(['Code']);
  });
});

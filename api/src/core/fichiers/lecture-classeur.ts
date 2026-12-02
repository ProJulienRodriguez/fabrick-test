import { posix } from 'node:path';
import { BusinessError } from '../errors/business-error';
import { ouvrirArchiveZip, type ArchiveZip } from './archive-zip';
import { analyserXml, enfant, enfants, type ElementXml } from './xml-simple';

/*
 * Port « lecture de fichiers téléversés » (DEC-37) : le classeur Excel est téléversé par le navigateur et lu côté
 * serveur. Équivalent de xlsOuvre / xlsDonnée sur la première feuille : lignes du haut vers le bas, cellules de
 * gauche à droite, en texte (en-tête compris). Les contrôles, les colonnes attendues et les rejets restent au module.
 *
 * Valeur d'une cellule : la valeur enregistrée dans le fichier (texte partagé ou en ligne, nombre, booléen 1/0, code
 * d'erreur, résultat d'une formule), sans le format d'affichage.
 * À reprendre : le texte rendu par xlsDonnée pour un nombre formaté ou une date (affichage ou valeur brute) n'est pas
 * décrit dans les documents fournis ; une date est rendue telle qu'enregistrée (numéro de série Excel).
 * À reprendre : la fin de feuille de xlsNbLigne n'est pas décrite ; les lignes vides en fin de feuille sont omises,
 * une ligne vide au milieu est rendue vide ([]), les cellules vides en fin de ligne sont omises.
 */

/** Message de la cible (absent de l'origine) : fichier qui n'est pas un classeur .xlsx lisible. */
export const MESSAGE_CLASSEUR_ILLISIBLE = "Le fichier n'est pas un classeur Excel lisible.";
/** Message de la cible (absent de l'origine) : classeur Excel 97-2003, non lu côté serveur. */
export const MESSAGE_CLASSEUR_XLS = "Les classeurs Excel 97-2003 (.xls) ne sont pas encore pris en charge : enregistrez le fichier au format .xlsx.";

/** Plafond par défaut d'une partie décompressée du classeur (protection contre une archive « bombe »). */
export const PLAFOND_PARTIE_CLASSEUR = 64 * 1024 * 1024;

/** Port : première feuille du classeur téléversé, cellules en texte. */
export abstract class LectureClasseurPort {
  abstract lireFeuille(contenu: Buffer): Promise<string[][]>;
}

/** Signature d'un document composé OLE2 (format .xls d'Excel 97-2003). */
const SIGNATURE_OLE2 = Buffer.from([0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1]);
const RELATION_DOCUMENT = '/officeDocument';
const RELATION_TEXTES_PARTAGES = '/sharedStrings';

function lirePartie(archive: ArchiveZip, nom: string): ElementXml | undefined {
  const partie = archive.lire(nom);
  return partie ? analyserXml(partie.toString('utf8')) : undefined;
}

/** Relations d'une partie (fichier _rels/<nom>.rels) : identifiant → { type, chemin résolu dans l'archive }. */
function relationsDe(archive: ArchiveZip, partie: string): Map<string, { type: string; chemin: string }> {
  const dossier = posix.dirname(partie);
  const racine = lirePartie(archive, posix.join(dossier, '_rels', `${posix.basename(partie)}.rels`));
  const relations = new Map<string, { type: string; chemin: string }>();
  for (const relation of racine ? enfants(racine, 'Relationship') : []) {
    const cible = relation.attributs.get('Target') ?? '';
    const chemin = cible.startsWith('/') ? cible.slice(1) : posix.normalize(posix.join(dossier, cible));
    relations.set(relation.attributs.get('Id') ?? '', { type: relation.attributs.get('Type') ?? '', chemin });
  }
  return relations;
}

function parType(relations: Map<string, { type: string; chemin: string }>, suffixe: string): string | undefined {
  return [...relations.values()].find((relation) => relation.type.endsWith(suffixe))?.chemin;
}

/** Texte d'un élément de texte riche (<si> ou <is>) : <t> direct ou suites <r><t>, sans les indications phonétiques. */
function texteRiche(element: ElementXml | undefined): string {
  if (!element) return '';
  const direct = enfant(element, 't');
  if (direct) return direct.texte;
  return enfants(element, 'r').map((suite) => enfant(suite, 't')?.texte ?? '').join('');
}

/** Rang (0 pour A) de la colonne d'une référence de cellule (« AB12 ») ; undefined sans lettres. */
export function rangDeColonne(reference: string): number | undefined {
  let rang = 0;
  let lettres = 0;
  for (const caractere of reference.toUpperCase()) {
    const code = caractere.charCodeAt(0);
    if (code < 65 || code > 90) break;
    rang = rang * 26 + (code - 64);
    lettres += 1;
  }
  return lettres === 0 ? undefined : rang - 1;
}

function valeurDeCellule(cellule: ElementXml, textesPartages: readonly string[]): string {
  const type = cellule.attributs.get('t') ?? 'n';
  if (type === 'inlineStr') return texteRiche(enfant(cellule, 'is'));
  const valeur = enfant(cellule, 'v')?.texte ?? '';
  if (type === 's') return valeur === '' ? '' : (textesPartages[Number(valeur)] ?? '');
  return valeur;
}

/** Cellules d'une ligne (<row>) : rangées à leur colonne, trous remplis de '', cellules vides en fin omises. */
function lireLigne(ligne: ElementXml, textesPartages: readonly string[]): string[] {
  const cellules: string[] = [];
  let rang = -1;
  for (const cellule of enfants(ligne, 'c')) {
    rang = rangDeColonne(cellule.attributs.get('r') ?? '') ?? rang + 1;
    const valeur = valeurDeCellule(cellule, textesPartages);
    if (valeur === '') continue;
    while (cellules.length < rang) cellules.push('');
    cellules[rang] = valeur;
  }
  return cellules;
}

/** Lignes de <sheetData> : rangées à leur numéro, lignes manquantes rendues vides, lignes vides en fin omises. */
function lireFeuilleXml(feuille: ElementXml, textesPartages: readonly string[]): string[][] {
  const lignes: string[][] = [];
  let numero = 0;
  for (const ligne of enfants(enfant(feuille, 'sheetData') ?? feuille, 'row')) {
    const declare = Number(ligne.attributs.get('r'));
    numero = Number.isInteger(declare) && declare > 0 ? declare : numero + 1;
    const cellules = lireLigne(ligne, textesPartages);
    if (cellules.length === 0) continue;
    while (lignes.length < numero - 1) lignes.push([]);
    lignes[numero - 1] = cellules;
  }
  return lignes;
}

/** Chemin de la première feuille du classeur (ordre de <sheets>) et des textes partagés. */
function partiesDuClasseur(archive: ArchiveZip): { feuille: string; textes?: string } {
  const classeur = parType(relationsDe(archive, ''), RELATION_DOCUMENT) ?? 'xl/workbook.xml';
  const feuilles = enfant(lirePartie(archive, classeur), 'sheets');
  const premiere = feuilles ? enfants(feuilles, 'sheet')[0] : undefined;
  const relations = relationsDe(archive, classeur);
  const feuille = relations.get(premiere?.attributs.get('id') ?? '')?.chemin;
  if (!feuille) throw new BusinessError('invalid', MESSAGE_CLASSEUR_ILLISIBLE);
  return { feuille, textes: parType(relations, RELATION_TEXTES_PARTAGES) };
}

/** Lecteur .xlsx (Office Open XML) avec les seuls modules intégrés de Node ; .xls refusé (501). */
export class LectureClasseurXlsx extends LectureClasseurPort {
  constructor(private readonly plafond = PLAFOND_PARTIE_CLASSEUR) {
    super();
  }

  async lireFeuille(contenu: Buffer): Promise<string[][]> {
    if (contenu.subarray(0, SIGNATURE_OLE2.length).equals(SIGNATURE_OLE2)) {
      throw new BusinessError('not_implemented', MESSAGE_CLASSEUR_XLS);
    }
    try {
      const archive = ouvrirArchiveZip(contenu, this.plafond);
      const parties = partiesDuClasseur(archive);
      const textes = parties.textes ? lirePartie(archive, parties.textes) : undefined;
      const textesPartages = textes ? enfants(textes, 'si').map(texteRiche) : [];
      const feuille = lirePartie(archive, parties.feuille);
      if (!feuille) throw new BusinessError('invalid', MESSAGE_CLASSEUR_ILLISIBLE);
      return lireFeuilleXml(feuille, textesPartages);
    } catch (erreur) {
      if (erreur instanceof BusinessError) throw erreur;
      // Archive, XML ou lecture hors bornes : aucun détail technique pour l'utilisateur.
      throw new BusinessError('invalid', MESSAGE_CLASSEUR_ILLISIBLE);
    }
  }
}

/** Doublure (tests) : rend la feuille donnée, quel que soit le fichier. */
export class LectureClasseurEnMemoire extends LectureClasseurPort {
  constructor(private readonly feuille: ReadonlyArray<ReadonlyArray<string>>) {
    super();
  }

  async lireFeuille(): Promise<string[][]> {
    return this.feuille.map((ligne) => [...ligne]);
  }
}

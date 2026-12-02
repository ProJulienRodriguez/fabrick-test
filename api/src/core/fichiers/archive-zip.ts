import { inflateRawSync } from 'node:zlib';

/*
 * Lecture d'une archive ZIP en mémoire (conteneur d'un classeur .xlsx), avec les seuls modules intégrés de Node.
 * Entrées « stockées » (0) ou « compressées » (8, deflate) ; ni ZIP64, ni chiffrement, ni archive multi-volume.
 * Toute anomalie lève `ArchiveIllisible` (message technique, jamais montré à l'utilisateur).
 */

/** Archive refusée : l'appelant la traduit en message destiné à l'utilisateur. */
export class ArchiveIllisible extends Error {
  constructor(raison: string) {
    super(raison);
    this.name = 'ArchiveIllisible';
  }
}

const SIGNATURE_FIN = 0x06054b50;
const SIGNATURE_CENTRALE = 0x02014b50;
const SIGNATURE_LOCALE = 0x04034b50;
const TAILLE_FIN = 22;
const COMMENTAIRE_MAX = 0xffff;
const STOCKEE = 0;
const DEFLATE = 8;

interface EntreeZip {
  methode: number;
  tailleCompressee: number;
  positionLocale: number;
}

/** Archive ouverte : noms des entrées, extraction d'une entrée plafonnée à `plafond` octets décompressés. */
export interface ArchiveZip {
  noms(): string[];
  lire(nom: string): Buffer | undefined;
}

function positionDeFin(contenu: Buffer): number {
  const plusBasse = Math.max(0, contenu.length - TAILLE_FIN - COMMENTAIRE_MAX);
  for (let position = contenu.length - TAILLE_FIN; position >= plusBasse; position -= 1) {
    if (contenu.readUInt32LE(position) === SIGNATURE_FIN) return position;
  }
  throw new ArchiveIllisible('fin de répertoire central absente');
}

function lireRepertoire(contenu: Buffer): Map<string, EntreeZip> {
  const fin = positionDeFin(contenu);
  const nombre = contenu.readUInt16LE(fin + 10);
  let position = contenu.readUInt32LE(fin + 16);
  const entrees = new Map<string, EntreeZip>();
  for (let rang = 0; rang < nombre; rang += 1) {
    if (contenu.readUInt32LE(position) !== SIGNATURE_CENTRALE) throw new ArchiveIllisible('entrée centrale invalide');
    if ((contenu.readUInt16LE(position + 8) & 1) !== 0) throw new ArchiveIllisible('entrée chiffrée');
    const longueurNom = contenu.readUInt16LE(position + 28);
    const nom = contenu.toString('utf8', position + 46, position + 46 + longueurNom);
    entrees.set(nom, {
      methode: contenu.readUInt16LE(position + 10),
      tailleCompressee: contenu.readUInt32LE(position + 20),
      positionLocale: contenu.readUInt32LE(position + 42),
    });
    position += 46 + longueurNom + contenu.readUInt16LE(position + 30) + contenu.readUInt16LE(position + 32);
  }
  return entrees;
}

function extraire(contenu: Buffer, entree: EntreeZip, plafond: number): Buffer {
  const locale = entree.positionLocale;
  if (contenu.readUInt32LE(locale) !== SIGNATURE_LOCALE) throw new ArchiveIllisible('entrée locale invalide');
  const debut = locale + 30 + contenu.readUInt16LE(locale + 26) + contenu.readUInt16LE(locale + 28);
  const fin = debut + entree.tailleCompressee;
  if (fin > contenu.length) throw new ArchiveIllisible('entrée tronquée');
  const donnees = contenu.subarray(debut, fin);
  if (entree.methode === STOCKEE) {
    if (donnees.length > plafond) throw new ArchiveIllisible('entrée trop volumineuse');
    return Buffer.from(donnees);
  }
  if (entree.methode === DEFLATE) return inflateRawSync(donnees, { maxOutputLength: plafond });
  throw new ArchiveIllisible('méthode de compression non prise en charge');
}

/** Ouvre l'archive (répertoire central lu une fois) ; lève `ArchiveIllisible` si elle n'est pas un ZIP lisible. */
export function ouvrirArchiveZip(contenu: Buffer, plafond: number): ArchiveZip {
  const entrees = lireRepertoire(contenu);
  return {
    noms: () => [...entrees.keys()],
    lire: (nom) => {
      const entree = entrees.get(nom);
      return entree ? extraire(contenu, entree, plafond) : undefined;
    },
  };
}
